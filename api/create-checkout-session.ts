import Stripe from 'stripe';
import { PAYMENT_PRODUCTS_BY_ID } from '../lib/products.js';

type CheckoutRequest = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  productIds?: unknown;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body: unknown, status = 200) {
  return Response.json(body, { status });
}

export default async function handler(request: Request) {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed.' }, 405);
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return json({ error: 'Stripe is not configured.' }, 500);
  }

  let body: CheckoutRequest;

  try {
    body = (await request.json()) as CheckoutRequest;
  } catch {
    return json({ error: 'Invalid request body.' }, 400);
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const productIds = Array.isArray(body.productIds) ? body.productIds : [];

  if (name.length < 2 || name.length > 100) {
    return json({ error: 'Enter a valid pickup name.' }, 400);
  }

  if (!emailPattern.test(email) || email.length > 254) {
    return json({ error: 'Enter a valid email address.' }, 400);
  }

  if (phone.length < 7 || phone.length > 30) {
    return json({ error: 'Enter a valid phone number.' }, 400);
  }

  if (productIds.length === 0 || productIds.length > 100 || productIds.some((id) => typeof id !== 'string')) {
    return json({ error: 'Your cart is empty or invalid.' }, 400);
  }

  const quantities = new Map<string, number>();
  for (const productId of productIds as string[]) {
    if (!PAYMENT_PRODUCTS_BY_ID.has(productId)) {
      return json({ error: 'Your cart contains an unavailable product.' }, 400);
    }
    quantities.set(productId, (quantities.get(productId) ?? 0) + 1);
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  for (const [productId, quantity] of quantities) {
    const product = PAYMENT_PRODUCTS_BY_ID.get(productId);
    if (!product) continue;

    lineItems.push({
      quantity,
      price_data: {
        currency: 'usd',
        unit_amount: product.priceInCents,
        product_data: {
          name: product.name,
          description: product.description,
        },
      },
    });
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const origin = new URL(request.url).origin;
    const cancelUrl = new URL('/', origin);
    cancelUrl.searchParams.set('checkout', 'cancelled');
    cancelUrl.searchParams.set('cart', (productIds as string[]).join(','));
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: lineItems,
      customer_email: email,
      phone_number_collection: { enabled: true },
      metadata: {
        pickup_name: name,
        pickup_phone: phone,
      },
      payment_intent_data: {
        metadata: {
          pickup_name: name,
          pickup_phone: phone,
        },
      },
      success_url: `${origin}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl.toString(),
    });

    if (!session.url) {
      return json({ error: 'Stripe did not return a checkout URL.' }, 502);
    }

    return json({ url: session.url });
  } catch (error) {
    console.error('[checkout] Unable to create Stripe session', error instanceof Error ? error.message : error);
    return json({ error: 'Unable to start secure payment. Please try again.' }, 500);
  }
}
