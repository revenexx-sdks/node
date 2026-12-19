```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpArticles = new sdk.HelpArticles(client);

const result = await helpArticles.helpArticlesList({
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    status: sdk.HelpArticlesListStatus.Draft, // optional
    audience: sdk.HelpArticlesListAudience.Everyone, // optional
    key: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```
