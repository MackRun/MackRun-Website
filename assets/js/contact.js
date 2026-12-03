// Contact page: preselect "I'm a" from ?role=, route cards, Formspree submit
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  // Query-string values used across the site, mapped to the 7 role options
  var ROLE_ALIASES = {
    clinic: 'clinic', clinics: 'clinic', pt: 'clinic', therapist: 'clinic', physio: 'clinic',
    patient: 'patient', patients: 'patient',
    athlete: 'athlete', athletes: 'athlete', runner: 'athlete', runners: 'athlete',
    team: 'team', teams: 'team', league: 'team',
    research: 'research', researcher: 'research',
    investor: 'investor', investors: 'investor',
    other: 'other'
  };

  function selectRole(key) {
    var value = ROLE_ALIASES[String(key || '').toLowerCase()];
    if (!value) return false;
    var radio = form.querySelector('input[name="role"][value="' + value + '"]');
    if (radio) radio.checked = true;
    return !!radio;
  }

  selectRole(new URLSearchParams(window.location.search).get('role'));

  // Route cards pick the matching role without reloading the page
  document.querySelectorAll('.contact-route[data-role]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (!selectRole(link.dataset.role)) return;
      e.preventDefault();
      if (window.history && history.replaceState) {
        history.replaceState(null, '', '?role=' + link.dataset.role);
      }
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.getElementById('f-name').focus({ preventScroll: true });
    });
  });

  // Submit via Formspree (native validation runs first)
  var status = document.getElementById('form-status');
  var submitBtn = form.querySelector('button[type="submit"]');

  function show(message, state) {
    status.textContent = message;
    status.dataset.state = state;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
      show('This form isn’t connected yet. Email hello@mackrun.tech instead.', 'error');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    show('', '');

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    }).then(function (res) {
      if (!res.ok) throw new Error('send failed');
      form.reset();
      show('Message sent. We’ll be in touch soon.', 'ok');
    }).catch(function () {
      show('Your message didn’t send. Check your connection and try again, or email hello@mackrun.tech.', 'error');
    }).finally(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send message';
    });
  });
})();
