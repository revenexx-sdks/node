# help.my

## help-my-get

Read the help of the caller on one surface

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpMy = new sdk.HelpMy(client);

const result = await helpMy.helpMyGet({
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    lang: '', // optional
    acting: sdk.Acting._0 // optional
});
```

## help-my-article

Read one article

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpMy = new sdk.HelpMy(client);

const result = await helpMy.helpMyArticle({
    key: '',
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    lang: '' // optional
});
```

## help-my-progress

Record what the caller did

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpMy = new sdk.HelpMy(client);

const result = await helpMy.helpMyProgress({
    kind: sdk.HelpMyProgressKind.Welcome,
    ref: '',
    state: sdk.HelpMyProgressState.Started,
    acting: true, // optional
    counts: true, // optional
    step: 1, // optional
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    idempotencyKey: '' // optional
});
```

## help-my-tour

Read one tour with its steps

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpMy = new sdk.HelpMy(client);

const result = await helpMy.helpMyTour({
    key: '',
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    lang: '', // optional
    preview: '' // optional
});
```

## help-my-search

Search articles and tours

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpMy = new sdk.HelpMy(client);

const result = await helpMy.helpMySearch({
    surface: sdk.HelpAnchorsListSurface.Shop, // optional
    lang: '', // optional
    q: '' // optional
});
```
