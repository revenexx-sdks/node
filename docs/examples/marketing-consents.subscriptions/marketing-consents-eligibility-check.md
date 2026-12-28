```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const marketingConsentsSubscriptions = new sdk.MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsEligibilityCheck({
    recipients: [],
    subscriptionType: 'newsletter', // optional
    channel: sdk.EligibilityRequestChannel.Email, // optional
    idempotencyKey: '' // optional
});
```
