```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailingsMailings = new sdk.MailingsMailings(client);

const result = await mailingsMailings.mailingsMailingsSchedule({
    id: '',
    sendAt: '', // optional
    start: true, // optional
    timezoneMode: sdk.TimezoneMode.Tenant, // optional
    idempotencyKey: '' // optional
});
```
