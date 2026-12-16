```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const orders = new sdk.Orders(client);

const result = await orders.ordersPaymentStatusUpdate({
    id: '',
    status: sdk.OrderPaymentStatus.Open,
    paymentId: 'pay_000000000001', // optional
    transactionReference: 'pay_000000000001', // optional
    idempotencyKey: '' // optional
});
```
