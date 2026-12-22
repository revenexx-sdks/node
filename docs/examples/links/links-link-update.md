```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksLinkUpdate({
    link: '',
    campaignId: '', // optional
    expiresAt: '2026-01-01T12:00:00Z', // optional
    host: '', // optional
    kind: sdk.LinkInputKind.Short, // optional
    match: sdk.LinkInputMatch.Exact, // optional
    passQuery: true, // optional
    path: '', // optional
    redirectStatus: sdk.LinkInputRedirectStatus._301, // optional
    status: sdk.LinkInputStatus.Active, // optional
    tags: [], // optional
    targets: [], // optional
    title: '' // optional
});
```
