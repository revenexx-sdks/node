```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const consentManagerPolicy = new sdk.ConsentManagerPolicy(client);

const result = await consentManagerPolicy.consentManagerBannerUpdateById({
    id: '',
    createdAt: '', // optional
    idBody: '', // optional
    imprintUrl: '/impressum', // optional
    layout: sdk.BannerDraftUpdateByIdRequestLayout.Box, // optional
    market: 'de', // optional
    privacyUrl: '/datenschutz', // optional
    texts: {}, // optional
    updatedAt: '', // optional
    idempotencyKey: '' // optional
});
```
