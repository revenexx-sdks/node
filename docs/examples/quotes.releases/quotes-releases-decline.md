```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const quotesReleases = new sdk.QuotesReleases(client);

const result = await quotesReleases.quotesReleasesDecline({
    id: '',
    reason: 'Above 15 % only with a frame agreement.',
    idempotencyKey: '' // optional
});
```
