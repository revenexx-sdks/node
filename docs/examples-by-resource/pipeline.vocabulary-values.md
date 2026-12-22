# pipeline.vocabulary-values

## pipeline-vocabulary-values-list

The values of the lists

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineVocabularyValues = new sdk.PipelineVocabularyValues(client);

const result = await pipelineVocabularyValues.pipelineVocabularyValuesList({
    vocabulary: sdk.PipelineVocabularyValuesListVocabulary.LostReasons // optional
});
```

## pipeline-vocabulary-values-create

Add a value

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

## pipeline-vocabulary-values-delete

Delete an unused value

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineVocabularyValues = new sdk.PipelineVocabularyValues(client);

const result = await pipelineVocabularyValues.pipelineVocabularyValuesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## pipeline-vocabulary-values-update

Rename, reorder or switch off a value

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineVocabularyValues = new sdk.PipelineVocabularyValues(client);

const result = await pipelineVocabularyValues.pipelineVocabularyValuesUpdate({
    id: '',
    active: true, // optional
    labels: {}, // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});
```
