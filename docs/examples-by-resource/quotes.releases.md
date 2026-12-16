# quotes.releases

## quotes-releases-request

Ask for a discount above the own limit to be released

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const quotesReleases = new sdk.QuotesReleases(client);

const result = await quotesReleases.quotesReleasesRequest({
    id: '',
    note: 'Competitor offered 18 %; three-year frame agreement in view.', // optional
    idempotencyKey: '' // optional
});
```

## quotes-releases-list

List discount release requests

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

## quotes-releases-get

Read one discount release request

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const quotesReleases = new sdk.QuotesReleases(client);

const result = await quotesReleases.quotesReleasesGet({
    id: ''
});
```

## quotes-releases-decline

Decline a discount release, with a reason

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

## quotes-releases-release

Release a discount

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const quotesReleases = new sdk.QuotesReleases(client);

const result = await quotesReleases.quotesReleasesRelease({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});
```
