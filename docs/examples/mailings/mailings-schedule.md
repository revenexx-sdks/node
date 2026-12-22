```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsSchedule({
    id: '',
    sendAt: '', // optional
    start: true, // optional
    timezoneMode: sdk.MailingScheduleRequestTimezoneMode.Tenant, // optional
    idempotencyKey: '' // optional
});
```
