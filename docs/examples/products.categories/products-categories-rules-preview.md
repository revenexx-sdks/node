```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsCategories = new sdk.ProductsCategories(client);

const result = await productsCategories.productsCategoriesRulesPreview({
    categoryId: '',
    conditions: [],
    ruleMatch: sdk.CategoryRuleMatch.All, // optional
    idempotencyKey: '' // optional
});
```
