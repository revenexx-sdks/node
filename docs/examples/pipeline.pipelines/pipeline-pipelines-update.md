```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelinePipelines = new sdk.PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesUpdate({
    id: '',
    active: true, // optional
    defaultCurrency: '', // optional
    description: '', // optional
    isDefault: true, // optional
    labels: {}, // optional
    name: '', // optional
    position: 1, // optional
    staleAfterDays: 1, // optional
    valueBasis: sdk.PipelineUpdateValueBasis.GoodsNet, // optional
    wonRule: sdk.PipelineUpdateWonRule.QuoteAccepted, // optional
    idempotencyKey: '' // optional
});
```
