# classifications.custom-classes

## classifications-custom-classes-list

List own classes

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsCustomClasses = new sdk.ClassificationsCustomClasses(client);

const result = await classificationsCustomClasses.classificationsCustomClassesList({
    id: '', // optional
    system: '', // optional
    code: '', // optional
    parentCode: '', // optional
    kind: '', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```

## classifications-custom-classes-create

Add an own class inside a standard

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsCustomClasses = new sdk.ClassificationsCustomClasses(client);

const result = await classificationsCustomClasses.classificationsCustomClassesCreate({
    code: 'X-LAMP-01',
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    },
    parentCode: 'EG000017',
    system: 'ETIM',
    definitions: {}, // optional
    kind: 'class', // optional
    synonyms: {}, // optional
    idempotencyKey: '' // optional
});
```

## classifications-custom-classes-delete

Remove one of the own classes

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsCustomClasses = new sdk.ClassificationsCustomClasses(client);

const result = await classificationsCustomClasses.classificationsCustomClassesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## classifications-custom-classes-get

Read one of the own classes

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsCustomClasses = new sdk.ClassificationsCustomClasses(client);

const result = await classificationsCustomClasses.classificationsCustomClassesGet({
    id: ''
});
```

## classifications-custom-classes-update

Change an own class

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsCustomClasses = new sdk.ClassificationsCustomClasses(client);

const result = await classificationsCustomClasses.classificationsCustomClassesUpdate({
    id: '',
    definitions: {}, // optional
    kind: '', // optional
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    }, // optional
    parentCode: '', // optional
    synonyms: {}, // optional
    idempotencyKey: '' // optional
});
```
