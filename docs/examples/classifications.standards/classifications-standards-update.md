```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsStandards = new sdk.ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsUpdate({
    system: 'ETIM',
    description: '', // optional
    hasFeatures: true, // optional
    name: '', // optional
    idempotencyKey: '' // optional
});
```
