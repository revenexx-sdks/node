```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursStepsUpdate({
    id: '',
    advance: sdk.HelpStepChangeAdvance.Next, // optional
    anchor: '', // optional
    body: {}, // optional
    path: '', // optional
    placement: sdk.HelpStepChangePlacement.Auto, // optional
    position: 1, // optional
    title: {}, // optional
    tourId: '', // optional
    idempotencyKey: '' // optional
});
```
