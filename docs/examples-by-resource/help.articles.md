# help.articles

## help-articles-list

List articles

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpArticles = new sdk.HelpArticles(client);

const result = await helpArticles.helpArticlesList({
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    status: sdk.HelpArticlesListStatus.Draft, // optional
    audience: sdk.HelpArticlesListAudience.Everyone, // optional
    key: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```

## help-articles-create

Create an article

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpArticles = new sdk.HelpArticles(client);

const result = await helpArticles.helpArticlesCreate({
    key: '',
    title: {},
    audience: sdk.HelpArticlesListAudience.Everyone, // optional
    body: {}, // optional
    keywords: [], // optional
    pages: [], // optional
    position: 1, // optional
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    tourKey: '', // optional
    idempotencyKey: '' // optional
});
```

## help-articles-delete

Delete an article

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpArticles = new sdk.HelpArticles(client);

const result = await helpArticles.helpArticlesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## help-articles-get

Read one article

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpArticles = new sdk.HelpArticles(client);

const result = await helpArticles.helpArticlesGet({
    id: ''
});
```

## help-articles-update

Change an article

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpArticles = new sdk.HelpArticles(client);

const result = await helpArticles.helpArticlesUpdate({
    id: '',
    audience: sdk.HelpArticlesListAudience.Everyone, // optional
    body: {}, // optional
    key: '', // optional
    keywords: [], // optional
    pages: [], // optional
    position: 1, // optional
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    title: {}, // optional
    tourKey: '', // optional
    idempotencyKey: '' // optional
});
```

## help-articles-archive

Archive an article

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpArticles = new sdk.HelpArticles(client);

const result = await helpArticles.helpArticlesArchive({
    id: '',
    idempotencyKey: '' // optional
});
```

## help-articles-publish

Publish an article

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpArticles = new sdk.HelpArticles(client);

const result = await helpArticles.helpArticlesPublish({
    id: '',
    idempotencyKey: '' // optional
});
```
