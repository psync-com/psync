// Contador de visitas de PSYNC: sin cookies ni datos personales.
// Solo suma 1 por página, día y origen (utm_source o el sitio de donde viene).
(function () {
  try {
    if (navigator.webdriver) return;
    if (sessionStorage.getItem('psync_v_' + location.pathname)) return;
    sessionStorage.setItem('psync_v_' + location.pathname, '1');
  } catch (e) {}
  try {
    var pagina = location.pathname.toLowerCase().replace(/\.html$/, '').replace(/^\/index$/, '/') || '/';
    if (!/^\/[a-z0-9\/_-]*$/.test(pagina)) return;
    var origen = 'directo';
    var utm = new URLSearchParams(location.search).get('utm_source');
    if (utm) origen = utm;
    else if (document.referrer) {
      var h = new URL(document.referrer).hostname.replace(/^www\./, '').replace(/^l\./, '').replace(/^lm\./, '').replace(/^m\./, '');
      if (h && h !== location.hostname.replace(/^www\./, '')) origen = h;
      else origen = null;
    }
    if (!origen) return; // navegación interna: no cuenta como nueva entrada
    origen = origen.toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 60) || 'otro';
    fetch('https://ngtkghhjkdrwcxavktxu.supabase.co/rest/v1/rpc/registrar_visita', {
      method: 'POST', keepalive: true,
      headers: { 'Content-Type': 'application/json', apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ndGtnaGhqa2Ryd2N4YXZrdHh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5MTkxNjAsImV4cCI6MjA5NTQ5NTE2MH0.MB3RlA5iFdd1PB62ftx6pqfkucZTNbBnpQ_641G86I0', Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ndGtnaGhqa2Ryd2N4YXZrdHh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5MTkxNjAsImV4cCI6MjA5NTQ5NTE2MH0.MB3RlA5iFdd1PB62ftx6pqfkucZTNbBnpQ_641G86I0' },
      body: JSON.stringify({ p_pagina: pagina, p_origen: origen })
    }).catch(function () {});
  } catch (e) {}
})();
