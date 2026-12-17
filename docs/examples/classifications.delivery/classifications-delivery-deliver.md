```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsDelivery = new sdk.ClassificationsDelivery(client);

const result = await classificationsDelivery.classificationsDeliveryDeliver({
    productIds: [],
    features: true, // optional
    locale: 'de-DE', // optional
    target: {}, // optional
    idempotencyKey: '' // optional
});
```
