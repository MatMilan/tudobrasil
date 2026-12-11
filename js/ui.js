// Общий интерфейс: тёмная тема + кнопка «наверх».

(function () {
    // --- Тёмная тема ---
    const TEMA_KEY = 'tudobrasil-tema';
  
    const btnTema = document.createElement('button');
    btnTema.className = 'tema-btn';
    btnTema.type = 'button';
    btnTema.setAttribute('aria-label', 'Переключить тему');
  
    const cabecalho = document.querySelector('.site-header .container');
    if (cabecalho) cabecalho.appendChild(btnTema);
  
    function aplicar(tema) {
      document.body.classList.toggle('tema-escuro', tema === 'escuro');
      btnTema.textContent = tema === 'escuro' ? '☀' : '☾';
      btnTema.title = tema === 'escuro' ? 'Светлая тема' : 'Тёмная тема';
    }
  
    let tema = 'claro';
    try { tema = localStorage.getItem(TEMA_KEY) || 'claro'; } catch (e) {}
    aplicar(tema);
  
    btnTema.addEventListener('click', () => {
      tema = (tema === 'escuro') ? 'claro' : 'escuro';
      try { localStorage.setItem(TEMA_KEY, tema); } catch (e) {}
      aplicar(tema);
    });
  
    // --- Кнопка «наверх» ---
    const btnTopo = document.createElement('button');
    btnTopo.className = 'btn-topo';
    btnTopo.type = 'button';
    btnTopo.textContent = '↑';
    btnTopo.title = 'Наверх';
    btnTopo.setAttribute('aria-label', 'Наверх');
    document.body.appendChild(btnTopo);
  
    btnTopo.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  
    function porNavedeni() {
      btnTopo.classList.toggle('vidno', window.scrollY > 600);
    }
    window.addEventListener('scroll', porNavedeni, { passive: true });
    porNavedeni();
  })();
  