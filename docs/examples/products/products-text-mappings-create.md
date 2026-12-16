```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const products = new sdk.Products(client);

const result = await products.productsTextMappingsCreate({
    feature: 'EF000007',
    system: 'ETIM',
    text: 'Anthrazit',
    valueCode: 'EV000154',
    locale: 'de', // optional
    idempotencyKey: '' // optional
});
```
