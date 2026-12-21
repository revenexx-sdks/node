```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const promotions = new sdk.Promotions(client);

const result = await promotions.promotionsGroupsUpdate({
    id: '',
    active: true, // optional
    code: '', // optional
    labels: null, // optional
    metadata: null, // optional
    mode: sdk.PromotionsGroupsCreateMode.Stack, // optional
    name: '', // optional
    parentId: '', // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});
```
