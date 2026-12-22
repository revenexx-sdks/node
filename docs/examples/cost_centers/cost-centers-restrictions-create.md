```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const costCenters = new sdk.CostCenters(client);

const result = await costCenters.costCentersRestrictionsCreate({
    costCenterId: '',
    parameters: {},
    type: sdk.CostCenterRestrictionCreateRequestType.Contact,
    active: true, // optional
    idempotencyKey: '' // optional
});
```
