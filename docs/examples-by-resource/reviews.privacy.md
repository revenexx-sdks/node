# reviews.privacy

## reviews-privacy-anonymise

Remove a person from their reviews

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const reviewsPrivacy = new sdk.ReviewsPrivacy(client);

const result = await reviewsPrivacy.reviewsPrivacyAnonymise({
    contactId: '',
    data: {},
    idempotencyKey: '' // optional
});
```
