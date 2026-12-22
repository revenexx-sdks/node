# classifications.hidden

## classifications-hidden-list

List hidden entries

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsHidden = new sdk.ClassificationsHidden(client);

const result = await classificationsHidden.classificationsHiddenList({
    id: '', // optional
    system: '', // optional
    kind: sdk.ClassificationsHiddenListKind.Class, // optional
    code: '', // optional
    classCode: '', // optional
    featureCode: '', // optional
    note: '', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```

## classifications-hidden-create

Hide a class, feature or value

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsHidden = new sdk.ClassificationsHidden(client);

const result = await classificationsHidden.classificationsHiddenCreate({
    code: 'EV000081',
    kind: sdk.ClassificationsHiddenCreateKind.Class,
    system: 'ETIM',
    classCode: '', // optional
    featureCode: '', // optional
    note: '', // optional
    idempotencyKey: '' // optional
});
```

## classifications-hidden-delete

Remove one of the hidden entries

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsHidden = new sdk.ClassificationsHidden(client);

const result = await classificationsHidden.classificationsHiddenDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## classifications-hidden-get

Read one of the hidden entries

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsHidden = new sdk.ClassificationsHidden(client);

const result = await classificationsHidden.classificationsHiddenGet({
    id: ''
});
```
