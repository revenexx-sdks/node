```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsLabelOverrides = new sdk.ClassificationsLabelOverrides(client);

const result = await classificationsLabelOverrides.classificationsLabelOverridesUpdate({
    id: '',
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    }, // optional
    note: '', // optional
    idempotencyKey: '' // optional
});
```
