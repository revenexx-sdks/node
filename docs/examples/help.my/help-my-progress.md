```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpMy = new sdk.HelpMy(client);

const result = await helpMy.helpMyProgress({
    kind: sdk.HelpProgressKind.Welcome,
    ref: '',
    state: sdk.HelpProgressState.Started,
    acting: true, // optional
    counts: true, // optional
    step: 1, // optional
    surface: sdk.HelpProgressSurface.Shop, // optional
    idempotencyKey: '' // optional
});
```
