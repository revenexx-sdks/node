```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const classificationsCustomClasses = new sdk.ClassificationsCustomClasses(client);

const result = await classificationsCustomClasses.classificationsCustomClassesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```
