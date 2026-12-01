const $ = (id) => document.getElementById(`clowp-${id}`);
const dataURL = new URL('./data/', import.meta.url);
const jet = ['#000080', '#0000f1', '#004cff', '#00b0ff', '#29ffce', '#7dff7a',
  '#ceff29', '#ffc400', '#ff6800', '#f10800', '#800000'];
const rocket = ['#03051a', '#251433', '#4c1d4b', '#751f58', '#a11a5b', '#cb1b4f',
  '#e83f3f', '#f3714d', '#f69c73', '#f7c6a6', '#faebdd'];
const layers = {
  chlorophyll: { label: 'Chlorophyll-a', unit: 'µg/L', max: 50, palette: jet },
  spm: { label: 'Suspended particles', unit: 'mg/L', max: 50, palette: jet },
  Zsd: { label: 'Secchi disk depth', unit: 'm', max: 5, palette: jet },
  n_valid_obs: { label: 'Valid observations', unit: 'count', max: 15, palette: rocket },
};
const locations = {
  taihu: [31.18, 120.20, 9],
  qinghai: [36.90, 100.18, 8],
  qiandao: [29.57, 118.90, 10],
  chaohu: [31.56, 117.52, 9],
  fuxian: [24.56, 102.90, 10],
};
const chinaBounds = [[22.4, 75.7], [50.7, 134.4]];
const formatter = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' });

async function fetchJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

function colorTable(palette) {
  const rgb = palette.map((hex) => hex.slice(1).match(/../g).map((value) => parseInt(value, 16)));
  return Array.from({ length: 256 }, (_, index) => {
    const point = index / 255 * (rgb.length - 1);
    const left = Math.min(Math.floor(point), rgb.length - 2);
    const blend = point - left;
    return `rgb(${rgb[left].map((channel, i) => Math.round(channel + blend * (rgb[left + 1][i] - channel))).join(',')})`;
  });
}

const jetColors = colorTable(jet);
const rocketColors = colorTable(rocket);

class LakeRaster {
  constructor(map) {
    this.map = map;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'clowp-raster';
    this.canvas.setAttribute('aria-hidden', 'true');
    this.canvas.style.zIndex = 450;
    map.getContainer().append(this.canvas);
    this.context = this.canvas.getContext('2d');
    this.frame = 0;
    map.on('move zoom resize viewreset', () => this.schedule());
  }

  set(grid, cells, settings) {
    this.data = { grid, cells, settings };
    this.schedule();
  }

  clear() {
    this.data = null;
    this.schedule();
  }

