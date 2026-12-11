// Мини-карта Бразилии с подсветкой штата.
// Рисуется локально из GeoJSON — без внешних серверов.

const MINI_MAP = (function () {
    // Впишите путь к geojson ТОЛЬКО если mapa.js загружает его через fetch.
    // Если geojson подключается тегом <script> — оставьте пустой строкой.
    const GEO_URL = '';
      // Запасной справочник: если UF_BY_NAME не подключён (он живёт в mapa.js),
  // сопоставляем имена из GeoJSON с кодами штатов напрямую.
  const GEO_NOMES = {
    'Acre': 'AC', 'Alagoas': 'AL', 'Amapá': 'AP', 'Amazonas': 'AM',
    'Bahia': 'BA', 'Ceará': 'CE', 'Distrito Federal': 'DF',
    'Espírito Santo': 'ES', 'Goiás': 'GO', 'Maranhão': 'MA',
    'Mato Grosso': 'MT', 'Mato Grosso do Sul': 'MS',
    'Minas Gerais': 'MG', 'Pará': 'PA', 'Paraíba': 'PB', 'Paraná': 'PR',
    'Pernambuco': 'PE', 'Piauí': 'PI', 'Rio de Janeiro': 'RJ',
    'Rio Grande do Norte': 'RN', 'Rio Grande do Sul': 'RS',
    'Rondônia': 'RO', 'Roraima': 'RR', 'Santa Catarina': 'SC',
    'São Paulo': 'SP', 'Sergipe': 'SE', 'Tocantins': 'TO'
  };

  function nomeParaUf(nome) {
    if (typeof UF_BY_NAME !== 'undefined' && UF_BY_NAME[nome]) return UF_BY_NAME[nome];
    return GEO_NOMES[nome] || null;
  }

  
    const LON0 = -74.1, LON1 = -32.4, LAT0 = -34.0, LAT1 = 5.5;
    const W = 320;
    const H = Math.round(W * (LAT1 - LAT0) / (LON1 - LON0));
    const px = lon => ((lon - LON0) / (LON1 - LON0)) * W;
    const py = lat => ((LAT1 - lat) / (LAT1 - LAT0)) * H;
  
    let geo = null;
  
    function pathOf(geom) {
      const rings = (geom.type === 'Polygon') ? [geom.coordinates] : geom.coordinates;
      return rings.map(r =>
        'M' + r[0].map(p => px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1))
              .join('L') + 'Z'
      ).join('');
    }
  
    function renderizar() {
      const caixa = document.getElementById('mini-mapa-lugar');
      if (!caixa || !geo) return;
  
      const uf = location.hash.slice(1).toUpperCase();
      if (typeof ESTADOS === 'undefined' || !ESTADOS[uf]) return;
  
      const NS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.classList.add('mini-mapa-svg');
  
      geo.features.forEach(f => {
        const nome = f.properties && f.properties.name;
        const ufDe = nomeParaUf(nome);
        const path = document.createElementNS(NS, 'path');
        path.setAttribute('d', pathOf(f.geometry));
        path.setAttribute('fill', ufDe === uf ? '#2E8B57' : '#e4e4de');
        path.setAttribute('class', ufDe === uf ? 'mini-uf' : 'mini-outros');
        path.setAttribute('stroke', '#8a8a8a');
        path.setAttribute('stroke-width', '0.5');
        svg.appendChild(path);
      });
  
      // DF крошечный — подсветим ещё и точкой, иначе не разглядеть
      if (uf === 'DF') {
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('cx', px(-47.93).toFixed(1));
        c.setAttribute('cy', py(-15.78).toFixed(1));
        c.setAttribute('r', '4');
        c.setAttribute('fill', '#2E8B57');
        c.setAttribute('stroke', '#fff');
        c.setAttribute('stroke-width', '1.5');
        svg.appendChild(c);
      }
  
      caixa.innerHTML = '';
      caixa.appendChild(svg);
    }
  
    function iniciar(g) { geo = g; renderizar(); }
  
    let уже_пробовали_fetch = false;
  
    function tentar() {
        if (geo) { renderizar(); return; }
        if (typeof BRASIL_ESTADOS !== 'undefined') { iniciar(BRASIL_ESTADOS); return; }
        if (GEO_URL && !уже_пробовали_fetch) {
          уже_пробовали_fetch = true;
          fetch(GEO_URL).then(r => r.json()).then(iniciar).catch(() => {});
          return;
        }
        console.warn('minimapa: данные BRASIL_ESTADOS не найдены — ' +
          'проверьте <script> с GeoJSON на этой странице');
    }
    
    tentar();  
    window.addEventListener('load', tentar);
    window.addEventListener('hashchange', tentar);
  
    return { renderizar: tentar };
  })();
  