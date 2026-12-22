```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesList({
    limit: 1, // optional
    offset: 1, // optional
    order: sdk.PipelineOpportunitiesListOrder.ExpectedCloseOnAsc, // optional
    pipelineId: '', // optional
    stageId: '', // optional
    status: sdk.PipelineOpportunitiesListStatus.Open, // optional
    owner: '', // optional
    organizationId: '', // optional
    contactId: '', // optional
    queue: sdk.PipelineOpportunitiesListQueue.Open, // optional
    closeFrom: '2026-01-01', // optional
    closeTo: '2026-01-01' // optional
});
```
