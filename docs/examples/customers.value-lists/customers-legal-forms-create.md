```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customersValueLists = new sdk.CustomersValueLists(client);

const result = await customersValueLists.customersLegalFormsCreate({
    code: '',
    title: 'GmbH',
    active: true, // optional
    description: 'Gesellschaft mit beschränkter Haftung.', // optional
    descriptions: {
        "de": "Gesellschaft mit beschr\u00e4nkter Haftung.",
        "en": "Private limited company."
    }, // optional
    isDefault: true, // optional
    labels: {
        "de": "GmbH",
        "en": "GmbH"
    }, // optional
    position: 1, // optional
    tone: sdk.LegalFormCreateRequestTone.Neutral, // optional
    idempotencyKey: '' // optional
});
```
