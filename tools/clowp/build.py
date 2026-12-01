#!/usr/bin/env python3
"""Export sparse monthly CLOWP grid cells for the static explorer."""

import argparse
import gzip
import hashlib
import json
from pathlib import Path
from tempfile import NamedTemporaryFile

import h5py
import numpy as np


LAYERS = ("chlorophyll", "spm", "Zsd", "n_valid_obs")
CELL = np.dtype([("row", "<u2"), ("column", "<u2"), ("value", "<f4")])
DEFAULT_OUTPUT = Path(__file__).resolve().parents[2] / "assets/clowp/data"


def grid_axis(data):
    axis = data[:].astype(np.float64)
    if axis.ndim != 1 or not 2 <= len(axis) <= 65536:
        raise ValueError("Expected a one-dimensional grid axis with 2–65,536 cells")
    spacing = (axis[-1] - axis[0]) / (len(axis) - 1)
    if not spacing or not np.allclose(axis, axis[0] + spacing * np.arange(len(axis)),
                                     rtol=0, atol=abs(spacing) * 0.005):
        raise ValueError(f"{data.name} is not a regular grid axis")
    return float(axis[0]), float(spacing), len(axis)


def read_layer(dataset, shape, allow_zero):
    values = dataset[:]
    if values.shape != shape:
        raise ValueError(f"{dataset.name} shape {values.shape} does not match {shape}")

    valid = np.isfinite(values)
    for key in ("_FillValue", "missing_value"):
        for marker in np.atleast_1d(dataset.attrs.get(key, [])):
            valid &= values != marker
    scale = float(np.ravel(dataset.attrs.get("scale_factor", 1))[0])
    offset = float(np.ravel(dataset.attrs.get("add_offset", 0))[0])
    if (scale, offset) != (1, 0):
        values = values.astype(np.float32) * scale + offset
    valid &= np.isfinite(values) & (values >= 0 if allow_zero else values > 0)

    rows, columns = np.nonzero(valid)
    cells = np.empty(len(rows), dtype=CELL)
    cells["row"], cells["column"], cells["value"] = rows, columns, values[rows, columns]
    return cells


def read_month(path):
    with h5py.File(path, "r") as source:
        year, month = (int(source.attrs[key]) for key in ("year", "month"))
        if not 1 <= month <= 12:
            raise ValueError(f"Invalid month in {path.name}")
        lat0, dlat, height = grid_axis(source["lat"])
        lon0, dlon, width = grid_axis(source["lon"])
        layers = {
            layer: read_layer(source[layer], (height, width), layer == "n_valid_obs")
            for layer in LAYERS if layer in source
        }
        if not layers:
            raise ValueError(f"No CLOWP layers in {path.name}")

    grid = dict(lat0=lat0, dlat=dlat, height=height, lon0=lon0, dlon=dlon, width=width)
    return f"{year:04d}-{month:02d}", grid, layers


def write_atomic(path, contents):
    with NamedTemporaryFile(dir=path.parent, delete=False) as stream:
        temporary = Path(stream.name)
    try:
        temporary.write_bytes(contents)
        temporary.replace(path)
    finally:
        temporary.unlink(missing_ok=True)


def export(paths, output):
    catalog_path = output / "catalog.json"
    catalog = json.loads(catalog_path.read_text()) if catalog_path.exists() else {"months": {}}
    target_months = {}
    for path in paths:
        month, grid, layers = read_month(path)
        if month in target_months:
            raise ValueError(f"More than one file supplied for {month}")
        target_months[month] = path, grid, layers

    output.mkdir(parents=True, exist_ok=True)
    for month, (path, grid, layers) in target_months.items():
        files = {}
        for layer, cells in layers.items():
            contents = gzip.compress(cells.tobytes(), mtime=0)
            version = hashlib.sha256(contents).hexdigest()[:12]
            filename = f"{month}-{layer}-{version}.bin.gz"
            destination = output / filename
            if not destination.exists():
                write_atomic(destination, contents)
            files[layer] = filename
            print(f"{month} {layer:<12} {len(cells):>7,} valid cells, {len(contents):>8,} bytes")
        catalog["months"][month] = dict(sourceFile=path.name, grid=grid, layers=files)

    contents = json.dumps(catalog, indent=2, sort_keys=True) + "\n"
    write_atomic(catalog_path, contents.encode())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("files", nargs="+", type=Path, help="Monthly CLOWP NetCDF4 files")
    parser.add_argument("--output", default=DEFAULT_OUTPUT, type=Path)
    args = parser.parse_args()
    export(args.files, args.output)


if __name__ == "__main__":
    main()
