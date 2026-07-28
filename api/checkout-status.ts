import Stripe from 'stripe';

function json(body: unknown, status = 200) {
  return Response.json(body, { status });
}

export default async function handler(request: Request) {
  if (request.method !== 'GET') {
    return json({ error: 'Method not allowed.' }, 405);
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return json({ error: 'Stripe is not configured.' }, 500);
  }

  const sessionId = new URL(request.url).searchParams.get('session_id');
  if (!sessionId || !sessionId.startsWith('cs_')) {
    return json({ error: 'Invalid checkout session.' }, 400);
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    return json({
      paid: session.payment_status === 'paid',
      customerName: session.metadata?.pickup_name ?? null,
      customerEmail: session.customer_details?.email ?? session.customer_email ?? null,
    });
  } catch (error) {
    console.error('[checkout] Unable to verify Stripe session', error instanceof Error ? error.message : error);
    return json({ error: 'Unable to verify this order.' }, 400);
  }
}
