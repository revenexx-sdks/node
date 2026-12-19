```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpMy = new sdk.HelpMy(client);

const result = await helpMy.helpMyGet({
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    lang: '', // optional
    acting: sdk.Acting._0 // optional
});
```
