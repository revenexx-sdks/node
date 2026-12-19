# help.content

## help-content-defaults

Load the standard content

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpContent = new sdk.HelpContent(client);

const result = await helpContent.helpContentDefaults({
    idempotencyKey: '' // optional
});
```
