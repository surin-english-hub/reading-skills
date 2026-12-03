/* Shared behaviour for every page: Thai on/off, character avatars, safe storage. */
(function () {
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked: page still works */ } }
  };
  window.SiteStore = store;

  // Thai translation toggle (Thai shown by default)
  const root = document.documentElement;
  const btn = document.getElementById('thToggle');
  const apply = on => {
    root.classList.toggle('no-th', !on);
    if (btn) { btn.setAttribute('aria-pressed', String(on)); btn.querySelector('span').textContent = on ? 'ภาษาไทย: เปิด' : 'ภาษาไทย: ปิด'; }
  };
  let thOn = store.get('rs-th', true);
  apply(thOn);
  if (btn) btn.addEventListener('click', () => { thOn = !thOn; store.set('rs-th', thOn); apply(thOn); });

  // Avatars: <span class="av" data-who="ploy" data-mood="talk"></span>
  if (window.Chars) {
    document.querySelectorAll('[data-who]').forEach(el => {
      el.innerHTML = Chars.avatar(el.dataset.who, el.dataset.mood || 'smile', el.dataset.bg || undefined);
    });
  }

  // Year in footer
  const y = document.getElementById('yr');
  if (y) y.textContent = '2569';
})();
