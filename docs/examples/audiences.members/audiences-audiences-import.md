```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiencesMembers = new sdk.AudiencesMembers(client);

const result = await audiencesMembers.audiencesAudiencesImport({
    id: '',
    emails: '', // optional
    filename: '', // optional
    rows: [], // optional
    idempotencyKey: '' // optional
});
```
