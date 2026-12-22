# news.announcements

## news-announcements-list

List announcements

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsAnnouncements = new sdk.NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsList({
    limit: 1, // optional
    offset: 1, // optional
    state: sdk.NewsAnnouncementsListState.Draft, // optional
    kind: sdk.NewsAnnouncementsListKind.Announcement, // optional
    purpose: sdk.NewsAnnouncementsListPurpose.Service, // optional
    author: '' // optional
});
```

## news-announcements-create

Write an announcement as a draft

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsAnnouncements = new sdk.NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsCreate({
    title: '',
    attachments: [], // optional
    audience: [], // optional
    body: '', // optional
    imageUrl: '', // optional
    locale: '', // optional
    notifyEmail: true, // optional
    notifyPush: true, // optional
    pinnedUntil: '2026-01-01T12:00:00Z', // optional
    priority: sdk.AnnouncementWritePriority.Normal, // optional
    productIds: [], // optional
    publishAt: '2026-01-01T12:00:00Z', // optional
    purpose: sdk.AnnouncementWritePurpose.Service, // optional
    requiresAck: true, // optional
    translations: {}, // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});
```

## news-announcements-get

Read one announcement

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsAnnouncements = new sdk.NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsGet({
    id: ''
});
```

## news-announcements-update

Change an announcement

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsAnnouncements = new sdk.NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsUpdate({
    id: '',
    attachments: [], // optional
    audience: [], // optional
    body: '', // optional
    imageUrl: '', // optional
    locale: '', // optional
    notifyEmail: true, // optional
    notifyPush: true, // optional
    pinnedUntil: '2026-01-01T12:00:00Z', // optional
    priority: sdk.AnnouncementChangePriority.Normal, // optional
    productIds: [], // optional
    publishAt: '2026-01-01T12:00:00Z', // optional
    purpose: sdk.AnnouncementChangePurpose.Service, // optional
    requiresAck: true, // optional
    title: '', // optional
    translations: {}, // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});
```

## news-announcements-log

Read the log of an announcement

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsAnnouncements = new sdk.NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsLog({
    id: ''
});
```

## news-announcements-publish

Publish an announcement

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsAnnouncements = new sdk.NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsPublish({
    id: '',
    publishAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});
```

## news-announcements-receipts

Read who opened an announcement

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsAnnouncements = new sdk.NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsReceipts({
    id: '',
    limit: 1, // optional
    offset: 1 // optional
});
```

## news-announcements-release

Release a waiting announcement

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsAnnouncements = new sdk.NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsRelease({
    id: '',
    idempotencyKey: '' // optional
});
```

## news-announcements-withdraw

Withdraw an announcement

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsAnnouncements = new sdk.NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsWithdraw({
    id: '',
    idempotencyKey: '' // optional
});
```
