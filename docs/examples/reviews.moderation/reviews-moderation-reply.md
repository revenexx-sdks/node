```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const reviewsModeration = new sdk.ReviewsModeration(client);

const result = await reviewsModeration.reviewsModerationReply({
    id: '',
    reply: '', // optional
    idempotencyKey: '' // optional
});
```
