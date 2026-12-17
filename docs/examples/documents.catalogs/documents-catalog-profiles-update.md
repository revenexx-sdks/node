```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogProfilesUpdate({
    id: '',
    isDefault: true, // optional
    patterns: ["### ### ##"], // optional
    title: 'Standardkataloge', // optional
    idempotencyKey: '' // optional
});
```
