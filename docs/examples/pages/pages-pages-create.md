```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPagesCreate({
    title: 'About us',
    actor: {}, // optional
    bundle: 'standard', // optional
    hostOptions: {}, // optional
    meta: {}, // optional
    route: '/cart', // optional
    slug: 'about-us', // optional
    sourceLanguage: 'de', // optional
    templateId: '', // optional
    site: sdk.PageSite.Shop, // optional
    idempotencyKey: '' // optional
});
```
