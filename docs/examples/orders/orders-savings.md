```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const orders = new sdk.Orders(client);

const result = await orders.ordersSavings({
    organizationId: '', // optional
    contactId: '', // optional
    from: '2026-01-01', // optional
    to: '2027-01-01', // optional
    reasons: 'promotion' // optional
});
```
