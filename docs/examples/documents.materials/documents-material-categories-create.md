```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsMaterials = new sdk.DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialCategoriesCreate({
    code: 'price_lists',
    title: 'Price lists',
    active: true, // optional
    description: 'Current net and gross price lists.', // optional
    descriptions: {
        "de": "Aktuelle Preislisten.",
        "en": "Current price lists."
    }, // optional
    isDefault: true, // optional
    labels: {
        "de": "Preislisten",
        "en": "Price lists"
    }, // optional
    position: 0, // optional
    tone: sdk.MaterialCategoryTone.Info, // optional
    idempotencyKey: '' // optional
});
```
