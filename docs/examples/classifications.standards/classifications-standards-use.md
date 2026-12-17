```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsStandards = new sdk.ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsUse({
    system: 'ETIM',
    languages: ["de","en"],
    release: '10.0',
    idempotencyKey: '' // optional
});
```
