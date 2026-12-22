```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsMappings = new sdk.ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsCreate({
    fromCode: 'EC000062',
    fromSystem: 'ETIM',
    toCode: '39111800',
    toSystem: 'UNSPSC',
    kind: sdk.ClassificationsMappingsCreateKind.Class, // optional
    note: '', // optional
    relation: sdk.ClassificationsMappingsCreateRelation.Exact, // optional
    idempotencyKey: '' // optional
});
```
