```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpChecklists = new sdk.HelpChecklists(client);

const result = await helpChecklists.helpChecklistsItemsUpdate({
    id: '',
    checklistId: '', // optional
    doneWhen: sdk.HelpItemChangeDoneWhen.TourCompleted, // optional
    path: '', // optional
    position: 1, // optional
    title: {}, // optional
    tourId: '', // optional
    idempotencyKey: '' // optional
});
```
