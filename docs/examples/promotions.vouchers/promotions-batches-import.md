```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const promotionsVouchers = new sdk.PromotionsVouchers(client);

const result = await promotionsVouchers.promotionsBatchesImport({
    id: '',
    codes: [],
    usageLimit: 1, // optional
    idempotencyKey: '' // optional
});
```
