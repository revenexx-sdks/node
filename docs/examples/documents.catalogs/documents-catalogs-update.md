```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsUpdate({
    id: '',
    access: sdk.CatalogAccess.Public, // optional
    active: true, // optional
    customerGroups: ["elektrohandwerk"], // optional
    description: 'Das ganze Sortiment auf 596 Seiten', // optional
    metadata: {
        "campaign": "winter"
    }, // optional
    position: 10, // optional
    printOrderSku: '99900000', // optional
    profileId: '', // optional
    section: 'Hauptkataloge', // optional
    slug: 'sortimentskatalog', // optional
    title: 'Sortimentskatalog 2027', // optional
    validFrom: '2026-11-01', // optional
    validUntil: '2026-12-26', // optional
    idempotencyKey: '' // optional
});
```
