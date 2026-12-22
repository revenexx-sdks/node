# loyalty.programs

## loyalty-programs-list

List loyalty programmes

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    trashed: sdk.Trashed.Exclude, // optional
    id: '', // optional
    code: '', // optional
    description: '', // optional
    kind: '', // optional
    holder: '', // optional
    currency: '', // optional
    period: '', // optional
    autoEnroll: '', // optional
    active: '', // optional
    memberCount: '', // optional
    externalId: '', // optional
    deletedBy: '', // optional
    deletedById: '', // optional
    trashBatch: '', // optional
    purgeBlockedReason: '' // optional
});
```

## loyalty-programs-create

Create a loyalty programme

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsCreate({
    kind: sdk.LoyaltyProgramWriteKind.Points,
    labels: null,
    active: true, // optional
    autoEnroll: true, // optional
    code: '', // optional
    currency: '', // optional
    description: '', // optional
    externalId: '', // optional
    externalRefs: null, // optional
    holder: sdk.LoyaltyProgramWriteHolder.Contact, // optional
    metadata: null, // optional
    period: sdk.LoyaltyProgramWritePeriod.CalendarYear, // optional
    sourceData: null, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});
```

## loyalty-programs-empty-trash

Empty the programme trash, deleting each one for good

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsEmptyTrash({
    idempotencyKey: '' // optional
});
```

## loyalty-programs-purge

Delete the programmes that outlived the trash retention

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsPurge({
    idempotencyKey: '' // optional
});
```

## loyalty-programs-delete

Move a programme to the trash, or delete it for good from there

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## loyalty-programs-get

Read one programme

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsGet({
    id: ''
});
```

## loyalty-programs-update

Correct a programme

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsUpdate({
    id: '',
    active: true, // optional
    autoEnroll: true, // optional
    code: '', // optional
    currency: '', // optional
    description: '', // optional
    externalId: '', // optional
    externalRefs: null, // optional
    holder: sdk.LoyaltyProgramPatchHolder.Contact, // optional
    kind: sdk.LoyaltyProgramPatchKind.Points, // optional
    labels: null, // optional
    metadata: null, // optional
    period: sdk.LoyaltyProgramPatchPeriod.CalendarYear, // optional
    sourceData: null, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});
```

## loyalty-programs-checklist

Check whether a programme is ready to start

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsChecklist({
    id: ''
});
```

## loyalty-programs-figures

Read the active members of a programme per tier

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsFigures({
    id: ''
});
```

## loyalty-programs-near-next-tier

List the holders just below their next tier

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsNearNextTier({
    id: '',
    period: '2026', // optional
    gap: 5000, // optional
    limit: 50, // optional
    offset: 0, // optional
    order: sdk.LoyaltyProgramsNearNextTierOrder.GapAsc // optional
});
```

## loyalty-programs-open-period

Open the yearly bonus agreements for every member of a turnover bonus programme

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsOpenPeriod({
    id: '',
    period: '', // optional
    idempotencyKey: '' // optional
});
```

## loyalty-programs-preview

Preview who would hold which tier today, and what the programme would cost

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsPreview({
    id: '',
    period: '2026', // optional
    gap: 5000 // optional
});
```

## loyalty-programs-restore

Bring a programme back out of the trash

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsRestore({
    id: '',
    idempotencyKey: '' // optional
});
```

## loyalty-programs-start

Start a programme

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsStart({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});
```

## loyalty-programs-summary

Read this app's part of the marketing start page

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const loyaltyPrograms = new sdk.LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsSummary({
    lang: sdk.Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});
```
