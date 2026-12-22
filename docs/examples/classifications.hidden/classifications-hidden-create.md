```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsHidden = new sdk.ClassificationsHidden(client);

const result = await classificationsHidden.classificationsHiddenCreate({
    code: 'EV000081',
    kind: sdk.ClassificationsHiddenCreateKind.Class,
    system: 'ETIM',
    classCode: '', // optional
    featureCode: '', // optional
    note: '', // optional
    idempotencyKey: '' // optional
});
```
