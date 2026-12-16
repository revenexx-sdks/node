```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsCoverage = new sdk.SalesRepsCoverage(client);

const result = await salesRepsCoverage.salesRepsAssignmentsUpdate({
    id: '',
    role: 'field_sales', // optional
    idempotencyKey: '' // optional
});
```
