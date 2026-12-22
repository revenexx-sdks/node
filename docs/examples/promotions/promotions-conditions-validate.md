```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const promotions = new sdk.Promotions(client);

const result = await promotions.promotionsConditionsValidate({
    compareValue: null, // optional
    compareValueTo: null, // optional
    comparison: '', // optional
    depth: 1, // optional
    kind: sdk.ConditionValidateRequestKind.Group, // optional
    matchMode: sdk.ConditionValidateRequestMatchMode.All, // optional
    rightSubject: '', // optional
    subject: '', // optional
    idempotencyKey: '' // optional
});
```
