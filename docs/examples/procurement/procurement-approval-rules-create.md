```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const procurement = new sdk.Procurement(client);

const result = await procurement.procurementApprovalRulesCreate({
    condition: sdk.ApprovalRuleCreateRequestCondition.Always,
    effect: sdk.ApprovalRuleCreateRequestEffect.PendingOrder,
    name: '',
    active: true, // optional
    approverContactId: '', // optional
    approverRole: '', // optional
    approverType: sdk.ApprovalRuleCreateRequestApproverType.Contact, // optional
    conditionParameters: {}, // optional
    costCenterId: '', // optional
    effectParameters: {}, // optional
    metadata: {}, // optional
    sequence: 1, // optional
    showCondition: true, // optional
    idempotencyKey: '' // optional
});
```
