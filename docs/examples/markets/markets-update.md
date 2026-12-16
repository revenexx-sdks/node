```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const markets = new sdk.Markets(client);

const result = await markets.marketsUpdate({
    id: '',
    code: 'northwind', // optional
    currency: 'EUR', // optional
    isDefault: false, // optional
    labels: {
        "de-DE": "Nordwind",
        "en-GB": "Northwind"
    }, // optional
    name: 'Northwind', // optional
    position: 0, // optional
    shipFromCountry: 'DE', // optional
    shipFromCountryReview: false, // optional
    status: sdk.MarketStatus.Active, // optional
    seller: 'northwind-gmbh', // optional
    idempotencyKey: '' // optional
});
```
