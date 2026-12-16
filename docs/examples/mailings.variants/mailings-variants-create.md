```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailingsVariants = new sdk.MailingsVariants(client);

const result = await mailingsVariants.mailingsVariantsCreate({
    mailingId: '',
    label: '', // optional
    position: 1, // optional
    previewText: '', // optional
    share: 1, // optional
    subject: '', // optional
    templateKey: '', // optional
    idempotencyKey: '' // optional
});
```
