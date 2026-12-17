```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsMappings = new sdk.ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```
