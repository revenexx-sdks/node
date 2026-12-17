```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsActivities = new sdk.VisitsActivities(client);

const result = await visitsActivities.visitsActivitiesCreate({
    kind: sdk.VisitsActivitiesListKind.Note,
    organizationId: '',
    text: '',
    clientId: '', // optional
    contactId: '', // optional
    contactName: '', // optional
    followUp: {}, // optional
    occurredAt: '2026-01-01T12:00:00Z', // optional
    owner: '', // optional
    idempotencyKey: '' // optional
});
```
