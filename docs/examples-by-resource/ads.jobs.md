# ads.jobs

## ads-jobs-run

Run the hourly ads job by hand

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsJobs = new sdk.AdsJobs(client);

const result = await adsJobs.adsJobsRun({
    data: {},
    idempotencyKey: '' // optional
});
```
