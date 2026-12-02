// Asistente de PSYNC: preguntas frecuentes con respuestas fijas (sin IA).
// No guarda conversaciones ni datos personales. Solo suma, de forma anónima,
// qué pregunta se abrió (para saber qué dudas tiene la gente).
(function () {
  if (window.__psyncAsistente) return;
  window.__psyncAsistente = true;

  var WA_NUM = '56981420732';
  function wa(msg) { return 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(msg); }
  var RESERVAR = { txt: 'Reservar sesión', href: 'formulario.html', solid: true };
  var WHATSAPP = { txt: 'Hablar por WhatsApp', href: wa('Hola PSYNC, tengo una duda sobre la Sesión de Arquitectura'), ext: true };

  var TEMAS = [
    { id: 'como-funciona', q: '¿Cómo funciona?',
      a: '<p>Son cinco pasos:</p><ol>' +
         '<li><b>Formulario</b> (~5 min): nos cuentas qué te trae a terapia.</li>' +
         '<li><b>Sesión de Arquitectura</b> (40 min, online) con nosotras, las cofundadoras, ambas psicólogas.</li>' +
         '<li><b>Diseño del match</b>: elegimos a mano 2 o 3 profesionales para ti.</li>' +
         '<li><b>Sesión de Devolución</b> (~20 min): te las presentamos y te explicamos por qué.</li>' +
         '<li><b>Primera sesión</b> con quien elijas, con 15% de descuento.</li></ol>',
      btn: [RESERVAR, WHATSAPP] },
    { id: 'precio', q: '¿Cuánto cuesta?',
      a: '<p>La <b>Sesión de Arquitectura</b> vale <b>$25.000</b> (40 min). Incluye el diseño de tu match y la Sesión de Devolución.</p>' +
         '<p>Tu <b>primera sesión</b> con la psicóloga o psicólogo que elijas tiene <b>15% de descuento</b>. Desde la segunda rige su tarifa regular, que depende de cada profesional.</p>' +
         '<p>El pago lo coordinamos contigo directamente cuando te contactamos.</p>',
      btn: [RESERVAR, WHATSAPP] },
    { id: 'modalidad', q: '¿Es online o presencial?',
      a: '<p>La Sesión de Arquitectura y la de Devolución son <b>online</b>.</p>' +
         '<p>La terapia puede ser <b>online o presencial</b>, según lo que prefieras y lo que ofrezca la profesional que elijas. En el formulario nos cuentas tu preferencia.</p>',
      btn: [RESERVAR] },
    { id: 'isapre', q: '¿Puedo pedir reembolso a mi isapre?',
      a: '<p>Las psicólogas y psicólogos de la red emiten <b>boleta de honorarios</b>, con la que puedes solicitar el reembolso a tu isapre o seguro según las condiciones de tu plan.</p>' +
         '<p>Si tienes una duda sobre tu caso, escríbenos.</p>',
      btn: [WHATSAPP] },
    { id: 'tiempos', q: '¿Cuándo me contactan?',
      a: '<p>Cuando envías el formulario, te escribimos dentro de <b>24 a 48 horas</b> para coordinar el día y la hora de tu Sesión de Arquitectura.</p>' +
         '<p>Después, el match y la devolución se coordinan en el menor tiempo posible.</p>',
      btn: [RESERVAR] },
    { id: 'confidencial', q: '¿Es confidencial?',
      a: '<p>Sí. Lo que compartes en el formulario y en la sesión lo vemos solo nosotras y, después, la profesional que tú elijas. Se usa únicamente para diseñar tu match.</p>' +
         '<p>Más detalle en la <a href="politica-de-privacidad.html">Política de Privacidad</a>.</p>',
      btn: [RESERVAR] },
    { id: 'no-convence', q: '¿Y si ninguna opción me convence?',
      a: '<p>La Sesión de Devolución es una conversación, no una asignación. Si ninguna opción te calza, lo conversamos y ajustamos el match.</p>',
      btn: [RESERVAR, WHATSAPP] },
    { id: 'psicologa', q: 'Soy psicóloga/o y quiero sumarme',
      a: '<p>¡Qué bueno! Buscamos profesionales con título validado, enfoque terapéutico definido, experiencia clínica y espacio de supervisión.</p>' +
         '<p>Postulas en un formulario y luego te contactamos para conocernos.</p>',
      btn: [{ txt: 'Postular a la red', href: 'postulacion-psicologo.html', solid: true },
            { txt: 'Hablar por WhatsApp', href: wa('Hola PSYNC, soy psicóloga/o y quiero saber más sobre la red'), ext: true }] },
    { id: 'crisis', q: 'Estoy pasando un momento muy difícil', crisis: true,
      a: '<p><b>Si estás en peligro o piensas en hacerte daño, no esperes:</b></p>' +
         '<p>📞 <a href="tel:*4141"><b>*4141</b></a> · Línea de prevención del suicidio (gratis, 24 horas)<br>' +
         '🚑 <a href="tel:131"><b>131</b></a> · SAMU<br>' +
         '🏥 O acude al servicio de urgencias más cercano.</p>' +
         '<p>PSYNC no es un servicio de urgencias. Cuando estés a salvo, aquí estaremos para ayudarte a encontrar a tu psicóloga o psicólogo.</p>',
      btn: [] }
  ];

  var css = '' +
  '.pa-fab{position:fixed;right:20px;bottom:20px;z-index:95;display:flex;align-items:center;gap:8px;padding:0 18px 0 14px;height:52px;border:none;border-radius:26px;background:#4B1E23;color:#F6EEE9;font:500 14px Montserrat,system-ui,sans-serif;box-shadow:0 6px 20px rgba(53,22,26,.28);cursor:pointer;transition:bottom .25s ease,transform .15s ease}' +
  '.pa-fab:hover{transform:translateY(-1px)}' +
  '.pa-fab svg{width:22px;height:22px;flex:none}' +
  '.pa-fab.pa-alto{bottom:92px}' +
  '.pa-panel{position:fixed;right:20px;bottom:84px;z-index:120;width:360px;max-width:calc(100vw - 24px);max-height:min(620px,calc(100vh - 170px));display:flex;flex-direction:column;background:#FDFAF7;color:#3D2212;border-radius:16px;box-shadow:0 12px 40px rgba(53,22,26,.28);overflow:hidden;font-family:Montserrat,system-ui,sans-serif;opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .2s ease,transform .2s ease}' +
  '.pa-panel.pa-open{opacity:1;transform:none;pointer-events:auto}' +
  '.pa-panel.pa-alto{bottom:156px;max-height:min(620px,calc(100vh - 240px))}' +
  '.pa-head{display:flex;align-items:center;gap:10px;padding:14px 16px;background:#4B1E23;color:#F6EEE9}' +
  '.pa-head b{font-size:15px;font-weight:600;display:block}' +
  '.pa-head small{font-size:12px;opacity:.75}' +
  '.pa-head .pa-x{margin-left:auto;background:none;border:none;color:inherit;font-size:22px;line-height:1;cursor:pointer;padding:4px 6px}' +
  '.pa-back{background:none;border:none;color:inherit;font-size:20px;cursor:pointer;padding:2px 6px 2px 0}' +
  '.pa-body{padding:16px;overflow-y:auto;flex:1;font-size:14px;line-height:1.55}' +
  '.pa-body p{margin:0 0 10px}.pa-body ol{margin:0 0 10px;padding-left:20px}.pa-body li{margin-bottom:6px}' +
  '.pa-body a{color:#851B33}' +
  '.pa-saludo{background:#F1E8E3;border-radius:12px 12px 12px 4px;padding:12px 14px;margin-bottom:14px}' +
  '.pa-q{display:block;width:100%;text-align:left;margin:0 0 8px;padding:11px 14px;border:1px solid #DDD4C8;border-radius:12px;background:#fff;color:#3D2212;font:inherit;cursor:pointer;transition:border-color .15s,background .15s}' +
  '.pa-q:hover,.pa-q:focus-visible{border-color:#4B1E23;background:#FBF6F3;outline:none}' +
  '.pa-q.pa-crisis{border-color:#E2B4AD;color:#8C2A1F}' +
  '.pa-pregunta{font-weight:600;margin-bottom:10px}' +
  '.pa-resp{background:#F1E8E3;border-radius:12px 12px 12px 4px;padding:12px 14px}' +
  '.pa-resp.pa-r-crisis{background:#FBEDEA}' +
  '.pa-btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}' +
  '.pa-btn{display:inline-block;padding:10px 16px;border-radius:999px;border:1px solid #4B1E23;color:#4B1E23!important;text-decoration:none;font-size:13px;font-weight:500}' +
  '.pa-btn.pa-solid{background:#4B1E23;color:#F6EEE9!important}' +
  '.pa-otra{margin-top:16px;background:none;border:none;color:#7A5840;font:inherit;font-size:13px;text-decoration:underline;cursor:pointer;padding:0}' +
  '.pa-foot{padding:10px 16px;border-top:1px solid #EBE3DD;font-size:12px;color:#7A5840;background:#FDFAF7}' +
  '.pa-foot a{color:#8C2A1F;font-weight:600;text-decoration:none}' +
  '@media (max-width:480px){.pa-fab span{display:none}.pa-fab{width:52px;padding:0;justify-content:center;right:16px}.pa-panel{right:12px;left:12px;width:auto;max-width:none}}' +
  '@media (prefers-reduced-motion:reduce){.pa-fab,.pa-panel{transition:none}}';

  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var fab = document.createElement('button');
  fab.className = 'pa-fab'; fab.type = 'button';
  fab.setAttribute('aria-label', 'Abrir preguntas frecuentes'); fab.setAttribute('aria-expanded', 'false');
  fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.8 7L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><span>¿Dudas?</span>';

  var panel = document.createElement('div');
  panel.className = 'pa-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Preguntas frecuentes de PSYNC');
  panel.innerHTML = '<div class="pa-head"></div><div class="pa-body" tabindex="-1"></div>' +
    '<div class="pa-foot">¿En crisis? Llama al <a href="tel:*4141">*4141</a> (gratis, 24 h) o al <a href="tel:131">131</a>.</div>';
  document.body.appendChild(panel); document.body.appendChild(fab);

  var head = panel.querySelector('.pa-head'), body = panel.querySelector('.pa-body');

  function registrar(id) {
    try {
      fetch('https://ngtkghhjkdrwcxavktxu.supabase.co/rest/v1/rpc/registrar_visita', {
        method: 'POST', keepalive: true,
        headers: { 'Content-Type': 'application/json',
          apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ndGtnaGhqa2Ryd2N4YXZrdHh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5MTkxNjAsImV4cCI6MjA5NTQ5NTE2MH0.MB3RlA5iFdd1PB62ftx6pqfkucZTNbBnpQ_641G86I0', Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ndGtnaGhqa2Ryd2N4YXZrdHh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5MTkxNjAsImV4cCI6MjA5NTQ5NTE2MH0.MB3RlA5iFdd1PB62ftx6pqfkucZTNbBnpQ_641G86I0' },
        body: JSON.stringify({ p_pagina: '/asistente/' + id, p_origen: 'asistente' })
      }).catch(function () {});
    } catch (e) {}
  }

  function cabecera(conVolver) {
    head.innerHTML = (conVolver ? '<button class="pa-back" type="button" aria-label="Volver">←</button>' : '') +
      '<div><b>PSYNC</b><small>Dominga y Angelita · psicólogas</small></div>' +
      '<button class="pa-x" type="button" aria-label="Cerrar">×</button>';
    head.querySelector('.pa-x').onclick = cerrar;
    if (conVolver) head.querySelector('.pa-back').onclick = inicio;
  }

  function inicio() {
    cabecera(false);
    body.innerHTML = '<div class="pa-saludo">¡Hola! 👋 ¿En qué te podemos ayudar? Elige una pregunta:</div>' +
      TEMAS.map(function (t, i) {
        return '<button class="pa-q' + (t.crisis ? ' pa-crisis' : '') + '" type="button" data-i="' + i + '">' + t.q + '</button>';
      }).join('');
    Array.prototype.forEach.call(body.querySelectorAll('.pa-q'), function (b) {
      b.onclick = function () { mostrar(+b.getAttribute('data-i')); };
    });
    body.scrollTop = 0;
  }

  function mostrar(i) {
    var t = TEMAS[i];
    cabecera(true);
    body.innerHTML = '<div class="pa-pregunta">' + t.q + '</div>' +
      '<div class="pa-resp' + (t.crisis ? ' pa-r-crisis' : '') + '">' + t.a + '</div>' +
      (t.btn.length ? '<div class="pa-btns">' + t.btn.map(function (b) {
        return '<a class="pa-btn' + (b.solid ? ' pa-solid' : '') + '" href="' + b.href + '"' + (b.ext ? ' target="_blank" rel="noopener"' : '') + '>' + b.txt + '</a>';
      }).join('') + '</div>' : '') +
      '<button class="pa-otra" type="button">Ver otras preguntas</button>';
    body.querySelector('.pa-otra').onclick = inicio;
    body.scrollTop = 0; body.focus();
    registrar(t.id);
  }

  function abrir() { inicio(); panel.classList.add('pa-open'); fab.setAttribute('aria-expanded', 'true'); var b = body.querySelector('.pa-q'); if (b) b.focus(); }
  function cerrar() { panel.classList.remove('pa-open'); fab.setAttribute('aria-expanded', 'false'); fab.focus(); }
  fab.onclick = function () { panel.classList.contains('pa-open') ? cerrar() : abrir(); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('pa-open')) cerrar(); });

  // En celular, la barra fija "Reservar mi sesión" ocupa el borde inferior: subimos la burbuja.
  var barra = document.getElementById('ctaFija');
  if (barra && window.MutationObserver) {
    var ajustar = function () {
      var v = barra.classList.contains('visible') && getComputedStyle(barra).display !== 'none';
      fab.classList.toggle('pa-alto', v); panel.classList.toggle('pa-alto', v);
    };
    new MutationObserver(ajustar).observe(barra, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('resize', ajustar); ajustar();
  }
})();
