```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const consentManagerRegistry = new sdk.ConsentManagerRegistry(client);

const result = await consentManagerRegistry.consentManagerCatalogAdopt({
    key: 'etracker',
    purposes: ["statistics"], // optional
    refresh: true, // optional
    idempotencyKey: '' // optional
});
```
