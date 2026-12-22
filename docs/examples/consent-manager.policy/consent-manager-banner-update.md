```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const consentManagerPolicy = new sdk.ConsentManagerPolicy(client);

const result = await consentManagerPolicy.consentManagerBannerUpdate({
    imprintUrl: '/impressum', // optional
    layout: sdk.BannerDraftUpdateRequestLayout.Box, // optional
    privacyUrl: '/datenschutz', // optional
    texts: {}, // optional
    idempotencyKey: '' // optional
});
```
