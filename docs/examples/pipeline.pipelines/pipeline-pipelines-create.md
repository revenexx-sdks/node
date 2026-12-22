```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelinePipelines = new sdk.PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesCreate({
    name: '',
    code: '', // optional
    defaultCurrency: '', // optional
    description: '', // optional
    isDefault: true, // optional
    labels: {}, // optional
    position: 1, // optional
    stages: [], // optional
    staleAfterDays: 1, // optional
    valueBasis: sdk.PipelineCreateValueBasis.GoodsNet, // optional
    wonRule: sdk.PipelineCreateWonRule.QuoteAccepted, // optional
    idempotencyKey: '' // optional
});
```
