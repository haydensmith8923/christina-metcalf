(function () {
  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Essay filters
  var chips = document.querySelectorAll('.chip');
  var items = document.querySelectorAll('.essay-list li');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      items.forEach(function (li) {
        li.hidden = !(f === 'all' || li.getAttribute('data-type') === f);
      });
    });
  });

  // Inquiry form: compose an email to Christina.
  // To switch to a form service (e.g. Formspree) later, set the form's
  // action/method in index.html and delete this handler.
  var TO = 'christina@christinametcalf.com';
  var form = document.getElementById('inquiry');
  var note = document.getElementById('form-note');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (el) {
        var valid = el.value.trim() !== '' && (el.type !== 'email' || /.+@.+\..+/.test(el.value));
        el.classList.toggle('invalid', !valid);
        el.setAttribute('aria-invalid', String(!valid));
        if (!valid) ok = false;
      });
      if (!ok) {
        note.textContent = 'Please add your name, a valid email and a few words about your story.';
        note.classList.add('error');
        return;
      }
      var d = new FormData(form);
      var subject = 'Inquiry: ' + d.get('type') + ' (' + d.get('name') + ')';
      var body =
        'Name: ' + d.get('name') + '\n' +
        'Email: ' + d.get('email') + '\n' +
        'Interested in: ' + d.get('type') + '\n' +
        (d.get('timeline') ? 'Timeline: ' + d.get('timeline') + '\n' : '') +
        '\n' + d.get('message');
      window.location.href = 'mailto:' + TO +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      note.classList.remove('error');
      note.textContent = 'Your email app should open with the message ready. If it doesn’t, write to ' + TO + '.';
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
