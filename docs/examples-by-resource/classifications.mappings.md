# classifications.mappings

## classifications-mappings-list

List own mappings

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsMappings = new sdk.ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsList({
    id: '', // optional
    kind: sdk.ClassificationsMappingsListKind.Class, // optional
    fromSystem: '', // optional
    fromCode: '', // optional
    toSystem: '', // optional
    toCode: '', // optional
    relation: sdk.ClassificationsMappingsListRelation.Exact, // optional
    note: '', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```

## classifications-mappings-create

Map a code of one system to a code of another

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsMappings = new sdk.ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsCreate({
    fromCode: 'EC000062',
    fromSystem: 'ETIM',
    toCode: '39111800',
    toSystem: 'UNSPSC',
    kind: sdk.ClassificationsMappingsCreateKind.Class, // optional
    note: '', // optional
    relation: sdk.ClassificationsMappingsCreateRelation.Exact, // optional
    idempotencyKey: '' // optional
});
```

## classifications-mappings-delete

Remove one of the own mappings

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsMappings = new sdk.ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## classifications-mappings-get

Read one of the own mappings

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsMappings = new sdk.ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsGet({
    id: ''
});
```

## classifications-mappings-update

Change how a mapping relates

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsMappings = new sdk.ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsUpdate({
    id: '',
    note: '', // optional
    relation: sdk.ClassificationsMappingsUpdateRelation.Exact, // optional
    idempotencyKey: '' // optional
});
```
