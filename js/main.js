(function () {
  const FORM_ENDPOINT = 'https://formspree.io/f/xzeggjqa';
  const SUCCESS_PAGE = 'confirmation.html';

  const form = document.getElementById('waitlist-form');
  const errorBox = document.getElementById('form-error');
  const submitBtn = document.getElementById('submit-btn');
  const submitLabel = document.getElementById('submit-label');

  /* ---------- Admission status cards ---------- */
  const options = document.querySelectorAll('.status-option');
  const ON = {
    card: ['border-2', 'border-electric-blue', 'bg-sky-tint/70'],
    cardOff: ['border', 'border-light-outline-variant', 'bg-light-surface-container-lowest'],
    icon: ['text-electric-blue'],
    iconOff: ['text-light-on-surface-variant'],
    check: ['bg-electric-blue', 'text-light-on-primary'],
    checkOff: ['border-2', 'border-light-outline-variant', 'bg-light-surface-container-lowest']
  };

  function updateStatusCards() {
    options.forEach((opt) => {
      const selected = opt.querySelector('input').checked;
      const icon = opt.querySelector('.status-icon');
      const check = opt.querySelector('.status-check');
      const tick = check.querySelector('.material-symbols-outlined');

      opt.classList.remove(...ON.card, ...ON.cardOff);
      icon.classList.remove(...ON.icon, ...ON.iconOff);
      check.classList.remove(...ON.check, ...ON.checkOff);

      opt.classList.add(...(selected ? ON.card : ON.cardOff));
      icon.classList.add(...(selected ? ON.icon : ON.iconOff));
      check.classList.add(...(selected ? ON.check : ON.checkOff));
      tick.classList.toggle('hidden', !selected);
    });
  }
  options.forEach((opt) => opt.querySelector('input').addEventListener('change', updateStatusCards));
  updateStatusCards();

  /* ---------- Form submit (Formspree) ---------- */
  function showError(msg) {
    errorBox.textContent = msg;
    errorBox.classList.remove('hidden');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorBox.classList.add('hidden');

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const payload = {
      name: data.get('full_name').trim(),
      email: data.get('email').trim(),
      status: data.get('admission_status')
    };

    submitBtn.disabled = true;
    submitLabel.textContent = 'Joining...';

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data
      });

      if (res.ok) {
        try { sessionStorage.setItem('fustechhub_waitlist', JSON.stringify(payload)); } catch (_) {}
        window.location.href = SUCCESS_PAGE;
        return;
      }
      const json = await res.json().catch(() => ({}));
      showError((json.errors && json.errors.map((x) => x.message).join(', ')) || 'Something went wrong. Please try again.');
    } catch (err) {
      showError('Network error. Check your connection and try again.');
    }

    submitBtn.disabled = false;
    submitLabel.textContent = 'Join the Waitlist';
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    const chevron = item.querySelector('.faq-chevron');

    trigger.addEventListener('click', () => {
      const open = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!open));
      panel.classList.toggle('hidden', open);
      chevron.classList.toggle('rotate-180', !open);
    });
  });
})();
