document.getElementById('year').textContent = new Date().getFullYear();

function joinWaitlist(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById('waitlist-status');
  const input = form.querySelector('input[type="email"]');
  const email = input.value.trim();

  if (!email) {
    status.textContent = 'Please enter your email.';
    status.className = 'micro error';
    return false;
  }

  status.textContent = "You're on the list. We'll be in touch.";
  status.className = 'micro success';
  input.value = '';
  return false;
}
