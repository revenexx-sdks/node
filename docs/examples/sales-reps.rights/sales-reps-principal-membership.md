```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsPrincipalMembership({
    dimension: 'customers',
    repCode: 'VK-04711',
    scope: sdk.SalesUserMembershipScope.Own,
    idempotencyKey: '' // optional
});
```
