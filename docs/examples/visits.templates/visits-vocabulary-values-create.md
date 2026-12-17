```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTemplates = new sdk.VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabularyValuesCreate({
    code: '',
    vocabulary: sdk.VisitsVocabularyValuesListVocabulary.Purpose,
    active: true, // optional
    labels: {}, // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});
```
