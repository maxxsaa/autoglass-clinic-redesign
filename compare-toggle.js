/**
 * Bottom-right Off / On control: Original (off) vs Modified (on).
 * Persists across pages via localStorage.
 */
(function () {
  var KEY = 'agc-view';
  var DEFAULT = 'modified';

  function read() {
    try {
      var v = localStorage.getItem(KEY);
      return v === 'original' || v === 'modified' ? v : DEFAULT;
    } catch (e) {
      return DEFAULT;
    }
  }

  function write(v) {
    try {
      localStorage.setItem(KEY, v);
    } catch (e) {}
  }

  function apply(view) {
    document.documentElement.setAttribute('data-agc-view', view);
    document.querySelectorAll('[data-agc-set]').forEach(function (btn) {
      var on = btn.getAttribute('data-agc-set') === view;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.classList.toggle('is-active', on);
    });
  }

  function mount() {
    if (document.querySelector('.agc-compare')) return;

    var wrap = document.createElement('div');
    wrap.className = 'agc-compare';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Afficher les modifications');
    wrap.innerHTML =
      '<span class="agc-compare-label">Modifications</span>' +
      '<div class="agc-compare-switch">' +
      '<button type="button" class="agc-compare-btn" data-agc-set="original">Off</button>' +
      '<button type="button" class="agc-compare-btn" data-agc-set="modified">On</button>' +
      '</div>';

    wrap.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-agc-set]');
      if (!btn) return;
      var view = btn.getAttribute('data-agc-set');
      write(view);
      apply(view);
    });

    document.body.appendChild(wrap);
    apply(read());
  }

  // Apply early to avoid flash of wrong mode once CSS is ready
  document.documentElement.setAttribute('data-agc-view', read());

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
