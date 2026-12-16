```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsTeamsCreate({
    code: 'NORD',
    name: 'Sales North',
    description: 'Field and inside sales for the northern postcodes.', // optional
    idempotencyKey: '' // optional
});
```
