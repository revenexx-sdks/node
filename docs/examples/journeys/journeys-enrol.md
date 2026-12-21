```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const journeys = new sdk.Journeys(client);

const result = await journeys.journeysEnrol({
    id: '',
    contactId: '', // optional
    data: {}, // optional
    email: '', // optional
    key: '', // optional
    market: '', // optional
    idempotencyKey: '' // optional
});
```
