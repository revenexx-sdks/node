# news.feed

## news-feed-list

Read the caller's inbox

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsFeed = new sdk.NewsFeed(client);

const result = await newsFeed.newsFeedList({
    limit: 1, // optional
    offset: 1, // optional
    archived: true, // optional
    locale: '' // optional
});
```

## news-feed-read-all

Mark everything in the inbox read

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsFeed = new sdk.NewsFeed(client);

const result = await newsFeed.newsFeedReadAll({
    idempotencyKey: '' // optional
});
```

## news-feed-get

Read one entry of the inbox

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsFeed = new sdk.NewsFeed(client);

const result = await newsFeed.newsFeedGet({
    id: '',
    locale: '' // optional
});
```

## news-feed-acknowledge

Acknowledge an announcement

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsFeed = new sdk.NewsFeed(client);

const result = await newsFeed.newsFeedAcknowledge({
    id: '',
    idempotencyKey: '' // optional
});
```

## news-feed-archive

Archive an entry

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsFeed = new sdk.NewsFeed(client);

const result = await newsFeed.newsFeedArchive({
    id: '',
    idempotencyKey: '' // optional
});
```

## news-feed-read

Mark an entry read

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsFeed = new sdk.NewsFeed(client);

const result = await newsFeed.newsFeedRead({
    id: '',
    idempotencyKey: '' // optional
});
```

## news-feed-unarchive

Take an entry out of the archive

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsFeed = new sdk.NewsFeed(client);

const result = await newsFeed.newsFeedUnarchive({
    id: '',
    idempotencyKey: '' // optional
});
```

## news-feed-unread

Mark an entry unread

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsFeed = new sdk.NewsFeed(client);

const result = await newsFeed.newsFeedUnread({
    id: '',
    idempotencyKey: '' // optional
});
```

## news-feed-unread-count

Count what the caller has not opened

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsFeed = new sdk.NewsFeed(client);

const result = await newsFeed.newsFeedUnreadCount();
```
