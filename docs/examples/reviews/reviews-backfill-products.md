```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const reviews = new sdk.Reviews(client);

const result = await reviews.reviewsBackfillProducts({
    after: '', // optional
    limit: 1, // optional
    idempotencyKey: '' // optional
});
```
