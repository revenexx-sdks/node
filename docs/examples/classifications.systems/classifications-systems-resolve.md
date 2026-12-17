```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsSystems = new sdk.ClassificationsSystems(client);

const result = await classificationsSystems.classificationsSystemsResolve({
    system: 'ETIM',
    classes: [], // optional
    features: [], // optional
    languages: [], // optional
    release: '', // optional
    units: [], // optional
    values: [], // optional
    idempotencyKey: '' // optional
});
```
