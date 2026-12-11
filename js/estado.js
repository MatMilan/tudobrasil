// Страница штата: собираем содержимое из data/estados.js
// и data/estados-extra.js. Перестраивается при смене якоря (#UF).

const alvo = document.getElementById('estado-conteudo');

function renderizarEstado() {
  const uf = location.hash.slice(1).toUpperCase();
  const estado = ESTADOS[uf];
  const extra = EXTRA[uf] || {};
  const dados2 = (typeof ESTADOS2 !== 'undefined') ? ESTADOS2[uf] : {};
  const econ = (typeof ESTADOS_ECON !== 'undefined') ? ESTADOS_ECON[uf] : {};
  const simb = (typeof SIMBOLOS !== 'undefined') ? SIMBOLOS[uf] : null;


  alvo.innerHTML = '';
  document.title = 'Штат — TudoBrasil';

  if (!estado) {
    const links = Object.keys(ESTADOS)
      .map(k => `<li><a href="estado.html#${k}">${ESTADOS[k].nomeRu} (${k})</a></li>`)
      .join('');
    alvo.innerHTML = `
      <h2>Штат ещё не готов</h2>
      <p>Данные для этого штата мы ещё не заполнили (или в адресе нет кода).
         Пока доступны:</p>
      <ul>${links}</ul>
      <p><a href="mapa.html">← Вернуться на карту</a></p>`;
  } else {
    const galeria = (extra.fotos && extra.fotos.length) ? `
      <h3>Галерея</h3>
      <div class="galeria">
        ${extra.fotos.map(f => `
          <figure class="galeria-item">
            <img src="../img/${f.arquivo}" alt="${f.legenda}" loading="lazy"
                 onerror="this.closest('figure').style.display='none'">
            <figcaption>${f.legenda}</figcaption>
          </figure>`).join('')}
      </div>` : '';

    const mini = `
      <div class="mini-mapa">
        <div id="mini-mapa-lugar"></div>
        <p class="mini-mapa-podpis">
          Схема расположения штата. Подробная карта:
          <a href="https://www.google.com/maps/@${extra.coord[0]},${extra.coord[1]},${extra.zoom || 7}z"
             target="_blank">открыть Google Maps →</a>
        </p>
      </div>`;


    const mapa = extra.coord ? `
      <h3>Карта штата</h3>
      <div class="mapa-embed" id="mapa-shtata">
        <iframe
          src="https://www.google.com/maps?q=${extra.coord[0]},${extra.coord[1]}&z=${extra.zoom || 7}&hl=ru&output=embed"
          title="Карта штата ${estado.nomeRu}"
          loading="lazy" allowfullscreen></iframe>
        <p><a href="https://www.google.com/maps/@${extra.coord[0]},${extra.coord[1]},${extra.zoom || 7}z"
              target="_blank">Открыть карту во весь экран →</a></p>
      </div>` : '';

    alvo.innerHTML = `
      <h2>${estado.nomeRu} <span lang="pt">${estado.nome}</span> (${uf})</h2>
      ${simb ? `
      <div class="simbolos">
        <figure class="simbolo-item">
          <img src="../img/simbolos/${uf.toLowerCase()}-flag.png"
               alt="Флаг штата ${estado.nomeRu}" loading="lazy"
               onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(simb.bandeira)}?width=400';}else{this.closest('figure').style.display='none';}">
          <figcaption>Флаг</figcaption>
        </figure>
        <figure class="simbolo-item">
          <img src="../img/simbolos/${uf.toLowerCase()}-brasao.png"
               alt="Герб штата ${estado.nomeRu}" loading="lazy"
               onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(simb.brasao)}?width=400';}else{this.closest('figure').style.display='none';}">
          <figcaption>Герб</figcaption>
        </figure>
        ${simb.lema ? `<p class="simbolo-lema">Девиз: <strong>${simb.lema}</strong></p>` : ''}
      </div>
      <p class="mini-mapa-fonte">изображения: Wikimedia Commons, свободные лицензии</p>` : ''}

      ${mini}

      <table>
        <tr><th>Столица</th><td>${estado.capital}</td></tr>
        <tr><th>Регион</th><td>${estado.regiao}</td></tr>
        <tr><th>Население</th><td>${estado.populacao}</td></tr>
        ${dados2.municipios
          ? `<tr><th>Муниципалитетов</th><td>${dados2.municipios}</td></tr>`
          : `<tr><th>Муниципалитетов</th>
             <td>в DF их нет — вместо них административные районы</td></tr>`}
        ${econ.idh ? `<tr><th>IDH (2021)</th>
          <td>${econ.idh} — ${Number(econ.idh.replace(',', '.')) >= 0.8
            ? 'очень высокий' : 'высокий'}</td></tr>` : ''}
        ${econ.pib ? `<tr><th>ВВП (2023)</th>
          <td>${econ.pib >= 1000
            ? (econ.pib / 1000).toFixed(2).replace('.', ',') + ' трлн'
            : econ.pib.toLocaleString('ru-RU') + ' млрд'} реалов</td></tr>` : ''}
        <tr><th>Площадь</th><td>${estado.area}</td></tr>
        <tr><th>Прозвище</th><td>${estado.apelido || ''}</td></tr>
        ${simb && simb.lema ? `<tr><th>Девиз</th>
        <td>${simb.lema.split(' — ')[1] || simb.lema}</td></tr>` : ''}

      </table>

      ${dados2.maiores ? `
      <h3>Крупные города</h3>
      <p>${dados2.maiores
        .map((g, i) => `${i === 0 ? '<strong>' + g + '</strong>' : g}`)
        .join(' · ')}</p>
      ` : ''}

      <h3>О штате</h3>
      <p>${estado.descricao}</p>

      ${galeria}

      <h3>История</h3>
      <p>${estado.historia}</p>

      <h3>Экономика</h3>
      <p>${estado.economia}</p>

      <h3>Что посмотреть</h3>
      <ul>${estado.atracoes.map(a => `<li>${a}</li>`).join('')}</ul>

      ${mapa}

      <h3>Знаменитые земляки</h3>
      <ul>${estado.pessoas.map(p => `<li>${p}</li>`).join('')}</ul>

      <h3>Кухня штата</h3>
      <ul>${estado.cozinha.map(c => `<li>${c}</li>`).join('')}</ul>

      <h3>СМИ штата</h3>
      <ul>${estado.midia.map(m =>
        `<li><a href="${m.url}" target="_blank">${m.nome}</a></li>`).join('')}</ul>

      <h3>Интересное</h3>
      <ul>${estado.fatos.map(f => `<li>${f}</li>`).join('')}</ul>
    `;
    document.title = `${estado.nomeRu} (${uf}) — TudoBrasil`;
    window.scrollTo(0, 0);   // при переключении штата — наверх страницы

    // Лайтбокс создаём один раз, а обработчики кликов — заново после перерисовки
    let lb = document.querySelector('.lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.className = 'lightbox';
      lb.innerHTML = '<img alt=""><button aria-label="Закрыть">×</button>';
      document.body.appendChild(lb);
      lb.addEventListener('click', () => lb.classList.remove('aberto'));
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') lb.classList.remove('aberto');
      });
    }
    const lbImg = lb.querySelector('img');
    document.querySelectorAll('.galeria-item img').forEach(img => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lb.classList.add('aberto');
      });
    });
  }
}

renderizarEstado();
window.addEventListener('hashchange', renderizarEstado);
