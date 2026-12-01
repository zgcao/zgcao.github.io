# CLOWP Explorer

The website serves the explorer at `/clowp-explorer/`. The source archive is
[Science Data Bank, DOI 10.57760/sciencedb.38119](https://doi.org/10.57760/sciencedb.38119).
Use monthly NetCDF4 files from that record to generate the display layers.

The initial two months use the V2 archive's v5 grids:

| NetCDF source file | ScienceDB MD5 |
| --- | --- |
| `CLWOP_VIIRS_2014M06_monthly_v5.nc` | `0785ae207bdfddbb99f9076dd269e07c` |
| `CLWOP_VIIRS_2014M10_monthly_v5.nc` | `55878a9c7511c4242b539f16e017a6b8` |

From the repository root, provide the two downloaded monthly files to the
exporter. The original grids stay at ScienceDB.

```sh
python3 -m pip install numpy h5py
python3 tools/clowp/build.py /path/to/first-month.nc /path/to/second-month.nc
```

The exporter records the filename and grid coordinates for each month in
`assets/clowp/data/catalog.json`. The companion gzip files store valid grid
cells as little-endian row (uint16), column (uint16), and value (float32).
Commit the generated files and catalog together. To test other inputs
privately, use `--output /path/to/preview/assets/clowp/data`.

GitHub Pages serves the display layers on the same origin as the explorer.
Visitors download the active layer on demand over public HTTPS. To move
generated layers to separate storage later, serve the catalog and gzip files
over HTTPS with CORS enabled for the website and update `dataURL` in
`explorer.js`. The explorer decompresses the gzip files in the browser.

The three water-quality layers use fixed linear jet ranges: 0–50 µg/L for
chlorophyll-a, 0–50 mg/L for suspended particulate matter, and 0–5 m for
Secchi disk depth. The valid-observation count uses rocket from 0 to 15 when
available in the source. The color palette saturates at the display maximum.
At low zoom, each displayed map cell uses the mean of the valid source values
that project into it. At zoom 9 and higher, the map draws individual source cells.

The outline basemap uses [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/).
The repository includes Leaflet 1.9.4 and its license.
