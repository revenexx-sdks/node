```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsUpdate({
    id: '',
    key: '', // optional
    surface: sdk.HelpChecklistChangeSurface.Shop, // optional
    title: {}, // optional
    idempotencyKey: '' // optional
});
```
