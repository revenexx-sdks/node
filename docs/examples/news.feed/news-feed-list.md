```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsFeed = new sdk.NewsFeed(client);

const result = await newsFeed.newsFeedList({
    limit: 1, // optional
    offset: 1, // optional
    archived: true, // optional
    locale: '' // optional
});
```
