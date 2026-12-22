```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsCustomFeatures = new sdk.ClassificationsCustomFeatures(client);

const result = await classificationsCustomFeatures.classificationsCustomFeaturesList({
    id: '', // optional
    system: '', // optional
    classCode: '', // optional
    code: '', // optional
    dataType: sdk.ClassificationsCustomFeaturesListDataType.Select, // optional
    unit: '', // optional
    unitSymbol: '', // optional
    origin: sdk.ClassificationsCustomFeaturesListOrigin.Own, // optional
    sort: 1, // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```
