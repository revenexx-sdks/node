```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const quotesAcceptance = new sdk.QuotesAcceptance(client);

const result = await quotesAcceptance.quotesAcceptanceOrdered({
    id: '',
    orderId: '',
    itemIds: [], // optional
    idempotencyKey: '' // optional
});
```
