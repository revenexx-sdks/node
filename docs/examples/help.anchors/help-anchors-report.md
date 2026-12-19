```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpAnchors = new sdk.HelpAnchors(client);

const result = await helpAnchors.helpAnchorsReport({
    found: [], // optional
    missing: [], // optional
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    idempotencyKey: '' // optional
});
```
