```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const consentManagerRegistry = new sdk.ConsentManagerRegistry(client);

const result = await consentManagerRegistry.consentManagerPurposesUpdate({
    id: '',
    code: 'statistics', // optional
    createdAt: '', // optional
    description: null, // optional
    googleSignals: [sdk.PurposeUpdateRequestGoogleSignals.AnalyticsStorage], // optional
    idBody: '', // optional
    isActive: true, // optional
    legalBasis: sdk.PurposeUpdateRequestLegalBasis.Consent, // optional
    name: {
        "de": "Statistik",
        "en": "Statistics"
    }, // optional
    position: 1, // optional
    updatedAt: '', // optional
    idempotencyKey: '' // optional
});
```
