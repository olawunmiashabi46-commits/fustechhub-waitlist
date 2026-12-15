(function () {
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem('fustechhub_waitlist')); } catch (_) {}

  // Opened directly without signing up: send back to the form
  if (!saved || !saved.email) {
    window.location.replace('index.html');
    return;
  }

  document.getElementById('confirmed-email').textContent = saved.email;
  document.getElementById('confirmed-status').textContent = saved.status || 'Admitted';
})();
