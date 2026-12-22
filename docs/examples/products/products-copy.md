```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const products = new sdk.Products(client);

const result = await products.productsCopy({
    id: '',
    sku: 'ACME-4712-BLK',
    parts: [sdk.ProductCopyRequestParts.Attributes, sdk.ProductCopyRequestParts.Images], // optional
    idempotencyKey: '' // optional
});
```
