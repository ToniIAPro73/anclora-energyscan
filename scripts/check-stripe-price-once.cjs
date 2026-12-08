// One-off, read-only: prints the amount Stripe has configured. Never fails the build, prints no ids or keys.
(async () => {
  if (process.env.VERCEL_ENV !== 'production') return;
  const Stripe = require('stripe');
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  for (const name of ['STRIPE_PRICE_BUDGET_REVIEW', 'STRIPE_PRICE_PREMIUM']) {
    try {
      if (!process.env[name]) { console.log(`[price] ${name} unset`); continue; }
      const price = await stripe.prices.retrieve(process.env[name]);
      console.log(`[price] ${name} amount=${price.unit_amount} currency=${price.currency} active=${price.active} live=${price.livemode}`);
    } catch (error) {
      console.log(`[price] ${name} unreadable (${error.type || 'error'})`);
    }
  }
})();
