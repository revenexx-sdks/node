```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const mailings = new sdk.Mailings(client);

const result = await mailings.mailingsUpdate({
    id: '',
    abTestShare: 1, // optional
    abWaitHours: 1, // optional
    abWinnerRule: sdk.MailingPatchAbWinnerRule.OpenRate, // optional
    audienceId: '', // optional
    campaignRef: '', // optional
    currency: '', // optional
    excludeAudienceIds: [], // optional
    graymail: true, // optional
    graymailSends: 1, // optional
    metadata: null, // optional
    name: '', // optional
    previewText: '', // optional
    replyTo: '', // optional
    sendAt: '2026-01-01T12:00:00Z', // optional
    sender: '', // optional
    senderName: '', // optional
    starter: sdk.MailingPatchStarter.Blank, // optional
    subject: '', // optional
    subscriptionType: '', // optional
    templateKey: '', // optional
    timezoneMode: sdk.MailingPatchTimezoneMode.Tenant, // optional
    voucherBatchId: '', // optional
    idempotencyKey: '' // optional
});
```
