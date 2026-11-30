// Validación compartida de los formularios de PSYNC (pacientes y postulaciones).
// Uso: psyncValidar([{ el, ok, msg }, ...]) → true si todo está bien.
//  - el: un input (o el primer input de un grupo de radios/checkboxes)
//  - ok: booleano, si el campo está bien
//  - msg: texto que se muestra bajo el campo si falta

(function () {
  // Que Enter no envíe el formulario a medio llenar (salvo en textareas).
  window.psyncBloquearEnter = function (form) {
    form.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      const t = e.target;
      if (t.tagName === 'TEXTAREA' || t.type === 'submit' || t.tagName === 'BUTTON') return;
      e.preventDefault();
    });
  };

  window.psyncEmailValido = function (v) {
    return !!v && /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v.trim());
  };

  window.psyncTelefonoValido = function (v) {
    return !!v && v.replace(/\D/g, '').length >= 8;
  };

  // ----- Sugerencia de dominio mal escrito ("gmail.con" → "gmail.com") -----
  const DOMINIOS = [
    'gmail.com', 'hotmail.com', 'hotmail.cl', 'hotmail.es', 'outlook.com', 'outlook.cl', 'outlook.es',
    'live.com', 'live.cl', 'yahoo.com', 'yahoo.es', 'icloud.com', 'me.com', 'protonmail.com', 'proton.me',
    'uc.cl', 'uchile.cl', 'miuandes.cl', 'uandes.cl', 'udp.cl', 'mail.udp.cl', 'alumnos.uc.cl', 'usach.cl',
    'udd.cl', 'uai.cl', 'alumnos.uai.cl', 'unab.cl', 'uss.cl', 'psync.cl',
  ];

  function distancia(a, b) {
    const m = a.length, n = b.length;
    const d = Array.from({ length: m + 1 }, (_, i) => [i].concat(Array(n).fill(0)));
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[m][n];
  }

  window.psyncSugerirEmail = function (email) {
    if (!email || email.indexOf('@') < 1) return null;
    const v = email.trim().toLowerCase();
    const at = v.lastIndexOf('@');
    const usuario = v.slice(0, at), dominio = v.slice(at + 1);
    if (!dominio || DOMINIOS.indexOf(dominio) !== -1) return null;
    let mejor = null, dist = 99;
    DOMINIOS.forEach(function (d) {
      const x = distancia(dominio, d);
      if (x < dist) { dist = x; mejor = d; }
    });
    const tope = dominio.length <= 6 ? 1 : 2;
    return mejor && dist > 0 && dist <= tope ? usuario + '@' + mejor : null;
  };

  // Muestra "¿Quisiste decir …?" bajo el campo. Devuelve una función que
  // indica si queda una sugerencia sin responder (para bloquear el envío).
  window.psyncActivarSugerenciaEmail = function (input) {
    const field = input.closest('.field');
    const box = document.createElement('div');
    box.className = 'email-sugerencia';
    box.hidden = true;
    field.appendChild(box);
    let sugerida = null, aceptadoTal = '';

    function revisar() {
      const v = input.value.trim();
      sugerida = (v && v !== aceptadoTal) ? psyncSugerirEmail(v) : null;
      if (!sugerida) { box.hidden = true; box.innerHTML = ''; return; }
      box.innerHTML = '';
      const txt = document.createElement('span');
      txt.textContent = '¿Quisiste decir ';
      const b = document.createElement('strong');
      b.textContent = sugerida;
      txt.appendChild(b);
      txt.appendChild(document.createTextNode('?'));
      const si = document.createElement('button');
      si.type = 'button'; si.textContent = 'Sí, corregir';
      si.onclick = function () { input.value = sugerida; sugerida = null; box.hidden = true; input.dispatchEvent(new Event('input', { bubbles: true })); };
      const no = document.createElement('button');
      no.type = 'button'; no.className = 'secundario'; no.textContent = 'No, está bien así';
      no.onclick = function () { aceptadoTal = input.value.trim(); sugerida = null; box.hidden = true; };
      box.append(txt, si, no);
      box.hidden = false;
    }
    input.addEventListener('blur', revisar);
    input.addEventListener('input', function () { if (!box.hidden) revisar(); });
    return function pendiente() { revisar(); return !!sugerida; };
  };

  function limpiar(field) {
    field.classList.remove('field--error');
    const m = field.querySelector('.field-error-msg');
    if (m) m.remove();
  }

  window.psyncValidar = function (reglas) {
    document.querySelectorAll('.field--error').forEach(limpiar);
    let primero = null;
    reglas.forEach(function (r) {
      if (r.ok) return;
      const field = r.el && r.el.closest('.field');
      if (!field) return;
      if (field.classList.contains('field--error')) return;
      field.classList.add('field--error');
      const p = document.createElement('p');
      p.className = 'field-error-msg';
      p.textContent = r.msg;
      field.appendChild(p);
      if (!primero) primero = field;
    });
    if (primero) {
      primero.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }
    return true;
  };

  // Al corregir un campo, se quita el aviso de error.
  document.addEventListener('input', function (e) {
    const f = e.target.closest && e.target.closest('.field--error');
    if (f) limpiar(f);
  });
  document.addEventListener('change', function (e) {
    const f = e.target.closest && e.target.closest('.field--error');
    if (f) limpiar(f);
  });
})();
