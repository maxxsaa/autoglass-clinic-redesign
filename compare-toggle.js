/**
 * Bottom-right variant selector:
 * 1 = Today (live site)
 * 2 = Slight changes
 * 3 = Advanced
 * Persists across pages via localStorage.
 */
(function () {
  var KEY = 'agc-view';
  var DEFAULT = '2';
  var VALID = { '1': true, '2': true, '3': true };

  function normalize(v) {
    if (VALID[v]) return v;
    // migrate old Off/On values
    if (v === 'original') return '1';
    if (v === 'modified') return '2';
    return DEFAULT;
  }

  function read() {
    try {
      return normalize(localStorage.getItem(KEY));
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
    wrap.setAttribute('aria-label', 'Choisir une variante');
    wrap.innerHTML =
      '<span class="agc-compare-label">Variante</span>' +
      '<div class="agc-compare-switch agc-compare-switch-3">' +
      '<button type="button" class="agc-compare-btn" data-agc-set="1" title="Site actuel">1<span class="agc-compare-hint">Today</span></button>' +
      '<button type="button" class="agc-compare-btn" data-agc-set="2" title="Légères améliorations">2<span class="agc-compare-hint">Slight</span></button>' +
      '<button type="button" class="agc-compare-btn" data-agc-set="3" title="Améliorations avancées">3<span class="agc-compare-hint">Advanced</span></button>' +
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

  document.documentElement.setAttribute('data-agc-view', read());

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
