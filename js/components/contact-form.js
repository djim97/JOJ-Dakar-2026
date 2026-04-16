/* ==========================================================================
   Contact Form Component
   Client-side form validation with French error messages and success state
   ========================================================================== */

/**
 * Initializes contact form validation and handlers
 */
function initContactForm() {
  var form = document.getElementById('contact-form');
  var successPanel = document.getElementById('contact-success');
  var resetBtn = document.getElementById('contact-reset');

  if (!form || !successPanel) return;

  var fields = [
    {
      name: 'name',
      minLength: 2,
      message: 'Veuillez entrer votre nom (minimum 2 caracteres)',
      type: 'text'
    },
    {
      name: 'email',
      minLength: 1,
      message: 'Veuillez entrer une adresse email valide',
      type: 'email'
    },
    {
      name: 'subject',
      minLength: 3,
      message: 'Veuillez entrer un sujet (minimum 3 caracteres)',
      type: 'text'
    },
    {
      name: 'message',
      minLength: 10,
      message: 'Veuillez entrer un message (minimum 10 caracteres)',
      type: 'text'
    }
  ];

  /**
   * Validates a single field
   * @param {Object} field - Field configuration object
   * @returns {boolean} True if field is valid
   */
  function validateField(field) {
    var input = form.elements[field.name];
    var errorEl = document.getElementById('error-' + field.name);
    var value = input.value.trim();
    var hasError = false;

    if (value.length < field.minLength) {
      hasError = true;
    }

    if (field.type === 'email' && value.length > 0) {
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        hasError = true;
      }
    }

    if (hasError) {
      input.classList.add('form-group__input--error');
      if (input.tagName === 'TEXTAREA') {
        input.classList.add('form-group__textarea--error');
      }
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = field.message;
    } else {
      input.classList.remove('form-group__input--error');
      input.classList.remove('form-group__textarea--error');
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }

    return !hasError;
  }

  /**
   * Validates entire form
   * @returns {boolean} True if all fields are valid
   */
  function validateForm() {
    var isValid = true;
    for (var i = 0; i < fields.length; i++) {
      if (!validateField(fields[i])) {
        isValid = false;
      }
    }
    return isValid;
  }

  /**
   * Submit handler
   */
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (validateForm()) {
      // Show success panel - use textContent for user data (XSS prevention)
      var nameValue = form.elements.name.value.trim();
      var nameSpan = document.getElementById('success-name');
      nameSpan.textContent = nameValue;

      form.setAttribute('hidden', '');
      successPanel.removeAttribute('hidden');
    }
  });

  /**
   * Reset button handler
   */
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      // Reset form and show it again
      form.reset();

      // Clear all error states
      for (var i = 0; i < fields.length; i++) {
        var input = form.elements[fields[i].name];
        var errorEl = document.getElementById('error-' + fields[i].name);
        input.classList.remove('form-group__input--error');
        input.classList.remove('form-group__textarea--error');
        input.removeAttribute('aria-invalid');
        errorEl.textContent = '';
      }

      successPanel.setAttribute('hidden', '');
      form.removeAttribute('hidden');
      form.elements.name.focus();
    });
  }
}
