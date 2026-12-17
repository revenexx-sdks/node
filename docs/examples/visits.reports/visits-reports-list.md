```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsReports = new sdk.VisitsReports(client);

const result = await visitsReports.visitsReportsList({
    limit: 1, // optional
    offset: 1, // optional
    order: sdk.VisitsReportsListOrder.CreatedAtAsc, // optional
    visitId: '', // optional
    state: sdk.VisitsReportsListState.Draft, // optional
    owner: '', // optional
    organizationId: '', // optional
    templateCode: '', // optional
    overdue: true // optional
});
```
