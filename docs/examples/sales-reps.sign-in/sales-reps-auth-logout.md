```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthLogout({
    sessionId: 'ses_5f2a91c3d7',
    userId: 'usr_7c19f4a2e0',
    idempotencyKey: '' // optional
});
```
