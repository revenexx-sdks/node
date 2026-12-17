# visits.templates

## visits-defaults

Seed the default template and value lists

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsDefaults({
    idempotencyKey: '' // optional
});
```

## visits-templates-list

List report templates

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsTemplatesList({
    limit: 1, // optional
    offset: 1, // optional
    active: true, // optional
    code: '' // optional
});
```

## visits-templates-create

Create a report template

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsTemplatesCreate({
    code: '',
    name: '',
    active: true, // optional
    fields: [], // optional
    isDefault: true, // optional
    labels: {}, // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});
```

## visits-templates-delete

Delete an unused report template

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsTemplatesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## visits-templates-get

Read one report template

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsTemplatesGet({
    id: ''
});
```

## visits-templates-update

Change a report template

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsTemplatesUpdate({
    id: '',
    active: true, // optional
    code: '', // optional
    fields: [], // optional
    isDefault: true, // optional
    labels: {}, // optional
    name: '', // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});
```

## visits-vocabularies-list

The value lists this app publishes

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabulariesList();
```

## visits-vocabularies-get

One value list with its words

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabulariesGet({
    name: sdk.VisitsVocabulariesGetName.Purpose
});
```

## visits-vocabulary-values-list

List the words of the value lists

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabularyValuesList({
    limit: 1, // optional
    offset: 1, // optional
    vocabulary: sdk.VisitsVocabularyValuesListVocabulary.Purpose // optional
});
```

## visits-vocabulary-values-create

Add a word to a value list

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabularyValuesCreate({
    code: '',
    vocabulary: sdk.VisitsVocabularyValuesListVocabulary.Purpose,
    active: true, // optional
    labels: {}, // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});
```

## visits-vocabulary-values-delete

Delete an unused word

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabularyValuesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## visits-vocabulary-values-get

Read one word

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabularyValuesGet({
    id: ''
});
```

## visits-vocabulary-values-update

Change a word

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabularyValuesUpdate({
    id: '',
    active: true, // optional
    code: '', // optional
    labels: {}, // optional
    position: 1, // optional
    vocabulary: sdk.VisitsVocabularyValuesListVocabulary.Purpose, // optional
    idempotencyKey: '' // optional
});
```
