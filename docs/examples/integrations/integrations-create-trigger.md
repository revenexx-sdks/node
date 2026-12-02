```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const integrations = new sdk.Integrations(client);

const result = await integrations.integrationsCreateTrigger({
    workflowId: '',
    handle: '',
    type: sdk.IntegrationsCreateTriggerType.Manual,
    active: true, // optional
    config: {}, // optional
    name: '' // optional
});
```
