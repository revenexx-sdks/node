```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const products = new sdk.Products(client);

const result = await products.productsProductClassificationsUpdate({
    id: '',
    classCode: 'EC000062', // optional
    position: 1, // optional
    productId: '', // optional
    release: '10.0', // optional
    source: sdk.ProductClassificationsSource.Import, // optional
    system: 'ETIM', // optional
    idempotencyKey: '' // optional
});
```
