// Страница города: подробная, если город есть в cidades-dados.js,
// краткая карточка — если ещё нет. Перестраивается по hashchange.

const alvoCid = document.getElementById('cidade-conteudo');

function renderizarCidade() {
  const cidKey = location.hash.slice(1);
  const cidade = CIDADES[cidKey];
  const dados = (typeof CIDADES_DADOS !== 'undefined') ? CIDADES_DADOS[cidKey] : null;

  alvoCid.innerHTML = '';
  document.title = 'Город — TudoBrasil';

  if (!cidade) {
    const links = CIDADES_ORDEM
      .map(k => `<li><a href="cidade.html#${k}">${CIDADES[k].nomeRu}</a></li>`)
      .join('');
    alvoCid.innerHTML = `
      <h2>Город не найден</h2>
      <p>Пока доступны:</p>
      <ul>${links}</ul>
      <p><a href="cidades.html">← К карте городов</a></p>`;
    return;
  }

  const estado = ESTADOS[cidade.uf];

  const detalhes = dados ? `
    <h3>О городе</h3>
    <p>${dados.descricao}</p>

    ${galeriaCidade(dados)}

    <h3>История</h3>
    <p>${dados.historia}</p>

    <h3>Экономика</h3>
    <p>${dados.economia}</p>

    <h3>Что посмотреть</h3>
    <ul>${dados.atracoes.map(a => `<li>${a}</li>`).join('')}</ul>

    <h3>Знаменитые жители</h3>
    <ul>${dados.pessoas.map(p => `<li>${p}</li>`).join('')}</ul>

    <h3>Кухня города</h3>
    <ul>${dados.cozinha.map(c => `<li>${c}</li>`).join('')}</ul>

    <h3>СМИ города</h3>
    <ul>${dados.midia.map(m =>
      `<li><a href="${m.url}" target="_blank">${m.nome}</a></li>`).join('')}</ul>

    <h3>Интересное</h3>
    <ul>${dados.fatos.map(f => `<li>${f}</li>`).join('')}</ul>
  ` : `
    <p>Подробный рассказ о городе появится позже.</p>
  `;

  alvoCid.innerHTML = `
    <p><a href="cidades.html">← К карте городов</a></p>
    <h2>${cidade.nomeRu} <span lang="pt">${cidade.nome}</span></h2>

    <table>
      <tr><th>Штат</th>
          <td><a href="estado.html#${cidade.uf}">${estado ? estado.nomeRu : cidade.uf}</a></td></tr>
      <tr><th>Столица штата?</th>
          <td>${cidade.capital ? 'да' : 'нет'}</td></tr>
      <tr><th>Население</th>
          <td>${cidade.pop.toLocaleString('ru-RU')} (перепись 2022)</td></tr>
      ${dados ? `<tr><th>Основан</th><td>${dados.fundacao}</td></tr>` : ''}
    </table>

    ${detalhes}

    <div class="mapa-embed">
      <iframe
        src="https://www.google.com/maps?q=${cidade.coord[0]},${cidade.coord[1]}&z=11&hl=ru&output=embed"
        title="Карта города ${cidade.nomeRu}"
        loading="lazy" allowfullscreen></iframe>
      <p><a href="https://www.google.com/maps/@${cidade.coord[0]},${cidade.coord[1]},11z"
            target="_blank">Открыть карту во весь экран →</a></p>
    </div>
  `;

  document.title = `${cidade.nomeRu} — TudoBrasil`;
  window.scrollTo(0, 0);
  ligarLightbox();
}

function galeriaCidade(dados) {
  if (!dados.fotos || !dados.fotos.length) return '';
  return `
    <h3>Галерея</h3>
    <div class="galeria">
      ${dados.fotos.map(f => `
        <figure class="galeria-item">
          <img src="../img/${f.arquivo}" alt="${f.legenda}" loading="lazy"
               onerror="this.closest('figure').style.display='none'">
          <figcaption>${f.legenda}</figcaption>
        </figure>`).join('')}
    </div>`;
}

function ligarLightbox() {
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

renderizarCidade();
window.addEventListener('hashchange', renderizarCidade);
