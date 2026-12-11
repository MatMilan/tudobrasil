// Карта городов-миллионников + таблица.

const mapaCid = L.map('mapa-cidades').setView([-10.5, -49], 4);

  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 10,
    attribution: 'Esri, HERE, Garmin, &copy; OpenStreetMap contributors'
  }).addTo(mapaCid);

// Круг тем крупнее, чем больше город. sqrt — чтобы гигант СП
// не «съедал» всю карту: площадь круга растёт как раз по sqrt.
const RAIO_MAX = 34;
const POP_MAX = CIDADES.SaoPaulo.pop;

CIDADES_ORDEM.forEach((id, i) => {
  const c = CIDADES[id];
  const raio = Math.round(RAIO_MAX * Math.sqrt(c.pop / POP_MAX));

  const marcador = L.circleMarker(c.coord, {
    radius: raio,
    color: '#2E8B57',
    fillColor: '#4a9f6a',
    fillOpacity: 0.55,
    weight: 2
  }).addTo(mapaCid);

  marcador.bindPopup(`
    <strong>${c.nomeRu}</strong><br>
    ${c.nome} (${c.uf})<br>
    Население: ${(c.pop / 1e6).toFixed(2).replace('.', ',')} млн<br>
    <a href="cidade.html#${id}">Открыть страницу города →</a>
  `);

  marcador.on('mouseover', () => marcador.setStyle({ fillOpacity: 0.85 }));
  marcador.on('mouseout',  () => marcador.setStyle({ fillOpacity: 0.55 }));

  marcador.bindTooltip(`${i + 1}. ${c.nomeRu}`, { sticky: true });
});

// Таблица с ранжированием
const tabela = document.getElementById('tabela-cidades');
tabela.innerHTML += CIDADES_ORDEM.map((id, i) => {
  const c = CIDADES[id];
  const ehCapital = c.capital ? ' · столица штата' : '';
  return `
    <tr>
      <td>${i + 1}</td>
      <td><a href="cidade.html#${id}">${c.nomeRu}</a></td>
      <td>${c.uf}${ehCapital}</td>
      <td>${c.pop.toLocaleString('ru-RU')}</td>
    </tr>`;
}).join('');
