```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpArticles = new sdk.HelpArticles(client);

const result = await helpArticles.helpArticlesUpdate({
    id: '',
    audience: sdk.HelpArticlesListAudience.Everyone, // optional
    body: {}, // optional
    key: '', // optional
    keywords: [], // optional
    pages: [], // optional
    position: 1, // optional
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    title: {}, // optional
    tourKey: '', // optional
    idempotencyKey: '' // optional
});
```
