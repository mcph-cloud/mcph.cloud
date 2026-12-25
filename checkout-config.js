// Public values only: client-side tokens (test_... / live_...) and price IDs (pri_...).
// Never put an API key or a webhook secret here. Every file in this repository is published.
// The price IDs must be the same as PADDLE_PRICE_* on the API of that environment.
window.MCPH_CHECKOUT = {
  // /checkout-sandbox, used by the preprod API.
  sandbox: {
    token: '',
    prices: { starter: '', growth: '', scale: '', topup_40: '', topup_100: '', topup_250: '', topup_500: '' },
  },
  // /checkout, used by production.
  live: {
    token: '',
    prices: { starter: '', growth: '', scale: '', topup_40: '', topup_100: '', topup_250: '', topup_500: '' },
  },
};
