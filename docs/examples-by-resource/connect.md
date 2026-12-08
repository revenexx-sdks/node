# connect

## connect-create-token

Get a provider token for one of the app's connections

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const connect = new sdk.Connect(client);

const result = await connect.connectCreateToken({
    key: 'm365_calendar',
    scopes: [] // optional
});
```
