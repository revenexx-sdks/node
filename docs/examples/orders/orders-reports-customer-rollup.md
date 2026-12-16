```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const orders = new sdk.Orders(client);

const result = await orders.ordersReportsCustomerRollup({
    asOf: '2026-01-01T12:00:00Z', // optional
    contactIds: [], // optional
    cursor: '', // optional
    organizationIds: [], // optional
    statuses: [sdk.OrderStatus.Pending], // optional
    idempotencyKey: '' // optional
});
```
