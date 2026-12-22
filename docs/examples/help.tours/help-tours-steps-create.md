```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursStepsCreate({
    anchor: '',
    title: {},
    tourId: '',
    advance: sdk.HelpStepWriteAdvance.Next, // optional
    body: {}, // optional
    path: '', // optional
    placement: sdk.HelpStepWritePlacement.Auto, // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});
```
