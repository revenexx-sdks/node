# help.checklists

## help-checklists-items-list

List items

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsItemsList({
    checklistId: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```

## help-checklists-items-create

Create an item

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsItemsCreate({
    checklistId: '',
    title: {},
    doneWhen: sdk.HelpItemWriteDoneWhen.TourCompleted, // optional
    path: '', // optional
    position: 1, // optional
    tourId: '', // optional
    idempotencyKey: '' // optional
});
```

## help-checklists-items-delete

Delete an item

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsItemsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## help-checklists-items-get

Read one item

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsItemsGet({
    id: ''
});
```

## help-checklists-items-update

Change an item

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsItemsUpdate({
    id: '',
    checklistId: '', // optional
    doneWhen: sdk.HelpItemChangeDoneWhen.TourCompleted, // optional
    path: '', // optional
    position: 1, // optional
    title: {}, // optional
    tourId: '', // optional
    idempotencyKey: '' // optional
});
```

## help-checklists-list

List checklists

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsList({
    surface: sdk.HelpSurface.Shop, // optional
    status: sdk.HelpStatus.Draft, // optional
    key: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```

## help-checklists-create

Create a checklist

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsCreate({
    key: '',
    title: {},
    surface: sdk.HelpChecklistWriteSurface.Shop, // optional
    idempotencyKey: '' // optional
});
```

## help-checklists-delete

Delete a checklist

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## help-checklists-get

Read one checklist

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsGet({
    id: ''
});
```

## help-checklists-update

Change a checklist

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsUpdate({
    id: '',
    key: '', // optional
    surface: sdk.HelpChecklistChangeSurface.Shop, // optional
    title: {}, // optional
    idempotencyKey: '' // optional
});
```

## help-checklists-archive

Archive a checklist

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsArchive({
    id: '',
    idempotencyKey: '' // optional
});
```

## help-checklists-publish

Publish a checklist

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsPublish({
    id: '',
    idempotencyKey: '' // optional
});
```
