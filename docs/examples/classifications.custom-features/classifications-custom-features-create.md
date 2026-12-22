```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsCustomFeatures = new sdk.ClassificationsCustomFeatures(client);

const result = await classificationsCustomFeatures.classificationsCustomFeaturesCreate({
    classCode: 'EC000062',
    code: 'X-FINISH',
    system: 'ETIM',
    allowedValues: [], // optional
    dataType: sdk.ClassificationsCustomFeaturesCreateDataType.Select, // optional
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    }, // optional
    sort: 1, // optional
    unit: '', // optional
    idempotencyKey: '' // optional
});
```
