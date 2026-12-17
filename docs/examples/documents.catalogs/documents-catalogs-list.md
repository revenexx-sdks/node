```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsList({
    slug: 'sortimentskatalog', // optional
    section: 'Hauptkataloge', // optional
    audience: sdk.Audience.Customer, // optional
    trashed: sdk.CatalogTrashedMode.Exclude, // optional
    limit: 50, // optional
    offset: 0 // optional
});
```
