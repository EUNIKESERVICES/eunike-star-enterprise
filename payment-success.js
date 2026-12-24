(() => {
  const title = document.querySelector('#result-title');
  const message = document.querySelector('#result-message');
  const details = document.querySelector('#result-details');
  const reference = new URLSearchParams(location.search).get('reference');
  if (!reference) {
    title.textContent = 'No payment reference found';
    message.textContent = 'We could not find a Paystack transaction reference. If you completed a payment, please contact our team so we can check it.';
    return;
  }
  (async () => {
    try {
      const response = await fetch(`/api/paystack-verify?reference=${encodeURIComponent(reference)}`);
      const result = await response.json();
      if (!response.ok || !result.verified) throw new Error(result.message || 'Payment has not been confirmed.');
      title.textContent = 'Payment confirmed';
      message.textContent = 'Paystack has confirmed this transaction as successful. Thank you for paying EUNIKE STAR ENTERPRISE.';
      details.textContent = `Reference: ${result.reference} · Amount: GHS ${Number(result.amount).toFixed(2)}`;
    } catch (error) {
      title.textContent = 'Payment not confirmed yet';
      message.textContent = `${error.message} Please contact our team with your transaction reference before making another payment.`;
      details.textContent = `Reference: ${reference}`;
    }
  })();
})();
