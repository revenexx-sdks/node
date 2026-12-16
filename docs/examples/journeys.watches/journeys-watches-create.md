```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const journeysWatches = new sdk.JourneysWatches(client);

const result = await journeysWatches.journeysWatchesCreate({
    contactId: '', // optional
    email: '', // optional
    market: '', // optional
    productId: '', // optional
    sku: '', // optional
    source: '', // optional
    idempotencyKey: '' // optional
});
```
