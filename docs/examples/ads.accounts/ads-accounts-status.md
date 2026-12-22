```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsAccounts = new sdk.AdsAccounts(client);

const result = await adsAccounts.adsAccountsStatus({
    id: '',
    status: sdk.AccountStatusStatus.Connected,
    error: '', // optional
    idempotencyKey: '' // optional
});
```
