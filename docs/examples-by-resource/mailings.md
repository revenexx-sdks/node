# mailings

## mailings-list

List mailings

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    trashed: sdk.Trashed.Exclude, // optional
    id: '', // optional
    state: '', // optional
    folder: '', // optional
    campaignRef: '', // optional
    audienceId: '', // optional
    subscriptionType: '', // optional
    templateKey: '', // optional
    starter: '', // optional
    timezoneMode: '', // optional
    duplicatedFromId: '', // optional
    abStatus: '', // optional
    sentFrom: '2026-11-01', // optional
    sentTo: '2026-11-30', // optional
    scheduledFrom: '2026-12-01', // optional
    scheduledTo: '2026-12-14' // optional
});
```

## mailings-create

Write a mailing down as a draft

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsCreate({
    name: '',
    abTestShare: 1, // optional
    abWaitHours: 1, // optional
    abWinnerRule: sdk.MailingWriteAbWinnerRule.OpenRate, // optional
    audienceId: '', // optional
    campaignRef: '', // optional
    currency: '', // optional
    excludeAudienceIds: [], // optional
    graymail: true, // optional
    graymailSends: 1, // optional
    metadata: null, // optional
    previewText: '', // optional
    replyTo: '', // optional
    sendAt: '2026-01-01T12:00:00Z', // optional
    sender: '', // optional
    senderName: '', // optional
    starter: sdk.MailingWriteStarter.Blank, // optional
    subject: '', // optional
    subscriptionType: '', // optional
    templateKey: '', // optional
    timezoneMode: sdk.MailingWriteTimezoneMode.Tenant, // optional
    voucherBatchId: '', // optional
    idempotencyKey: '' // optional
});
```

## mailings-empty-trash

Empty the mailing trash, deleting each one for good

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsEmptyTrash({
    idempotencyKey: '' // optional
});
```

## mailings-purge

Delete the mailings that outlived the trash retention

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsPurge({
    idempotencyKey: '' // optional
});
```

## mailings-delete

Move a mailing to the trash, or delete it for good from there

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## mailings-get

Read one mailing

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsGet({
    id: ''
});
```

## mailings-update

Change a mailing

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsUpdate({
    id: '',
    abTestShare: 1, // optional
    abWaitHours: 1, // optional
    abWinnerRule: sdk.MailingPatchAbWinnerRule.OpenRate, // optional
    audienceId: '', // optional
    campaignRef: '', // optional
    currency: '', // optional
    excludeAudienceIds: [], // optional
    graymail: true, // optional
    graymailSends: 1, // optional
    metadata: null, // optional
    name: '', // optional
    previewText: '', // optional
    replyTo: '', // optional
    sendAt: '2026-01-01T12:00:00Z', // optional
    sender: '', // optional
    senderName: '', // optional
    starter: sdk.MailingPatchStarter.Blank, // optional
    subject: '', // optional
    subscriptionType: '', // optional
    templateKey: '', // optional
    timezoneMode: sdk.MailingPatchTimezoneMode.Tenant, // optional
    voucherBatchId: '', // optional
    idempotencyKey: '' // optional
});
```

## mailings-ab-split

Read what a test share would mean in contacts

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsAbSplit({
    id: '',
    share: 10 // optional
});
```

## mailings-ab-test

Read the A/B test as a sentence with contact counts

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsAbTest({
    id: ''
});
```

## mailings-archive

Archive a mailing

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsArchive({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});
```

## mailings-cancel

Cancel a scheduled or sending mailing

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsCancel({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});
```

## mailings-checklist

Read what must be true before a mailing may be scheduled

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsChecklist({
    id: ''
});
```

## mailings-duplicate

Copy a mailing as a new draft

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsDuplicate({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});
```

## mailings-inbox

Read the line a mail client shows for a mailing

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsInbox({
    id: ''
});
```

## mailings-preview

Render a mailing as one recipient sees it

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsPreview({
    id: '',
    contactId: '', // optional
    device: sdk.MailingPreviewRequestDevice.Desktop, // optional
    email: '', // optional
    firstName: '', // optional
    lastName: '', // optional
    locale: '', // optional
    market: '', // optional
    variantId: '', // optional
    idempotencyKey: '' // optional
});
```

## mailings-reach

Read how many a mailing would reach

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsReach({
    id: ''
});
```

## mailings-restore

Bring a mailing back out of the trash

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsRestore({
    id: '',
    idempotencyKey: '' // optional
});
```

## mailings-schedule

Schedule a mailing, now or at a time

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsSchedule({
    id: '',
    sendAt: '', // optional
    start: true, // optional
    timezoneMode: sdk.MailingScheduleRequestTimezoneMode.Tenant, // optional
    idempotencyKey: '' // optional
});
```

## mailings-test

Send a mailing to colleagues as a test

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsTest({
    id: '',
    locale: '', // optional
    market: '', // optional
    recipients: [], // optional
    variantId: '', // optional
    idempotencyKey: '' // optional
});
```

## mailings-unarchive

Take a mailing out of the archive

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsUnarchive({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});
```
