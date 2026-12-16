```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsPortal = new sdk.SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsMyProfileUpdate({
    showsEmail: false, // optional
    showsPhone: false, // optional
    idempotencyKey: '' // optional
});
```
