```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursUpdate({
    id: '',
    audience: sdk.HelpArticlesListAudience.Everyone, // optional
    durationSeconds: 1, // optional
    key: '', // optional
    pages: [], // optional
    position: 1, // optional
    startPath: '', // optional
    summary: {}, // optional
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    title: {}, // optional
    idempotencyKey: '' // optional
});
```
