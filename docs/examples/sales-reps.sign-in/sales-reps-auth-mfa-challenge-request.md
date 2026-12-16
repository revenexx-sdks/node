```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthMfaChallengeRequest({
    sessionSecret: '',
    factor: sdk.RepMfaFactor.Email, // optional
    idempotencyKey: '' // optional
});
```
