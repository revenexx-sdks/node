```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsCustomFeatures = new sdk.ClassificationsCustomFeatures(client);

const result = await classificationsCustomFeatures.classificationsCustomFeaturesUpdate({
    id: '',
    allowedValues: [], // optional
    dataType: sdk.ClassificationsCustomFeaturesUpdateDataType.Select, // optional
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    }, // optional
    sort: 1, // optional
    unit: '', // optional
    idempotencyKey: '' // optional
});
```
