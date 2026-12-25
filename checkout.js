// Opens the Paddle overlay checkout for ?owner_id=<GitHub owner ID>&plan=<key of ITEMS>.
(function () {
  var ITEMS = {
    starter: 'Starter plan, monthly',
    growth: 'Growth plan, monthly',
    scale: 'Scale plan, monthly',
    topup_40: 'Top-up: 40 PRs',
    topup_100: 'Top-up: 100 PRs',
    topup_250: 'Top-up: 250 PRs',
    topup_500: 'Top-up: 500 PRs',
  };

  var environment = document.body.dataset.environment;
  var config = window.MCPH_CHECKOUT[environment];
  var params = new URLSearchParams(window.location.search);
  var ownerId = params.get('owner_id') || '';
  var plan = params.get('plan') || '';
  var button = document.getElementById('open');
  var completed = false;

  // Only textContent: nothing from the URL is ever parsed as HTML.
  function show(id, text) {
    document.getElementById(id).textContent = text;
  }

  // A payment link made by Paddle (?_ptxn=...): Paddle.js opens that transaction by itself.
  var transaction = params.has('_ptxn');
  var known = Object.prototype.hasOwnProperty.call(ITEMS, plan);
  if (!transaction && (!/^[0-9]{1,18}$/.test(ownerId) || !known)) {
    return show('status', 'This checkout link is not valid. Use the link in your pull request comment.');
  }
  if (!transaction) show('item', ITEMS[plan] + ' for GitHub account ID ' + ownerId);
  if (!config.token || (!transaction && !config.prices[plan])) {
    return show('status', 'Purchases are not open yet. Write to mcphcloud@gmail.com.');
  }
  if (!window.Paddle) {
    return show('status', 'The checkout could not load. Check your content blocker and reload the page.');
  }

  function open() {
    window.Paddle.Checkout.open({
      items: [{ priceId: config.prices[plan], quantity: 1 }],
      // The API credits this GitHub account. Paddle copies it to the subscription and its renewals.
      customData: { github_owner_id: ownerId },
      settings: { displayMode: 'overlay', theme: 'dark' },
    });
  }

  if (environment === 'sandbox') window.Paddle.Environment.set('sandbox');
  window.Paddle.Initialize({
    token: config.token,
    eventCallback: function (event) {
      if (event.name === 'checkout.completed') {
        completed = true;
        button.hidden = true;
        show('status', 'Thank you. Re-run the check on your pull request to use your new quota.');
      } else if (event.name === 'checkout.closed' && !completed) {
        show('status', 'Checkout closed. Nothing was charged.');
        button.hidden = transaction;
      }
    },
  });

  show('status', 'Payments are handled by Paddle, our merchant of record.');
  if (!transaction) {
    button.addEventListener('click', open);
    open();
  }
})();
