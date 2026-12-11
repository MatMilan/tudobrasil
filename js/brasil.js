// Переключение вкладок на странице «О Бразилии».
// Активная вкладка запоминается в адресе (#cartao, #historia...),
// поэтому на вкладку можно дать прямую ссылку.
const botoes = document.querySelectorAll('.tab-btn');
const paineis = document.querySelectorAll('.tab-panel');
const aviso = document.getElementById('tab-aviso');

function abrirTab(id) {
  const alvo = document.getElementById(id);

  botoes.forEach(b => b.classList.toggle('ativo', b.dataset.tab === id));
  paineis.forEach(p => p.classList.toggle('ativo', p.id === id));

  // Если готовой панели для вкладки ещё нет — показываем подсказку.
  aviso.hidden = Boolean(alvo);
}

botoes.forEach(btn => {
  btn.addEventListener('click', () => {
    location.hash = btn.dataset.tab; // это вызовет событие hashchange
  });
});

window.addEventListener('hashchange', () => abrirTab(location.hash.slice(1)));

abrirTab(location.hash.slice(1) || 'cartao');
