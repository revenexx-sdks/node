```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineVocabularyValues = new sdk.PipelineVocabularyValues(client);

const result = await pipelineVocabularyValues.pipelineVocabularyValuesCreate({
    code: '',
    labels: {},
    vocabulary: sdk.ValueCreateVocabulary.LostReasons,
    position: 1, // optional
    idempotencyKey: '' // optional
});
```
