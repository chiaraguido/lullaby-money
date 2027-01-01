/* Da dove arriva chi si iscrive: il canale, la campagna e la prima pagina viaggiano nel link verso l'app. Niente cookie, niente salvato sul dispositivo (1/1/2027) */
(function () {
  var q = new URLSearchParams(location.search), g = function (k) { return (q.get(k) || '').toLowerCase(); }, h = '';
  try { h = new URL(document.referrer).hostname.replace(/^(www|m|l|lm|out)\./, ''); } catch (e) {}
  var M = [[/instagram\.com$/, 'instagram'], [/facebook\.com$|^fb\./, 'facebook'], [/bsky\.app$/, 'bluesky'], [/tiktok\.com$/, 'tiktok'], [/pinterest\.|^pin\.it$/, 'pinterest'], [/youtube\.com$|^youtu\.be$/, 'youtube'], [/linkedin\.com$|^lnkd\.in$/, 'linkedin'], [/whatsapp\.com$|^wa\.me$/, 'whatsapp'], [/chatgpt\.com$|openai\.com$/, 'chatgpt'], [/^lullaby\.100tak\.com$/, 'foglio'], [/(^|\.)google\.[a-z.]+$/, 'google'], [/bing\.com$/, 'bing']], da = g('da') || g('utm_source');
  if (!da && q.get('gclid')) da = 'google ads';
  if (!da && h && h !== location.hostname) { da = h; M.some(function (m) { if (m[0].test(h)) { da = m[1]; return true; } }); }
  if (!da && q.get('fbclid')) da = 'facebook';
  da = da || 'diretto'; var c = g('c') || g('utm_campaign'), p = g('p') || location.pathname.toLowerCase();
  function porta(e) { var a = e.target.closest && e.target.closest('a[href]'); if (!a) return; var u; try { u = new URL(a.href); } catch (x) { return; }
    if (u.hostname !== 'app.lullaby.money' && u.origin !== location.origin || !/^https?:/.test(u.protocol) || u.origin === location.origin && u.pathname === location.pathname && u.hash) return;
    u.searchParams.set('da', da); if (c) u.searchParams.set('c', c); u.searchParams.set('p', p); a.href = u.href; }
  addEventListener('click', porta, true); addEventListener('auxclick', porta, true);
})();
