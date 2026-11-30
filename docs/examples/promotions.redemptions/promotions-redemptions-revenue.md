```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const promotionsRedemptions = new sdk.PromotionsRedemptions(client);

const result = await promotionsRedemptions.promotionsRedemptionsRevenue({
    from: '2026-11-01', // optional
    to: '2026-11-30' // optional
});
```
