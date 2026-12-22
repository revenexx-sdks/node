```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const newsAnnouncements = new sdk.NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsList({
    limit: 1, // optional
    offset: 1, // optional
    state: sdk.NewsAnnouncementsListState.Draft, // optional
    kind: sdk.NewsAnnouncementsListKind.Announcement, // optional
    purpose: sdk.NewsAnnouncementsListPurpose.Service, // optional
    author: '' // optional
});
```
