```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const paymentsProviders = new sdk.PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersCreate({
    provider: 'stripe',
    checkoutMode: sdk.PaymentCheckoutMode.Embedded, // optional
    credentials: {}, // optional
    enabled: true, // optional
    name: 'Stripe', // optional
    options: {
        "capture_method": "automatic",
        "logo_url": "https:\/\/apps.example.com\/payments\/logos\/stripe",
        "three_ds": false
    }, // optional
    publicKey: '', // optional
    testMode: true, // optional
    webhookSecret: '', // optional
    idempotencyKey: '' // optional
});
```
