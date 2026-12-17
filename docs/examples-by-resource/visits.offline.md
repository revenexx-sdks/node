# visits.offline

## visits-offline-bundle

The offline bundle for the Sales Companion

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsOffline = new sdk.VisitsOffline(client);

const result = await visitsOffline.visitsOfflineBundle();
```
