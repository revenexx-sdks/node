# ads.platforms

## ads-platforms-targets

List what an ad account can report conversions to

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsPlatforms = new sdk.AdsPlatforms(client);

const result = await adsPlatforms.adsPlatformsTargets({
    adAccountId: ''
});
```

## ads-platforms-accounts

List the ad accounts a login reaches

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsPlatforms = new sdk.AdsPlatforms(client);

const result = await adsPlatforms.adsPlatformsAccounts({
    platform: sdk.AdsPlatformsAccountsPlatform.GoogleAds
});
```

## ads-platforms-add

Add an ad account the login reaches

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsPlatforms = new sdk.AdsPlatforms(client);

const result = await adsPlatforms.adsPlatformsAdd({
    externalAccountId: '',
    platform: sdk.PlatformAccountAddPlatform.GoogleAds,
    idempotencyKey: '' // optional
});
```

## ads-platforms-list

Read the state of the logins at Google, Meta and LinkedIn

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsPlatforms = new sdk.AdsPlatforms(client);

const result = await adsPlatforms.adsPlatformsList();
```
