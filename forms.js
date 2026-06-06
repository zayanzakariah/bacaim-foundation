// Form submission — uses Formspree (https://formspree.io)
// Set data-formspree="YOUR_FORM_ID" on each <form> element

(function () {
  document.querySelectorAll('form[data-formspree]').forEach(function (form) {
    var submitBtn = form.querySelector('.pf-submit');
    var formId = form.getAttribute('data-formspree');
    var endpoint = 'https://formspree.io/f/' + formId;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic required-field validation
      var valid = true;
      form.querySelectorAll('[required]').forEach(function (field) {
        var row = field.closest('.pf-row');
        if (!field.value.trim()) {
          if (row) row.classList.add('pf-error');
          valid = false;
        } else {
          if (row) row.classList.remove('pf-error');
        }
      });
      if (!valid) return;

      // Loading state
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';

      fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (res.ok) {
            showSuccess(form);
          } else {
            res.json().then(function (data) {
              showError(submitBtn, data.error || 'Something went wrong. Please try again.');
            }).catch(function () {
              showError(submitBtn, 'Something went wrong. Please try again.');
            });
          }
        })
        .catch(function () {
          showError(submitBtn, 'Network error — check your connection and try again.');
        });
    });

    // Clear error styling on input
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('input', function () {
        var row = this.closest('.pf-row');
        if (row) row.classList.remove('pf-error');
      });
    });
  });

  function showSuccess(form) {
    var nameField = form.querySelector('[name="name"]');
    var firstName = nameField && nameField.value.trim().split(' ')[0];

    // Build success UI using DOM — no innerHTML with user data
    var wrap = document.createElement('div');
    wrap.className = 'form-success';

    var icon = document.createElement('div');
    icon.className = 'form-success-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '✓';

    var title = document.createElement('h2');
    title.className = 'form-success-title';
    title.textContent = firstName ? 'Message sent, ' + firstName + '.' : 'Message sent.';

    var body = document.createElement('p');
    body.className = 'form-success-body';
    body.textContent = 'Thank you for reaching out. Isabel will be in touch with you shortly.';

    var link = document.createElement('a');
    link.href = 'index.html';
    link.className = 'btn-solid';
    link.style.marginTop = '32px';
    link.style.display = 'inline-flex';
    link.textContent = 'Back to Home';

    wrap.appendChild(icon);
    wrap.appendChild(title);
    wrap.appendChild(body);
    wrap.appendChild(link);

    form.parentNode.insertBefore(wrap, form);
    form.remove();
  }

  function showError(btn, message) {
    btn.disabled = false;
    btn.textContent = 'Get In Touch →';

    var existing = btn.parentElement.querySelector('.pf-err-msg');
    if (existing) existing.remove();

    var err = document.createElement('p');
    err.className = 'pf-err-msg';
    err.textContent = message;
    err.setAttribute('role', 'alert');
    btn.insertAdjacentElement('afterend', err);
  }
})();
