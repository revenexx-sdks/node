```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpMy = new sdk.HelpMy(client);

const result = await helpMy.helpMyProgress({
    kind: sdk.HelpMyProgressKind.Welcome,
    ref: '',
    state: sdk.HelpMyProgressState.Started,
    acting: true, // optional
    counts: true, // optional
    step: 1, // optional
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    idempotencyKey: '' // optional
});
```
