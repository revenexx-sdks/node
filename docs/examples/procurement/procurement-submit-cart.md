```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const procurement = new sdk.Procurement(client);

const result = await procurement.procurementSubmitCart({
    cartId: '', // optional
    costCenterId: '', // optional
    customerOrderNumber: '', // optional
    idempotencyKey: '', // optional
    calculationId: '', // optional
    metadata: {}, // optional
    placedByRep: '', // optional
    userData: {} // optional
});
```
