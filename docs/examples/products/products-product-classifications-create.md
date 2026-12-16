```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const products = new sdk.Products(client);

const result = await products.productsProductClassificationsCreate({
    classCode: 'EC000062',
    productId: '',
    system: 'ETIM',
    position: 1, // optional
    release: '10.0', // optional
    source: sdk.ProductClassificationsSource.Import, // optional
    idempotencyKey: '' // optional
});
```
