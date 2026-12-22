```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsNearNextTier({
    id: '',
    period: '2026', // optional
    gap: 5000, // optional
    limit: 50, // optional
    offset: 0, // optional
    order: sdk.LoyaltyProgramsNearNextTierOrder.GapAsc // optional
});
```
