const json = (statusCode, body) => ({ statusCode, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(body) });

export async function handler(event) {
  if (event.httpMethod !== 'GET') return json(405, { message: 'Method not allowed.' });
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return json(503, { message: 'Payment verification is not configured.' });
  const reference = String(event.queryStringParameters?.reference || '');
  if (!/^[a-zA-Z0-9._=-]{5,100}$/.test(reference)) return json(400, { message: 'Invalid transaction reference.' });

  try {
    const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Bearer ${secret}` }
    });
    const result = await response.json();
    const tx = result.data;
    const verified = response.ok && result.status && tx?.status === 'success' && tx?.currency === 'GHS' && Number.isFinite(Number(tx?.amount));
    if (!verified) return json(200, { verified: false, message: 'Paystack has not confirmed a successful GHS payment for this reference yet.' });
    return json(200, { verified: true, reference: tx.reference, amount: Number(tx.amount) / 100 });
  } catch {
    return json(502, { verified: false, message: 'Could not verify with Paystack. Please try again or contact our team.' });
  }
}
