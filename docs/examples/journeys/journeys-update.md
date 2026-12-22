```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const journeys = new sdk.Journeys(client);

const result = await journeys.journeysUpdate({
    id: '',
    campaignRef: '', // optional
    currency: '', // optional
    description: '', // optional
    goalConfig: null, // optional
    metadata: null, // optional
    name: '', // optional
    reenrol: true, // optional
    reenrolGapDays: 1, // optional
    triggerConfig: null, // optional
    triggerKind: sdk.JourneyPatchTriggerKind.Event, // optional
    idempotencyKey: '' // optional
});
```
