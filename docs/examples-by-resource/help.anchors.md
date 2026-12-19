# help.anchors

## help-anchors-list

List anchors

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpAnchors = new sdk.HelpAnchors(client);

const result = await helpAnchors.helpAnchorsList({
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    state: sdk.HelpAnchorsListState.Unknown, // optional
    name: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```

## help-anchors-create

Create an anchor

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpAnchors = new sdk.HelpAnchors(client);

const result = await helpAnchors.helpAnchorsCreate({
    name: '',
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    idempotencyKey: '' // optional
});
```

## help-anchors-expected

List the anchors the live tours need

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpAnchors = new sdk.HelpAnchors(client);

const result = await helpAnchors.helpAnchorsExpected({
    surface: sdk.HelpAnchorsListSurface.Shop // optional
});
```

## help-anchors-report

Report what a check of the pages found

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpAnchors = new sdk.HelpAnchors(client);

const result = await helpAnchors.helpAnchorsReport({
    found: [], // optional
    missing: [], // optional
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    idempotencyKey: '' // optional
});
```

## help-anchors-delete

Delete an anchor

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpAnchors = new sdk.HelpAnchors(client);

const result = await helpAnchors.helpAnchorsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## help-anchors-get

Read one anchor

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpAnchors = new sdk.HelpAnchors(client);

const result = await helpAnchors.helpAnchorsGet({
    id: ''
});
```

## help-anchors-update

Change an anchor

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpAnchors = new sdk.HelpAnchors(client);

const result = await helpAnchors.helpAnchorsUpdate({
    id: '',
    name: '', // optional
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    idempotencyKey: '' // optional
});
```
