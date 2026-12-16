```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsDataModel = new sdk.ProductsDataModel(client);

const result = await productsDataModel.productsFamilyAttributesUpdate({
    id: '',
    attributeId: '', // optional
    familyId: '', // optional
    groupId: '', // optional
    isRequired: true, // optional
    position: 1, // optional
    requiredChannels: [
        "shop",
        "b2b"
    ], // optional
    idempotencyKey: '' // optional
});
```
