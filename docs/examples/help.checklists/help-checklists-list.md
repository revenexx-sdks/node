```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsList({
    surface: sdk.HelpSurface.Shop, // optional
    status: sdk.HelpStatus.Draft, // optional
    key: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```
