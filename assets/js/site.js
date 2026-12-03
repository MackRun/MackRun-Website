// Mobile menu toggle (Figma "Menu open · Mobile")
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  function setOpen(open) {
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', function () {
    setOpen(!document.body.classList.contains('menu-open'));
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (mq) {
    if (mq.matches) setOpen(false);
  });
})();

// FAQ accordions
// [data-accordion]: only one answer open at a time.
// [data-open-desktop]: the Figma desktop frames show every answer beside its
// question, so above 900px all items are open and can't be collapsed; below
// that it falls back to the accordion with the first item open.
(function () {
  var desktop = window.matchMedia('(min-width: 901px)');
  var groups = document.querySelectorAll('[data-accordion]');

  function isStatic(group) {
    return group.hasAttribute('data-open-desktop') && desktop.matches;
  }

  function sync() {
    groups.forEach(function (group) {
      if (!group.hasAttribute('data-open-desktop')) return;
      group.querySelectorAll('details').forEach(function (d, i) {
        d.open = desktop.matches || i === 0;
      });
    });
  }

  groups.forEach(function (group) {
    group.addEventListener('toggle', function (e) {
      if (!e.target.open || isStatic(group)) return;
      group.querySelectorAll('details[open]').forEach(function (d) {
        if (d !== e.target) d.open = false;
      });
    }, true);
    group.addEventListener('click', function (e) {
      if (isStatic(group) && e.target.closest('summary')) e.preventDefault();
    });
  });

  sync();
  desktop.addEventListener('change', sync);
})();
