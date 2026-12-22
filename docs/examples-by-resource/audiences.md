# audiences

## audiences-list

List audiences

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    trashed: sdk.Trashed.Exclude, // optional
    id: '', // optional
    code: '', // optional
    description: '', // optional
    kind: '', // optional
    ruleMatch: '', // optional
    active: '', // optional
    memberCount: '', // optional
    eligibleCount: '', // optional
    rulesSummary: '', // optional
    recomputeState: '', // optional
    recomputeError: '', // optional
    frozenFromId: '' // optional
});
```

## audiences-create

Create an audience

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesCreate({
    active: true, // optional
    code: '', // optional
    description: '', // optional
    externalId: '', // optional
    externalRefs: null, // optional
    kind: sdk.AudienceWriteKind.Active, // optional
    labels: null, // optional
    metadata: null, // optional
    ruleMatch: sdk.AudienceWriteRuleMatch.All, // optional
    sourceData: null, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});
```

## audiences-recompute-all

Recompute every active audience under one budget

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesRecomputeAll({
    idempotencyKey: '' // optional
});
```

## audiences-empty-trash

Empty the audience trash, deleting each one for good

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesEmptyTrash({
    idempotencyKey: '' // optional
});
```

## audiences-purge

Delete the audiences that outlived the trash retention

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesPurge({
    idempotencyKey: '' // optional
});
```

## audiences-delete

Move a audience to the trash, or delete it for good from there

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## audiences-get

Read one audience

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesGet({
    id: ''
});
```

## audiences-update

Correct an audience

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesUpdate({
    id: '',
    active: true, // optional
    code: '', // optional
    description: '', // optional
    externalId: '', // optional
    externalRefs: null, // optional
    kind: sdk.AudiencePatchKind.Active, // optional
    labels: null, // optional
    metadata: null, // optional
    ruleMatch: sdk.AudiencePatchRuleMatch.All, // optional
    sourceData: null, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});
```

## audiences-freeze

Freeze an active audience into a new static one

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesFreeze({
    id: '',
    code: '', // optional
    description: '', // optional
    labels: {}, // optional
    targetId: '', // optional
    idempotencyKey: '' // optional
});
```

## audiences-preview

Count who would be in an audience, writing nothing

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesPreview({
    id: '',
    ruleMatch: sdk.AudiencePreviewRequestRuleMatch.All, // optional
    rules: [], // optional
    idempotencyKey: '' // optional
});
```

## audiences-reach

Read whom an audience reaches by email, why nobody when nobody, and its rule as a sentence

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesReach({
    id: ''
});
```

## audiences-recompute

Recompute an active audience — chunked, continues where it stopped

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesRecompute({
    id: '',
    restart: true, // optional
    idempotencyKey: '' // optional
});
```

## audiences-restore

Bring a audience back out of the trash

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesRestore({
    id: '',
    idempotencyKey: '' // optional
});
```

## audiences-usage

Read the campaigns, mails and journeys that use an audience

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesUsage({
    id: ''
});
```

## audiences-summary

Read this app's part of the marketing start page

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesSummary({
    lang: sdk.Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});
```

## audiences-vocabularies-list

List the closed lists this app enforces

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesVocabulariesList();
```

## audiences-vocabularies-get

Read one closed list with its values and labels

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiences = new sdk.Audiences(client);

const result = await audiences.audiencesVocabulariesGet({
    name: ''
});
```
