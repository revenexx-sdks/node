# marketplace

## marketplace-list-installed

List the tenant's installed extensions

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const marketplace = new sdk.Marketplace(client);

const result = await marketplace.marketplaceListInstalled({
    kind: sdk.MarketplaceListInstalledKind.Apps // optional
});
```
