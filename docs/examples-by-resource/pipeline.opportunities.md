# pipeline.opportunities

## pipeline-opportunities-list

List opportunities in reach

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

## pipeline-opportunities-create

Create an opportunity

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesCreate({
    title: '',
    clientId: '', // optional
    contactId: '', // optional
    currency: '', // optional
    estimate: 9.99, // optional
    expectedCloseOn: '2026-01-01', // optional
    nextStep: '', // optional
    organizationId: '', // optional
    owner: '', // optional
    ownerName: '', // optional
    pipelineId: '', // optional
    source: '', // optional
    stageId: '', // optional
    idempotencyKey: '' // optional
});
```

## pipeline-opportunities-delete

Move an opportunity to the trash

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## pipeline-opportunities-get

Read one opportunity

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesGet({
    id: ''
});
```

## pipeline-opportunities-update

Change an opportunity

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesUpdate({
    id: '',
    baseVersion: 1, // optional
    contactId: '', // optional
    currency: '', // optional
    estimate: 9.99, // optional
    expectedCloseOn: '2026-01-01', // optional
    nextStep: '', // optional
    organizationId: '', // optional
    pipelineId: '', // optional
    source: '', // optional
    stageId: '', // optional
    title: '', // optional
    idempotencyKey: '' // optional
});
```

## pipeline-opportunities-assign

Give an opportunity to another owner

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesAssign({
    id: '',
    owner: '',
    baseVersion: 1, // optional
    ownerName: '', // optional
    idempotencyKey: '' // optional
});
```

## pipeline-opportunities-history

The stage history of an opportunity

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesHistory({
    id: ''
});
```

## pipeline-opportunities-interests

The products of interest of an opportunity

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesInterests({
    id: ''
});
```

## pipeline-opportunities-interests-save

Save the products of interest as a whole

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesInterestsSave({
    id: '',
    items: [],
    baseVersion: 1, // optional
    idempotencyKey: '' // optional
});
```

## pipeline-opportunities-lose

Lose an opportunity with a reason

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesLose({
    id: '',
    baseVersion: 1, // optional
    lostNote: '', // optional
    lostReason: '', // optional
    stageId: '', // optional
    idempotencyKey: '' // optional
});
```

## pipeline-opportunities-move

Move an opportunity to another open stage

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesMove({
    id: '',
    stageId: '',
    baseVersion: 1, // optional
    idempotencyKey: '' // optional
});
```

## pipeline-opportunities-quotes

The quotes linked to an opportunity

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesQuotes({
    id: ''
});
```

## pipeline-opportunities-quote-link

Link a quote to an opportunity

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesQuoteLink({
    id: '',
    quoteId: '',
    baseVersion: 1, // optional
    idempotencyKey: '' // optional
});
```

## pipeline-opportunities-quote-unlink

Unlink a quote

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesQuoteUnlink({
    id: '',
    quoteId: '',
    idempotencyKey: '' // optional
});
```

## pipeline-opportunities-quote-primary

Make a linked quote primary

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesQuotePrimary({
    id: '',
    quoteId: '',
    baseVersion: 1, // optional
    idempotencyKey: '' // optional
});
```

## pipeline-opportunities-reopen

Reopen a won or lost opportunity

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesReopen({
    id: '',
    baseVersion: 1, // optional
    stageId: '', // optional
    idempotencyKey: '' // optional
});
```

## pipeline-opportunities-restore

Restore an opportunity from the trash

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesRestore({
    id: '',
    idempotencyKey: '' // optional
});
```

## pipeline-opportunities-win

Win an opportunity

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineOpportunities = new sdk.PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesWin({
    id: '',
    baseVersion: 1, // optional
    stageId: '', // optional
    idempotencyKey: '' // optional
});
```
