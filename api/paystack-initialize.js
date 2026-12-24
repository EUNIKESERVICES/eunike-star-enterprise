const json = (res, statusCode, body) => res.status(statusCode).setHeader('Cache-Control', 'no-store').json(body);

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { message: 'Method not allowed.' });
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return json(res, 503, { message: 'Online payments are not configured yet. Please contact EUNIKE STAR ENTERPRISE.' });

  let input;
  try { input = (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {})); } catch { return json(res, 400, { message: 'Invalid payment details.' }); }
  const name = String(input.name || '').trim().slice(0, 100);
  const email = String(input.email || '').trim().slice(0, 150);
  const phone = String(input.phone || '').trim().slice(0, 30);
  const description = String(input.description || '').trim().slice(0, 180);
  const amount = Number(input.amount);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !description || !Number.isFinite(amount) || amount < 1 || amount > 1000000) {
    return json(res, 400, { message: 'Enter a valid name, email, payment description and amount (GHS 1 to GHS 1,000,000).' });
  }

  const callbackUrl = 'https://www.eunike-star-enterprise.app/payment-success.html';
  try {
    const paystackResponse = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        amount: String(Math.round(amount * 100)),
        currency: 'GHS',
        callback_url: callbackUrl,
        metadata: { custom_fields: [
          { display_name: 'Payer name', variable_name: 'payer_name', value: name },
          { display_name: 'Phone number', variable_name: 'phone_number', value: phone || 'Not provided' },
          { display_name: 'Payment description', variable_name: 'payment_description', value: description }
        ] }
      })
    });
    const result = await paystackResponse.json();
    if (!paystackResponse.ok || !result.status || !result.data?.authorization_url) {
      return json(res, 502, { message: result.message || 'Paystack could not initialize this payment.' });
    }
    return json(res, 200, { authorization_url: result.data.authorization_url, reference: result.data.reference });
  } catch {
    return json(res, 502, { message: 'Unable to connect to Paystack. Please try again shortly.' });
  }
}
