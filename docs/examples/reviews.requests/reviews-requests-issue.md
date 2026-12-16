```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const reviewsRequests = new sdk.ReviewsRequests(client);

const result = await reviewsRequests.reviewsRequestsIssue({
    contactId: '',
    orderId: '',
    journeyRef: '', // optional
    locale: '', // optional
    market: '', // optional
    productIds: [], // optional
    idempotencyKey: '' // optional
});
```
