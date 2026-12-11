// Поиск по сайту: штаты, вкладки «О Бразилии» и главы истории.
// Индекс собирается при загрузке страницы.

const EM_PAGES = window.location.pathname.includes('/pages/');
const P = EM_PAGES ? '' : 'pages/'; // префикс для ссылок из корня

const INDICE = [];

// --- Штаты: данные берём из data/estados.js ---
if (typeof ESTADOS !== 'undefined') {
  Object.keys(ESTADOS).forEach(uf => {
    const e = ESTADOS[uf];
    INDICE.push({
      tipo: 'Штат',
      titulo: `${e.nomeRu} (${uf})`,
      texto: `${e.nome} ${e.nomeRu} ${e.capital} ${e.regiao} ${e.descricao} ` +
      ((typeof ESTADOS2 !== 'undefined' && ESTADOS2[uf]) ? ESTADOS2[uf].maiores.join(' ') : ''),
      url: `${P}estado.html#${uf}`
    });
  });
}

// --- Вкладки «О Бразилии» ---
// ВАЖНО: id должны совпадать с data-tab ваших кнопок — сверьте со своим
// pages/brasil.html и поправьте при необходимости.
const TABS = [
  { id: 'pais',       titulo: 'О стране',          chaves: 'бразилия общее знакомство overview' },
  { id: 'populacao',  titulo: 'Население',         chaves: 'люди демография миграция' },
  { id: 'geografia',  titulo: 'География',         chaves: 'природа река амазонка климат рельеф' },
  { id: 'cultura',    titulo: 'Культура',          chaves: 'культура традиции праздники религия' },
  { id: 'musica',     titulo: 'Музыка и танцы',    chaves: 'самба босанова форро музыка танцы' },
  { id: 'cozinha',    titulo: 'Кухня',             chaves: 'еда фейжоада блюда напитки кафе' },
  { id: 'esporte',    titulo: 'Спорт',             chaves: 'футбол спорт олимпиада марафоны' },
  { id: 'literatura', titulo: 'Литература и кино', chaves: 'книги писатели кино фильмы' },
  { id: 'sights',     titulo: 'Достопримечательности', chaves: 'куда поехать места достопримечательности туризм' },
  { id: 'pratica',    titulo: 'Практика',          chaves: 'виза деньги транспорт безопасность советы' },
  { id: 'linguagem',  titulo: 'Слова и выражения', chaves: 'саудади слова фразы выражения язык' },
  { id: 'nomes',      titulo: 'Имена и фамилии',   chaves: 'имена фамилии' },
  { id: 'midia',      titulo: 'СМИ и медиа',       chaves: 'газеты сериалы пресса медиа' },
  { id: 'mitos',      titulo: 'Мифы и стереотипы', chaves: 'мифы стереотипы правда' },
  { id: 'russia',     titulo: 'Бразилия и Россия', chaves: 'россия отношения брикс' },
  { id: 'cronologia', titulo: 'Хронология',        chaves: 'история даты события годы' },
  { id: 'fatos',      titulo: 'Интересные факты',  chaves: 'факты удивительное рекорды' },
  { id: 'livros',     titulo: 'Книги и фильмы',    chaves: 'что читать смотреть книги фильмы' }
];
TABS.forEach(t => {
  INDICE.push({
    tipo: 'Вкладка',
    titulo: t.titulo,
    texto: `${t.titulo} ${t.chaves}`,
    url: `${P}brasil.html#${t.id}`
  });
});

// --- Города-миллионники ---
if (typeof CIDADES !== 'undefined') {
  CIDADES_ORDEM.forEach(id => {
    const c = CIDADES[id];
    INDICE.push({
      tipo: 'Город',
      titulo: c.nomeRu,
      texto: `${c.nome} ${c.nomeRu} ${c.uf} ${c.capital ? 'столица' : ''} миллионник`,
      url: `${P}cidade.html#${id}`
    });
  });
}

// --- Главы истории ---
const EPOCAS = [
  { id: 'epoca1500',  ano: '1500', titulo: 'Кабрал: случайное открытие' },
  { id: 'epoca1549',  ano: '1549', titulo: 'Генерал-губернаторство' },
  { id: 'epoca1693',  ano: '1693', titulo: 'Золото Минаса' },
  { id: 'epoca1808',  ano: '1808', titulo: 'Бегство двора в Рио' },
  { id: 'epoca1822',  ano: '1822', titulo: 'Независимость: империя' },
  { id: 'epoca1888',  ano: '1888', titulo: 'Lei Áurea: отмена рабства' },
  { id: 'epoca1889',  ano: '1889', titulo: 'Республика' },
  { id: 'epoca1930',  ano: '1930', titulo: 'Эра Варгаса' },
  { id: 'epoca1944',  ano: '1944', titulo: 'ФЭБ во Второй мировой' },
  { id: 'epoca1964',  ano: '1964', titulo: 'Диктатура: годы свинца' },
  { id: 'epoca1988',  ano: '1988', titulo: 'Новая конституция' },
  { id: 'epoca1994',  ano: '1994', titulo: 'План Реал' },
  { id: 'epoca2016',  ano: '2016', titulo: 'Импичмент и «Мойка»' },
  { id: 'epoca2023',  ano: '2023', titulo: 'Штурм и наши дни' }
];
EPOCAS.forEach(e => {
  INDICE.push({
    tipo: 'История',
    titulo: `${e.ano} — ${e.titulo}`,
    texto: `${e.ano} ${e.titulo}`,
    url: `${P}historia.html#${e.id}`
  });
});

// --- Логика поиска и вывода ---
const campo = document.getElementById('campo-busca');
const saida = document.getElementById('busca-resultados');

function buscar(q) {
  q = q.trim().toLowerCase();
  if (q.length < 2) return [];
  return INDICE.filter(r =>
    r.titulo.toLowerCase().includes(q) || r.texto.toLowerCase().includes(q)
  ).slice(0, 8);
}

function mostrar(resultados) {
  if (!resultados.length) {
    saida.innerHTML = '<div class="busca-vazio">Ничего не найдено</div>';
    saida.classList.add('aberta');
    return;
  }
  saida.innerHTML = resultados.map(r => `
    <a class="busca-item" href="${r.url}">
      <span class="busca-tipo">${r.tipo}</span>
      <span class="busca-nome">${r.titulo}</span>
    </a>`).join('');
  saida.classList.add('aberta');
}

campo.addEventListener('input', () => mostrar(buscar(campo.value)));

campo.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const r = buscar(campo.value);
    if (r.length) window.location.href = r[0].url;
  }
  if (e.key === 'Escape') {
    saida.classList.remove('aberta');
    campo.blur();
  }
});

document.addEventListener('click', e => {
  if (!e.target.closest('.busca')) saida.classList.remove('aberta');
});
