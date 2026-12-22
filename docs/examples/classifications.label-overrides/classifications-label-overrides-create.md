```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsLabelOverrides = new sdk.ClassificationsLabelOverrides(client);

const result = await classificationsLabelOverrides.classificationsLabelOverridesCreate({
    code: 'EC000062',
    kind: sdk.ClassificationsLabelOverridesCreateKind.Class,
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    },
    system: 'ETIM',
    note: '', // optional
    idempotencyKey: '' // optional
});
```
