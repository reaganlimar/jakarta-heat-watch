const score = year => ({
  key: `score_${year}_mean`,
  title: `Heat score ${year}`,
  breaks: [45, 55, 65, 75],
  colors: ['#5c2410', '#8f3a14', '#c4531a', '#f07a3c', '#fbc29e'],
  labels: ['Below 45', '45 to 55', '55 to 65', '65 to 75', '75 and above'],
  format: v => v.toFixed(1)
});
const views = {
  2015: score(2015),
  2020: score(2020),
  2025: score(2025),
  change: {
    key: 'd_score_2015_2025',
    title: 'Score change',
    breaks: [-6, -2, 2, 6],
    colors: ['#6aabf1', '#1f5ca8', '#383838', '#a83232', '#f07f7f'],
    labels: ['Down more than 6', 'Down 2 to 6', 'Little change', 'Up 2 to 6', 'Up 6 or more'],
    format: v => (v > 0 ? '+' : '') + v.toFixed(1)
  }
};

const $ = id => document.getElementById(id);
const buttons = document.querySelectorAll('nav button');
const city = p => p.adm2_name.replace('Kota ', '');
const map = L.map('map', { zoomSnap: 0.25 });
const fit = bounds => map.fitBounds(bounds, { maxZoom: 14, animate: false, paddingBottomRight: [innerWidth > 760 ? 336 : 0, 0] });
let view = views[2025];
let selected;

const style = feature => ({
  fillColor: view.colors[view.breaks.filter(b => feature.properties[view.key] >= b).length],
  fillOpacity: 1,
  color: feature === selected ? '#fff' : '#191919',
  weight: feature === selected ? 3 : 1
});
const card = ({ feature: { properties: p } }) =>
  `<b>${p.adm4_name}</b><br>${city(p)}<br>${view.title}: <b>${view.format(p[view.key])}</b>${p.reliable ? '' : '<br>Low reliability'}`;

fetch('outputs/geojson/kelurahan_heat.geojson').then(r => r.json()).then(data => {
  const layer = L.geoJSON(data, { style })
    .bindTooltip(card, { sticky: true })
    .bindPopup(card, { closeButton: false })
    .addTo(map);
  layer.on('mouseover', e => {
    layer.setStyle(style);
    if (selected) layer.closeTooltip();
    else e.layer.setStyle({ fillOpacity: 0.7 });
  });
  layer.on('mouseout', e => layer.resetStyle(e.layer));
  layer.on('popupopen', e => {
    selected = e.layer.feature;
    layer.setStyle(style).closeTooltip();
    e.layer.bringToFront();
  });
  layer.on('popupclose', () => {
    selected = null;
    layer.setStyle(style);
  });
  fit(layer.getBounds());

  const renderList = () => {
    const query = $('search').value.toLowerCase();
    const items = layer.getLayers()
      .filter(l => l.feature.properties.adm4_name.toLowerCase().includes(query))
      .sort((a, b) => b.feature.properties[view.key] - a.feature.properties[view.key]);
    $('rows').replaceChildren(...items.map(l => {
      const p = l.feature.properties;
      const row = document.createElement('tr');
      row.innerHTML = `<td>${p.adm4_name}<small>${city(p)}${p.reliable ? '' : ', low reliability'}</small></td><td>${view.format(p[view.key])}</td>`;
      row.onclick = () => {
        fit(l.getBounds());
        map.closePopup();
        l.fire('click', { latlng: l.getCenter() }, true);
      };
      return row;
    }));
  };

  const show = name => {
    view = views[name];
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.view === name));
    layer.setStyle(style).getPopup().update();
    $('measure').textContent = view.title;
    $('legend').innerHTML = view.labels.map((t, i) => `<div><i style="background:${view.colors[i]}"></i>${t}</div>`).join('');
    renderList();
  };

  buttons.forEach(b => b.onclick = () => show(b.dataset.view));
  $('search').oninput = renderList;
  show('2025');
});
