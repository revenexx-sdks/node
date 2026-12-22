```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineStages = new sdk.PipelineStages(client);

const result = await pipelineStages.pipelineStagesCreate({
    id: '',
    name: '',
    probability: 1,
    labels: {}, // optional
    position: 1, // optional
    reachedBy: sdk.StageCreateReachedBy.QuoteSent, // optional
    staleAfterDays: 1, // optional
    idempotencyKey: '' // optional
});
```
