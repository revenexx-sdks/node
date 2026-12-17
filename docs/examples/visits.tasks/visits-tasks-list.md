```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTasks = new sdk.VisitsTasks(client);

const result = await visitsTasks.visitsTasksList({
    limit: 1, // optional
    offset: 1, // optional
    order: sdk.VisitsTasksListOrder.DueAtAsc, // optional
    assignee: '', // optional
    state: sdk.VisitsTasksListState.Open, // optional
    organizationId: '', // optional
    contactId: '', // optional
    linkKind: '', // optional
    linkId: '', // optional
    source: sdk.VisitsTasksListSource.Manual, // optional
    reassign: true, // optional
    contactEventId: '', // optional
    dueBefore: '2026-01-01T12:00:00Z' // optional
});
```
