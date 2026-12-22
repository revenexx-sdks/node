```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const prices = new sdk.Prices(client);

const result = await prices.pricesListsCopy({
    id: '',
    code: 'dealer-de-2027',
    parts: [sdk.PriceListCopyRequestParts.Prices], // optional
    idempotencyKey: '' // optional
});
```
