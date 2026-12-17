```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsStandards = new sdk.ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsCreate({
    code: 'ACME_GROUPS',
    hasFeatures: true,
    name: 'ACME product groups',
    description: '', // optional
    idempotencyKey: '' // optional
});
```
