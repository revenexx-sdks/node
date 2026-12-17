```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabularyValuesUpdate({
    id: '',
    active: true, // optional
    code: '', // optional
    labels: {}, // optional
    position: 1, // optional
    vocabulary: sdk.VisitsVocabularyValuesListVocabulary.Purpose, // optional
    idempotencyKey: '' // optional
});
```
