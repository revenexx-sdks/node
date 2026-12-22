# pipeline.pipelines

## pipeline-pipelines-seed

Seed the default pipeline and the loss reasons

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelinePipelines = new sdk.PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesSeed({
    idempotencyKey: '' // optional
});
```

## pipeline-pipelines-list

List pipelines with their stages

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelinePipelines = new sdk.PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesList({
    active: true // optional
});
```

## pipeline-pipelines-create

Create a pipeline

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

## pipeline-pipelines-delete

Delete an unused pipeline

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelinePipelines = new sdk.PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## pipeline-pipelines-get

Read one pipeline

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelinePipelines = new sdk.PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesGet({
    id: ''
});
```

## pipeline-pipelines-update

Change a pipeline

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

## pipeline-pipelines-board

The board of one pipeline

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelinePipelines = new sdk.PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesBoard({
    id: '',
    closed: true, // optional
    owner: '', // optional
    closeFrom: '2026-01-01', // optional
    closeTo: '2026-01-01', // optional
    stageId: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    flat: true // optional
});
```
