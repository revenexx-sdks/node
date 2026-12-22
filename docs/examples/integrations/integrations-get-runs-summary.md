```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const integrations = new sdk.Integrations(client);

const result = await integrations.integrationsGetRunsSummary({
    status: [sdk.IntegrationsStatus.Pending], // optional
    workflowId: 1, // optional
    since: '', // optional
    until: '', // optional
    page: 1, // optional
    perPage: 1, // optional
    triggerType: sdk.IntegrationsTriggerType.Manual, // optional
    search: '', // optional
    sort: sdk.IntegrationsSort.CreatedAt, // optional
    direction: sdk.IntegrationsDirection.Asc // optional
});
```