  schedule() {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.draw();
    });
  }

  draw() {
    const { x: width, y: height } = this.map.getSize();
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (this.canvas.width !== Math.round(width * ratio) || this.canvas.height !== Math.round(height * ratio)) {
      this.canvas.width = Math.round(width * ratio);
      this.canvas.height = Math.round(height * ratio);
      this.canvas.style.width = `${width}px`;
      this.canvas.style.height = `${height}px`;
    }

    const context = this.context;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    if (!this.data) return;

    const { grid, cells, settings } = this.data;
    const zoom = this.map.getZoom();
    const origin = this.map.getPixelBounds().min;
    const scale = 256 * 2 ** zoom;
    const projectX = (longitude) => (longitude + 180) / 360 * scale - origin.x;
    const projectY = (latitude) => (
      (1 - Math.asinh(Math.tan(latitude * Math.PI / 180)) / Math.PI) / 2 * scale - origin.y
    );
    const colors = settings.palette === jet ? jetColors : rocketColors;
    const color = (value) => colors[Math.min(255, Math.round(value / settings.max * 255))];

    // The compact export contains row, column, and value in eight bytes per valid cell.
    if (zoom < 9) {
      const x = Array.from({ length: grid.width }, (_, i) => projectX(grid.lon0 + grid.dlon * i));
      const y = Array.from({ length: grid.height }, (_, i) => projectY(grid.lat0 + grid.dlat * i));
      this.drawOverview({ cells, x, y, color, width, height, bin: zoom < 6 ? 3 : 1 });
      return;
    }

    const x = Array.from({ length: grid.width + 1 }, (_, i) => Math.round(projectX(grid.lon0 + grid.dlon * (i - .5))));
    const y = Array.from({ length: grid.height + 1 }, (_, i) => Math.round(projectY(grid.lat0 + grid.dlat * (i - .5))));
    for (let offset = 0; offset < cells.byteLength; offset += 8) {
      const row = cells.getUint16(offset, true);
      const column = cells.getUint16(offset + 2, true);
      const left = Math.min(x[column], x[column + 1]);
      const top = Math.min(y[row], y[row + 1]);
      const right = Math.max(x[column], x[column + 1]);
      const bottom = Math.max(y[row], y[row + 1]);
      if (left >= width || top >= height || right <= 0 || bottom <= 0) continue;
      context.fillStyle = color(cells.getFloat32(offset + 4, true));
      context.fillRect(left, top, right - left, bottom - top);
    }
  }

  drawOverview({ cells, x, y, color, width, height, bin }) {
    const columns = Math.ceil(width / bin);
    const rows = Math.ceil(height / bin);
    const count = new Uint32Array(rows * columns);
    const sum = new Float64Array(rows * columns);
    const occupied = [];

    for (let offset = 0; offset < cells.byteLength; offset += 8) {
      const sx = Math.floor(x[cells.getUint16(offset + 2, true)] / bin);
      const sy = Math.floor(y[cells.getUint16(offset, true)] / bin);
      if (sx < 0 || sx >= columns || sy < 0 || sy >= rows) continue;
      const i = sy * columns + sx;
      if (count[i]++ === 0) occupied.push(i);
      sum[i] += cells.getFloat32(offset + 4, true);
    }

    const context = this.context;
    for (const i of occupied) {
      context.fillStyle = color(sum[i] / count[i]);
      context.fillRect((i % columns) * bin, Math.floor(i / columns) * bin, bin, bin);
    }
  }
}

function updateLegend(settings) {
  $('key-name').textContent = settings.label;
  $('key-unit').textContent = settings.unit;
  $('gradient').style.background = `linear-gradient(to right, ${settings.palette.join(',')})`;
  $('ticks').replaceChildren(...Array.from({ length: 5 }, (_, i) => {
    const tick = document.createElement('span');
    tick.textContent = i * settings.max / 4;
    return tick;
  }));
  $('key').hidden = false;
}

function setStatus(message) {
  $('status').textContent = message;
  $('status').hidden = !message;
}

