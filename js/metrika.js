/* Яндекс Метрика. Загружается только если задан window.METRIKA_ID (index.html) и посетитель нажал «Согласен». */
(() => {
  const id = window.METRIKA_ID;
  const KEY = 'cookie-consent';
  const banner = document.getElementById('cookie');
  const store = v => { try { localStorage.setItem(KEY, v); } catch (e) { /* storage unavailable */ } };
  const load = () => {
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      k = e.createElement(t); a = e.getElementsByTagName(t)[0]; k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
    ym(id, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: false });
  };
  if (!id || !banner) return;
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* ignore */ }
  if (saved === 'yes') load(); else if (saved !== 'no') banner.hidden = false;
  document.getElementById('cookie-accept').addEventListener('click', () => { store('yes'); banner.hidden = true; load(); });
  document.getElementById('cookie-decline').addEventListener('click', () => { store('no'); banner.hidden = true; });
})();
