// Фильтр карты по регионам: подсветка штатов выбранного региона.

(function () {
    // Код UF -> регион. Отдельный список, чтобы не зависеть
    // от формулировок в data/estados.js.
    const REGIAO_DE = {
      AC: 'Norte',  AP: 'Norte',  AM: 'Norte',  PA: 'Norte',
      RO: 'Norte',  RR: 'Norte',  TO: 'Norte',
      MA: 'Nordeste', PI: 'Nordeste', CE: 'Nordeste', RN: 'Nordeste',
      PB: 'Nordeste', PE: 'Nordeste', AL: 'Nordeste', SE: 'Nordeste', BA: 'Nordeste',
      MT: 'Centro-Oeste', MS: 'Centro-Oeste', GO: 'Centro-Oeste', DF: 'Centro-Oeste',
      MG: 'Sudeste', ES: 'Sudeste', RJ: 'Sudeste', SP: 'Sudeste',
      PR: 'Sul', SC: 'Sul', RS: 'Sul'
    };
  
    const REGIOES = [
      { id: 'Norte',        nome: 'Север',        cor: '#2E8B57' },
      { id: 'Nordeste',     nome: 'Северо-Восток', cor: '#E07B39' },
      { id: 'Centro-Oeste', nome: 'Центр-Запад',   cor: '#D4A017' },
      { id: 'Sudeste',      nome: 'Юго-Восток',    cor: '#3B7EA1' },
      { id: 'Sul',          nome: 'Юг',           cor: '#7A5FA0' }
    ];
  
    const ativo = { regiao: null };
  
    function estiloOriginal(layer) {
      if (!layer._estiloOriginal) {
        layer._estiloOriginal = {
          fillColor:   layer.options.fillColor   || '#4a9f6a',
          fillOpacity: layer.options.fillOpacity || 0.6,
          color:       layer.options.color       || '#333333',
          weight:      layer.options.weight      || 1
        };
      }
      return layer._estiloOriginal;
    }
  
    function aplicar(regiaoId) {
      ativo.regiao = regiaoId;
  
      ((typeof POLIGONOS !== 'undefined') ? POLIGONOS : []).forEach(layer => {
        const uf = layer._uf;
        if (!uf) return;
        const orig = estiloOriginal(layer);
  
        if (!regiaoId) {
          // «Все штаты»: возвращаем как было
          layer.setStyle({
            fillColor: orig.fillColor,
            fillOpacity: orig.fillOpacity,
            color: orig.color,
            weight: orig.weight
          });
          return;
        }
  
        if (REGIAO_DE[uf] === regiaoId) {
          layer.setStyle({ fillColor: corDa(regiaoId), fillOpacity: 0.75, color: '#222', weight: 1.5 });
          if (layer.bringToFront) layer.bringToFront();
        } else {
          layer.setStyle({ fillColor: '#d9d9d9', fillOpacity: 0.25, color: '#b5b5b5', weight: 1 });
        }
      });
  
      // Обновляем кнопки
      document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.classList.toggle('ativa', btn.dataset.regiao === (regiaoId || 'todos'));
      });
    }
  
    function corDa(id) {
      const r = REGIOES.find(x => x.id === id);
      return r ? r.cor : '#4a9f6a';
    }
  
    // Рисуем кнопки
    const caixa = document.getElementById('filtros-regiao');
    if (!caixa) return;
  
    const contagem = {};
    Object.values(REGIAO_DE).forEach(r => { contagem[r] = (contagem[r] || 0) + 1; });
  
    caixa.innerHTML =
      `<button class="filtro-btn ativa" data-regiao="todos">Все штаты</button>` +
      REGIOES.map(r => `
        <button class="filtro-btn" data-regiao="${r.id}"
                style="--cor: ${r.cor}">
          <span class="filtro-ponto"></span>${r.nome} <span class="filtro-qtd">(${contagem[r.id] || 0})</span>
        </button>`).join('');
  
    caixa.addEventListener('click', e => {
      const btn = e.target.closest('.filtro-btn');
      if (!btn) return;
      const id = btn.dataset.regiao;
      // Повторный клик по активному региону — сброс
      aplicar(id === 'todos' || id === ativo.regiao ? null : id);
    });
  })();
  