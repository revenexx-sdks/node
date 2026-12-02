```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const integrations = new sdk.Integrations(client);

const result = await integrations.integrationsUpdateTrigger({
    workflowId: '',
    triggerId: '',
    active: true,
    type: sdk.IntegrationsCreateTriggerType.Manual,
    config: {}, // optional
    name: '' // optional
});
```
