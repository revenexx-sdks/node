# pipeline.stages

## pipeline-stages-create

Add an open stage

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

## pipeline-stages-order

Reorder the open stages

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineStages = new sdk.PipelineStages(client);

const result = await pipelineStages.pipelineStagesOrder({
    id: '',
    stageIds: [],
    idempotencyKey: '' // optional
});
```

## pipeline-stages-delete

Delete an unused open stage

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineStages = new sdk.PipelineStages(client);

const result = await pipelineStages.pipelineStagesDelete({
    id: '',
    stageId: '',
    idempotencyKey: '' // optional
});
```

## pipeline-stages-update

Change a stage

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineStages = new sdk.PipelineStages(client);

const result = await pipelineStages.pipelineStagesUpdate({
    id: '',
    stageId: '',
    active: true, // optional
    labels: {}, // optional
    name: '', // optional
    probability: 1, // optional
    reachedBy: sdk.StageUpdateReachedBy.QuoteSent, // optional
    staleAfterDays: 1, // optional
    idempotencyKey: '' // optional
});
```
