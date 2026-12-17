```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsMaterials = new sdk.DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialCategoriesList({
    id: '', // optional
    code: 'price_lists', // optional
    title: 'Price lists', // optional
    description: 'Current net and gross price lists.', // optional
    isDefault: true, // optional
    active: true, // optional
    tone: sdk.Tone.Neutral, // optional
    position: 0, // optional
    isSystem: true, // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc' // optional
});
```
