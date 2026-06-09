import 'dotenv/config';
import express from 'express';
import Stripe from 'stripe';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const { STRIPE_SECRET_KEY, PRICE_AMOUNT, CURRENCY, PRODUCT_NAME, PORT = 3000 } =
  process.env;

if (!STRIPE_SECRET_KEY) {
  console.error('Missing STRIPE_SECRET_KEY. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

const stripe = new Stripe(STRIPE_SECRET_KEY);

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Create a Stripe Checkout Session and return its URL.
// The frontend calls this when the quiz is finished, then redirects the browser.
app.post('/create-checkout-session', async (req, res) => {
  try {
    const { score } = req.body ?? {};
    const baseUrl = `${req.protocol}://${req.get('host')}`;

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: CURRENCY || 'usd',
            product_data: {
              name: PRODUCT_NAME || 'Quiz result — full report',
            },
            unit_amount: Number(PRICE_AMOUNT) || 1000, // amount in the smallest currency unit (e.g. cents)
          },
          quantity: 1,
        },
      ],
      // Pass quiz data along so it is visible in the Stripe dashboard / webhooks.
      metadata: { score: String(score ?? '') },
      success_url: `${baseUrl}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/index.html?canceled=1`,
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error('Failed to create checkout session:', err);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});

app.listen(PORT, () => {
  console.log(`Quiz running at http://localhost:${PORT}`);
});
