```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyListRevisions({
    entity: sdk.CompanyListRevisionsEntity.LegalEntity, // optional
    key: '', // optional
    before: 1 // optional
});
```
