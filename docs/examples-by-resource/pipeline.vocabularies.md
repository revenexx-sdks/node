# pipeline.vocabularies

## pipeline-vocabularies-list

The value lists

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineVocabularies = new sdk.PipelineVocabularies(client);

const result = await pipelineVocabularies.pipelineVocabulariesList();
```

## pipeline-vocabularies-get

One value list

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineVocabularies = new sdk.PipelineVocabularies(client);

const result = await pipelineVocabularies.pipelineVocabulariesGet({
    name: sdk.PipelineVocabulariesGetName.LostReasons
});
```
