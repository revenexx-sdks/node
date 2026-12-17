# news.preferences

## news-preferences-get

Read the caller's notification settings

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsPreferences = new sdk.NewsPreferences(client);

const result = await newsPreferences.newsPreferencesGet();
```

## news-preferences-set

Change the caller's notification settings

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsPreferences = new sdk.NewsPreferences(client);

const result = await newsPreferences.newsPreferencesSet({
    choices: [], // optional
    digest: {}, // optional
    quietHours: {}, // optional
    idempotencyKey: '' // optional
});
```
