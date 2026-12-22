```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customersValueLists = new sdk.CustomersValueLists(client);

const result = await customersValueLists.customersAddressTypesCreate({
    code: '',
    title: 'Shipping address',
    active: true, // optional
    description: 'Where the goods go.', // optional
    descriptions: {
        "de": "Wohin die Ware geliefert wird.",
        "en": "Where the goods go."
    }, // optional
    isDefault: true, // optional
    labels: {
        "de": "Lieferadresse",
        "en": "Shipping address"
    }, // optional
    position: 1, // optional
    tone: sdk.AddressTypeRowCreateRequestTone.Neutral, // optional
    idempotencyKey: '' // optional
});
```
