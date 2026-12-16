```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsTeamsUpdate({
    id: '',
    code: 'NORD', // optional
    description: 'Field and inside sales for the northern postcodes.', // optional
    name: 'Sales North', // optional
    idempotencyKey: '' // optional
});
```
