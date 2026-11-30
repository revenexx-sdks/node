# mailings.templates

## mailings-templates-list

List the marketing contents a variant can send

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailingsTemplates = new sdk.MailingsTemplates(client);

const result = await mailingsTemplates.mailingsTemplatesList();
```
