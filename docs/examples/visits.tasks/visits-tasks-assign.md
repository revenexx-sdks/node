```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTasks = new sdk.VisitsTasks(client);

const result = await visitsTasks.visitsTasksAssign({
    id: '',
    assignee: '',
    idempotencyKey: '' // optional
});
```
