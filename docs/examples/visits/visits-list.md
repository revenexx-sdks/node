```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visits = new sdk.Visits(client);

const result = await visits.visitsList({
    limit: 1, // optional
    offset: 1, // optional
    order: sdk.VisitsListOrder.VisitDateAsc, // optional
    owner: '', // optional
    organizationId: '', // optional
    state: sdk.VisitsListState.Open, // optional
    purpose: '', // optional
    outcome: '', // optional
    appointmentId: '', // optional
    reportState: sdk.VisitsListReportState.None, // optional
    visitDate: '2026-01-01' // optional
});
```
