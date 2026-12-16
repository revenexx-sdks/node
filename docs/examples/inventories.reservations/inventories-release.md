```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const inventoriesReservations = new sdk.InventoriesReservations(client);

const result = await inventoriesReservations.inventoriesRelease({
    orderRef: 'SO-2026-000123',
    idempotencyKey: '' // optional
});
```
