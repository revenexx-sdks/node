```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsReleases = new sdk.ClassificationsReleases(client);

const result = await classificationsReleases.classificationsReleasesCompare({
    system: 'ETIM',
    from: '9.0', // optional
    to: '10.0', // optional
    kind: sdk.ClassificationsReleasesCompareKind.Classes, // optional
    change: sdk.ClassificationsReleasesCompareChange.New, // optional
    q: '', // optional
    lang: '', // optional
    page: 1, // optional
    perPage: 1 // optional
});
```
