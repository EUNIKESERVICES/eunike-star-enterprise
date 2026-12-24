(() => {
  const form = document.querySelector('#payment-form');
  if (!form) return;
  const button = document.querySelector('#pay-button');
  const status = document.querySelector('#payment-status');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    if (!Number.isFinite(amount) || amount < 1 || amount > 1000000) {
      status.textContent = 'Enter an amount between GHS 1.00 and GHS 1,000,000.00.';
      return;
    }
    button.disabled = true;
    button.textContent = 'Preparing secure checkout…';
    status.textContent = 'Connecting securely to Paystack. Please wait.';
    try {
      const response = await fetch('/api/paystack-initialize', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(data.get('name')).trim(), email: String(data.get('email')).trim(),
          phone: String(data.get('phone') || '').trim(), amount,
          description: String(data.get('description')).trim()
        })
      });
      const result = await response.json();
      if (!response.ok || !result.authorization_url) throw new Error(result.message || 'Unable to start payment. Please contact us.');
      window.location.assign(result.authorization_url);
    } catch (error) {
      status.textContent = error.message || 'Payment could not be started. Please try again or contact us.';
      button.disabled = false;
      button.textContent = 'Try Paystack checkout again →';
    }
  });
})();
