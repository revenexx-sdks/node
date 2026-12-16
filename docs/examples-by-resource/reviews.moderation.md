# reviews.moderation

## reviews-moderation-publish-pending

Publish every waiting review of one star rating

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const reviewsModeration = new sdk.ReviewsModeration(client);

const result = await reviewsModeration.reviewsModerationPublishPending({
    rating: 1,
    idempotencyKey: '' // optional
});
```

## reviews-moderation-publish

Publish a review

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const reviewsModeration = new sdk.ReviewsModeration(client);

const result = await reviewsModeration.reviewsModerationPublish({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});
```

## reviews-moderation-reject

Reject a review, or take a published one down

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const reviewsModeration = new sdk.ReviewsModeration(client);

const result = await reviewsModeration.reviewsModerationReject({
    id: '',
    reason: '',
    idempotencyKey: '' // optional
});
```

## reviews-moderation-reply

Answer a review publicly, or remove the answer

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

## reviews-moderation-summary

Read this app's part of the marketing start page

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const reviewsModeration = new sdk.ReviewsModeration(client);

const result = await reviewsModeration.reviewsModerationSummary({
    lang: sdk.Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});
```
