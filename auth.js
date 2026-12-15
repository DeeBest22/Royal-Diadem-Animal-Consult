/* Front-end behaviour for the login and sign up forms.
   There is no server here yet: when a form is valid, the submit handler below
   is where you would send the data to your backend (see the TODO). */
(function () {
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var PHONE = /^\+?[0-9][0-9\s\-]{6,18}$/;

  var rules = {
    required: function (v) { return v.trim() !== ''; },
    email: function (v) { return EMAIL.test(v.trim()); },
    phone: function (v) { return PHONE.test(v.trim()); },
    minlen8: function (v) { return v.length >= 8; },
    checked: function (v, el) { return el.checked; }
  };

  function validateField(field) {
    var input = field.querySelector('input');
    var checks = (input.getAttribute('data-rules') || '').split(' ').filter(Boolean);
    var ok = checks.every(function (name) { return rules[name](input.value, input); });
    field.classList.toggle('invalid', !ok);
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    return ok;
  }

  // show / hide password
  document.querySelectorAll('.toggle-pw').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var input = btn.parentElement.querySelector('input');
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.classList.toggle('on', show);
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      input.focus();
    });
  });

  document.querySelectorAll('form.form').forEach(function (form) {
    var fields = Array.prototype.slice.call(form.querySelectorAll('.field'));

    fields.forEach(function (field) {
      var input = field.querySelector('input');
      input.addEventListener('blur', function () { if (input.value !== '' || field.classList.contains('invalid')) validateField(field); });
      input.addEventListener('input', function () { if (field.classList.contains('invalid')) validateField(field); });
      input.addEventListener('change', function () { if (field.classList.contains('invalid')) validateField(field); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var allOk = true, firstBad = null;
      fields.forEach(function (f) {
        if (!validateField(f)) { allOk = false; if (!firstBad) firstBad = f; }
      });
      var note = form.querySelector('.form-note');
      if (note) note.classList.remove('show');
      if (!allOk) { firstBad.querySelector('input').focus(); return; }

      var btn = form.querySelector('.submit');
      btn.classList.add('loading'); btn.disabled = true;

      // TODO: send the form data to your backend here, for example:
      // fetch('/api/login', { method: 'POST', body: new FormData(form) })
      setTimeout(function () {
        btn.classList.remove('loading'); btn.disabled = false;
        if (note) {
          note.textContent = 'The form is valid. Connect it to your server to finish ' + (form.getAttribute('data-kind') === 'signup' ? 'creating accounts.' : 'signing in.');
          note.classList.add('show');
        }
      }, 900);
    });
  });
})();
