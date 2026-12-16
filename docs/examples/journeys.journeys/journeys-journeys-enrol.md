```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const journeysJourneys = new sdk.JourneysJourneys(client);

const result = await journeysJourneys.journeysJourneysEnrol({
    id: '',
    contactId: '', // optional
    data: {}, // optional
    email: '', // optional
    key: '', // optional
    market: '', // optional
    idempotencyKey: '' // optional
});
```
