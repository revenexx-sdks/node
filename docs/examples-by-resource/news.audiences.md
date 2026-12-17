# news.audiences

## news-audiences-preview

Count the reach of a draft

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsAudiences = new sdk.NewsAudiences(client);

const result = await newsAudiences.newsAudiencesPreview({
    announcementId: '' // optional
});
```
