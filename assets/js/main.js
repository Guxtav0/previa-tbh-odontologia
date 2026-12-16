(() => {
  // Mobile menu
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      menu.hidden = expanded;
    });
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        menu.hidden = true;
      });
    });
  }

  // Smooth interactive stacked deck (scrollHeight -> 0px)
  const deckCards = Array.from(document.querySelectorAll('[data-deck-card]'));
  const closeCard = (item) => {
    const panel = item.querySelector('.deck-panel');
    const btn = item.querySelector('.deck-trigger');
    if (!panel || !item.classList.contains('is-active')) return;
    panel.style.height = `${panel.scrollHeight}px`;
    void panel.offsetHeight;
    item.classList.remove('is-active');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    panel.style.height = '0px';
  };
  const openCard = (item) => {
    const panel = item.querySelector('.deck-panel');
    const btn = item.querySelector('.deck-trigger');
    if (!panel) return;
    item.classList.add('is-active');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    panel.style.height = `${panel.scrollHeight}px`;
  };
  deckCards.forEach((card) => {
    const btn = card.querySelector('.deck-trigger');
    const panel = card.querySelector('.deck-panel');
    if (!btn || !panel) return;
    panel.style.height = card.classList.contains('is-active') ? 'auto' : '0px';
    panel.addEventListener('transitionend', (ev) => {
      if (ev.propertyName === 'height' && card.classList.contains('is-active')) {
        panel.style.height = 'auto';
      }
    });
    btn.addEventListener('click', () => {
      const isAlreadyActive = card.classList.contains('is-active');
      deckCards.forEach((item) => { if (item !== card) closeCard(item); });
      if (isAlreadyActive) closeCard(card);
      else openCard(card);
    });
  });

  // Smooth interactive tabs (BrightDental / Insove)
  document.querySelectorAll('[data-tabs]').forEach((shell) => {
    const tabs = Array.from(shell.querySelectorAll('[data-tab-target]'));
    const panels = Array.from(shell.querySelectorAll('[role="tabpanel"]'));
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('data-tab-target');
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panels.forEach((p) => {
          const active = p.id === targetId;
          p.classList.toggle('is-active', active);
          p.hidden = !active;
        });
      });
    });
  });
})();
