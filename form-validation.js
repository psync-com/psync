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
