```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsAppointments = new sdk.VisitsAppointments(client);

const result = await visitsAppointments.visitsPlannerRange({
    from: '2026-01-01', // optional
    to: '2026-01-01', // optional
    owner: '' // optional
});
```
