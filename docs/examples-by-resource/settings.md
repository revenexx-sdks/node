# settings

## settings-get-app-settings

Resolve an app's settings

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const settings = new sdk.Settings(client);

const result = await settings.settingsGetAppSettings({
    app: '',
    market: '' // optional
});
```

## settings-list-portals

List the tenant's Sales Portal origins

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const settings = new sdk.Settings(client);

const result = await settings.settingsListPortals();
```

## settings-list-storefronts

List the tenant's storefronts

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const settings = new sdk.Settings(client);

const result = await settings.settingsListStorefronts();
```

## settings-list-team

List the tenant's Cockpit team

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const settings = new sdk.Settings(client);

const result = await settings.settingsListTeam();
```
