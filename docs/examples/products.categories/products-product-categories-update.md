```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsCategories = new sdk.ProductsCategories(client);

const result = await productsCategories.productsProductCategoriesUpdate({
    id: '',
    categoryId: '', // optional
    position: 1, // optional
    productId: '', // optional
    source: sdk.ProductCategoriesSource.Manual, // optional
    idempotencyKey: '' // optional
});
```
