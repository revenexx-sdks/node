```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const apps = new sdk.Apps(client);

const result = await apps.appsCreateTemplateDeployment({
    functionId: '',
    owner: '',
    reference: '',
    repository: '',
    rootDirectory: '',
    type: sdk.AppsCreateTemplateDeploymentType.Commit,
    activate: true // optional
});
```
