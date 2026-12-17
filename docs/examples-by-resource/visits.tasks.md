# visits.tasks

## visits-tasks-list

List tasks in reach

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTasks = new sdk.VisitsTasks(client);

const result = await visitsTasks.visitsTasksList({
    limit: 1, // optional
    offset: 1, // optional
    order: sdk.VisitsTasksListOrder.DueAtAsc, // optional
    assignee: '', // optional
    state: sdk.VisitsTasksListState.Open, // optional
    organizationId: '', // optional
    contactId: '', // optional
    linkKind: '', // optional
    linkId: '', // optional
    source: sdk.VisitsTasksListSource.Manual, // optional
    reassign: true, // optional
    contactEventId: '', // optional
    dueBefore: '2026-01-01T12:00:00Z' // optional
});
```

## visits-tasks-create

Create a task

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTasks = new sdk.VisitsTasks(client);

const result = await visitsTasks.visitsTasksCreate({
    title: '',
    assignee: '', // optional
    clientId: '', // optional
    contactId: '', // optional
    contactName: '', // optional
    dueAt: '2026-01-01T12:00:00Z', // optional
    linkId: '', // optional
    linkKind: sdk.VisitsTasksCreateLinkKind.Visit, // optional
    note: '', // optional
    organizationId: '', // optional
    remindAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});
```

## visits-tasks-get

Read one task

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTasks = new sdk.VisitsTasks(client);

const result = await visitsTasks.visitsTasksGet({
    id: ''
});
```

## visits-tasks-update

Change a task

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTasks = new sdk.VisitsTasks(client);

const result = await visitsTasks.visitsTasksUpdate({
    id: '',
    assignee: '', // optional
    clientId: '', // optional
    contactId: '', // optional
    contactName: '', // optional
    dueAt: '2026-01-01T12:00:00Z', // optional
    linkId: '', // optional
    linkKind: sdk.VisitsTasksCreateLinkKind.Visit, // optional
    note: '', // optional
    organizationId: '', // optional
    remindAt: '2026-01-01T12:00:00Z', // optional
    title: '', // optional
    version: 1, // optional
    idempotencyKey: '' // optional
});
```

## visits-tasks-assign

Give a task to a person

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTasks = new sdk.VisitsTasks(client);

const result = await visitsTasks.visitsTasksAssign({
    id: '',
    assignee: '',
    idempotencyKey: '' // optional
});
```

## visits-tasks-done

Mark a task done

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTasks = new sdk.VisitsTasks(client);

const result = await visitsTasks.visitsTasksDone({
    id: '',
    idempotencyKey: '' // optional
});
```

## visits-tasks-reopen

Reopen a done task

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTasks = new sdk.VisitsTasks(client);

const result = await visitsTasks.visitsTasksReopen({
    id: '',
    idempotencyKey: '' // optional
});
```
