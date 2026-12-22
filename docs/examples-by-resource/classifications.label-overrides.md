# classifications.label-overrides

## classifications-label-overrides-list

List own labels

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsLabelOverrides = new sdk.ClassificationsLabelOverrides(client);

const result = await classificationsLabelOverrides.classificationsLabelOverridesList({
    id: '', // optional
    system: '', // optional
    kind: sdk.ClassificationsLabelOverridesListKind.Class, // optional
    code: '', // optional
    note: '', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```

## classifications-label-overrides-create

Give a class, feature or value an own label

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsLabelOverrides = new sdk.ClassificationsLabelOverrides(client);

const result = await classificationsLabelOverrides.classificationsLabelOverridesCreate({
    code: 'EC000062',
    kind: sdk.ClassificationsLabelOverridesCreateKind.Class,
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    },
    system: 'ETIM',
    note: '', // optional
    idempotencyKey: '' // optional
});
```

## classifications-label-overrides-delete

Remove one of the own labels

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsLabelOverrides = new sdk.ClassificationsLabelOverrides(client);

const result = await classificationsLabelOverrides.classificationsLabelOverridesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## classifications-label-overrides-get

Read one of the own labels

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsLabelOverrides = new sdk.ClassificationsLabelOverrides(client);

const result = await classificationsLabelOverrides.classificationsLabelOverridesGet({
    id: ''
});
```

## classifications-label-overrides-update

Change an own label

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsLabelOverrides = new sdk.ClassificationsLabelOverrides(client);

const result = await classificationsLabelOverrides.classificationsLabelOverridesUpdate({
    id: '',
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    }, // optional
    note: '', // optional
    idempotencyKey: '' // optional
});
```
