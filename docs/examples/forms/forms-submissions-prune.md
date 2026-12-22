```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsSubmissionsPrune({
    dryRun: true, // optional
    formSlug: 'contact', // optional
    isPreview: true, // optional
    olderThanDays: 1, // optional
    status: sdk.FormSubmissionPruneRequestStatus.New, // optional
    idempotencyKey: '' // optional
});
```
