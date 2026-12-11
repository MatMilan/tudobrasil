// Стрелки «предыдущий / следующий штат». Перестраиваются при смене якоря.

(function () {
    function mostrarNav() {
      document.querySelectorAll('.nav-estados').forEach(n => n.remove());
  
      const ufAtual = location.hash.slice(1).toUpperCase();
      if (typeof ESTADOS === 'undefined' || !ESTADOS[ufAtual]) return;
  
      const ordem = Object.keys(ESTADOS).sort();
      const i = ordem.indexOf(ufAtual);
      const prev = ordem[(i - 1 + ordem.length) % ordem.length];
      const next = ordem[(i + 1) % ordem.length];
  
      const nav = document.createElement('nav');
      nav.className = 'nav-estados';
      nav.innerHTML = `
        <a href="estado.html#${prev}" class="nav-estados-link">
          ← ${ESTADOS[prev].nomeRu} (${prev})
        </a>
        <span class="nav-estados-contador">${i + 1} из ${ordem.length}</span>
        <a href="estado.html#${next}" class="nav-estados-link">
          ${ESTADOS[next].nomeRu} (${next}) →
        </a>`;
  
      const alvo = document.getElementById('estado-conteudo');
      if (!alvo) return;
      alvo.prepend(nav);
      alvo.appendChild(nav.cloneNode(true));
    }
  
    mostrarNav();
    window.addEventListener('hashchange', mostrarNav);
  })();
  