```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const auth = new sdk.Auth(client);

const result = await auth.authRegisterDevice({
    platform: sdk.AuthRegisterDevicePlatform.Ios,
    token: 'f1d2c3b4a5',
    deviceId: '8F3A-11', // optional
    locale: 'de-DE' // optional
});
```
