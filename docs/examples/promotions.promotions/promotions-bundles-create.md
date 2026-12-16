```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const promotionsPromotions = new sdk.PromotionsPromotions(client);

const result = await promotionsPromotions.promotionsBundlesCreate({
    name: '',
    promotionId: '',
    allocation: sdk.Allocation.BestForBuyer, // optional
    maxPerCart: 1, // optional
    selectors: null, // optional
    unitsRequired: 1, // optional
    idempotencyKey: '' // optional
});
```
