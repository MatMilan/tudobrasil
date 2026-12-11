// Таблица: название штата из GeoJSON -> двухбуквенный код (UF).
// Код пригодится нам на этапе 5 для страницы штата.
const UF_BY_NAME = {
    'Acre': 'AC', 'Alagoas': 'AL', 'Amapá': 'AP', 'Amazonas': 'AM',
    'Bahia': 'BA', 'Ceará': 'CE', 'Distrito Federal': 'DF',
    'Espírito Santo': 'ES', 'Goiás': 'GO', 'Maranhão': 'MA',
    'Mato Grosso': 'MT', 'Mato Grosso do Sul': 'MS',
    'Minas Gerais': 'MG', 'Pará': 'PA', 'Paraíba': 'PB',
    'Paraná': 'PR', 'Pernambuco': 'PE', 'Piauí': 'PI',
    'Rio de Janeiro': 'RJ', 'Rio Grande do Norte': 'RN',
    'Rio Grande do Sul': 'RS', 'Rondônia': 'RO', 'Roraima': 'RR',
    'Santa Catarina': 'SC', 'São Paulo': 'SP', 'Sergipe': 'SE',
    'Tocantins': 'TO'
  };
  
  // Создаём карту: центр — середина Бразилии, масштаб 4.
  const map = L.map('map').setView([-14, -51], 4);

  const POLIGONOS = []; // сюда складываем полигоны штатов для фильтра регионов

  
  // Подложка карты — Esri Light Gray Canvas (нужна ссылка на OpenStreetMap).
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 10,
    attribution: 'Esri, HERE, Garmin, &copy; OpenStreetMap contributors'
  }).addTo(map);
 
  
  // Обычный вид штата и вид под курсором.
  const baseStyle  = { color: '#0b5c2a', weight: 1, fillColor: '#7ecb8f', fillOpacity: 0.7 };
  const hoverStyle = { color: '#0b5c2a', weight: 2, fillColor: '#ffdf00', fillOpacity: 0.95 };
  
  // Рисуем штаты из GeoJSON и вешаем на каждый полигон события.
  const estados = L.geoJSON(window.BRASIL_ESTADOS, {
    style: () => baseStyle,
    onEachFeature: (feature, poligono) => {
      const nome = feature.properties.name;
  
      poligono.bindTooltip(nome, { sticky: true });
      poligono.on('mouseover', () => poligono.setStyle(hoverStyle));
      poligono.on('mouseout',  () => poligono.setStyle(baseStyle));
  
      poligono.on('click', () => {
        const uf = UF_BY_NAME[nome];
        window.location.href = 'estado.html#' + uf;
      });
      poligono._uf = UF_BY_NAME[nome];
      POLIGONOS.push(poligono);
    }
  }).addTo(map);
  
  // Показать всю Бразилию целиком при открытии страницы.
  map.fitBounds(estados.getBounds());
  