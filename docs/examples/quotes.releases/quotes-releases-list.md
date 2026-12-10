```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const quotesReleases = new sdk.QuotesReleases(client);

const result = await quotesReleases.quotesReleasesList({
    status: 'requested', // optional
    quoteId: '', // optional
    organizationId: '', // optional
    requestedBy: 'rep:VK-04711', // optional
    decidedBy: 'rep:VL-0001', // optional
    limit: 50, // optional
    offset: 0 // optional
});
```
