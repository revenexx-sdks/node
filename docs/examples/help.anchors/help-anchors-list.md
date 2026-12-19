```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpAnchors = new sdk.HelpAnchors(client);

const result = await helpAnchors.helpAnchorsList({
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    state: sdk.HelpAnchorsListState.Unknown, // optional
    name: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```
