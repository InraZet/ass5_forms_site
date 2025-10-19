
(() => {
  'use strict';
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });
  const pass = document.getElementById('password');
  const confirm = document.getElementById('confirmPassword');
  if (pass && confirm) {
    const syncValidity = () => {
      if (confirm.value !== pass.value) {
        confirm.setCustomValidity('Пароли не совпадают');
      } else {
        confirm.setCustomValidity('');
      }
    };
    pass.addEventListener('input', syncValidity);
    confirm.addEventListener('input', syncValidity);
  }
})();
