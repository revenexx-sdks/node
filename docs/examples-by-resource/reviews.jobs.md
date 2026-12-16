# reviews.jobs

## reviews-jobs-maintain

Run the hourly reviews job by hand

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const reviewsJobs = new sdk.ReviewsJobs(client);

const result = await reviewsJobs.reviewsJobsMaintain({
    data: {},
    idempotencyKey: '' // optional
});
```
