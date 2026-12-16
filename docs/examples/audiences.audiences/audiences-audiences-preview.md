```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const audiencesAudiences = new sdk.AudiencesAudiences(client);

const result = await audiencesAudiences.audiencesAudiencesPreview({
    id: '',
    ruleMatch: sdk.RuleMatch.All, // optional
    rules: [], // optional
    idempotencyKey: '' // optional
});
```