async function start() {
  const map = L.map($('map'), {
    minZoom: 2,
    maxZoom: 13,
    zoomSnap: 0.25,
    zoomAnimation: false,
    scrollWheelZoom: true,
  }).fitBounds(chinaBounds, { padding: [10, 10] });
  L.control.scale({ imperial: false }).addTo(map);
  // Keep the geographic outline visible wherever an online tile is missing.
  map.createPane('clowp-outline').style.zIndex = 190;
  const outline = L.geoJSON(null, {
    pane: 'clowp-outline',
    interactive: false,
    attribution: 'Natural Earth',
    style: { color: '#4d6c89', weight: 0.8, fillColor: '#253d55', fillOpacity: 1 },
  }).addTo(map);
  const basemaps = {
    outline,
    streets: L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      maxNativeZoom: 13,
    }),
    imagery: L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { attribution: 'Esri, Maxar, Earthstar Geographics, and the GIS User Community', maxNativeZoom: 13 },
    ),
  };
  const basemapSelector = $('basemap');
  let activeBasemap = outline;
  function selectBasemap() {
    if (activeBasemap !== outline) map.removeLayer(activeBasemap);
    activeBasemap = basemaps[basemapSelector.value];
    if (activeBasemap !== outline) activeBasemap.addTo(map);
  }
  basemapSelector.addEventListener('change', selectBasemap);
  selectBasemap();
  $('location').addEventListener('change', ({ target }) => {
    if (target.value === 'china') {
      map.fitBounds(chinaBounds, { padding: [10, 10] });
      return;
    }
    const [lat, lon, zoom] = locations[target.value];
    map.setView([lat, lon], zoom);
  });
  const raster = new LakeRaster(map);
  $('opacity').addEventListener('input', ({ target }) => {
    raster.canvas.style.opacity = Number(target.value) / 100;
    $('opacity-value').value = `${target.value}%`;
  });
  fetchJSON(new URL('./world_background.geojson', import.meta.url))
    .then((data) => outline.addData(data))
    .catch((error) => console.warn('Could not load the outline basemap', error));

  const catalog = await fetchJSON(new URL('catalog.json', dataURL));
  const months = Object.keys(catalog.months).sort();
  const selector = $('month');
  const slider = $('month-slider');
  const fieldset = $('layers');
  if (!months.length) {
    selector.replaceChildren(new Option('Unavailable'));
    fieldset.hidden = true;
    setStatus('No monthly layers are available in this preview.');
    return;
  }

  selector.replaceChildren(...months.map((month) =>
    new Option(formatter.format(new Date(`${month}-01T00:00:00Z`)), month)));
  selector.disabled = false;
  slider.max = months.length - 1;
  slider.disabled = months.length < 2;

  let selectedLayer = 'chlorophyll';
  let pending;
  const cache = new Map();
  const buttons = Object.entries(layers).map(([id, settings]) => {
    const button = document.createElement('button');
    button.type = 'button';
    const swatch = document.createElement('span');
    swatch.className = 'clowp-swatch';
    swatch.setAttribute('aria-hidden', 'true');
    swatch.style.background = `linear-gradient(to right, ${settings.palette.join(',')})`;
    const unit = document.createElement('small');
    unit.textContent = settings.unit;
    button.append(swatch, settings.label, unit);
    button.addEventListener('click', () => selectLayer(id));
    fieldset.append(button);
    return [id, button];
  });

  async function selectLayer(id) {
    const month = selector.value;
    const { grid, layers: available } = catalog.months[month];
    selectedLayer = id;
    for (const [layer, button] of buttons) {
      button.hidden = !available[layer];
      button.setAttribute('aria-pressed', String(layer === id));
    }

    updateLegend(layers[id]);
    raster.clear();
    pending?.abort();
    const controller = new AbortController();
    pending = controller;
    const url = new URL(available[id], dataURL).href;
    try {
      if (!cache.has(url)) {
        setStatus('Loading layer…');
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`);
        const bytes = await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
        if (controller.signal.aborted) return;
        if (bytes.byteLength % 8 !== 0) throw new Error('Invalid grid export');
        if (cache.size >= 8) cache.delete(cache.keys().next().value);
        cache.set(url, new DataView(bytes));
      }
      raster.set(grid, cache.get(url), layers[id]);
      setStatus('');
    } catch (error) {
      if (controller.signal.aborted) return;
      console.error(error);
      setStatus('This layer could not be loaded. Select it again to retry.');
    }
  }

  function selectMonth(index) {
    if (index < 0 || index >= months.length) return;
    selector.value = months[index];
    slider.value = index;
    slider.setAttribute('aria-valuetext', selector.selectedOptions[0].textContent);
    $('prev').disabled = index === 0;
    $('next').disabled = index === months.length - 1;
    const available = catalog.months[months[index]].layers;
    selectLayer(available[selectedLayer] ? selectedLayer : Object.keys(layers).find((id) => available[id]));
  }

  selector.addEventListener('change', () => selectMonth(selector.selectedIndex));
  slider.addEventListener('input', () => selectMonth(Number(slider.value)));
  $('prev').addEventListener('click', () => selectMonth(selector.selectedIndex - 1));
  $('next').addEventListener('click', () => selectMonth(selector.selectedIndex + 1));
  selectMonth(months.length - 1);
}

start().catch((error) => {
  console.error(error);
  $('month').replaceChildren(new Option('Unavailable'));
  $('layers').hidden = true;
  setStatus('The monthly map catalog could not be loaded.');
});
