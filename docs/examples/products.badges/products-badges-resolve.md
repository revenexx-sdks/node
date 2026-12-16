```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgesResolve({
    locale: 'de', // optional
    productIds: [], // optional
    skus: [], // optional
    idempotencyKey: '' // optional
});
```
