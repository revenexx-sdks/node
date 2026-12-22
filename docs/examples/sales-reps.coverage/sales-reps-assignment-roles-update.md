```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsCoverage = new sdk.SalesRepsCoverage(client);

const result = await salesRepsCoverage.salesRepsAssignmentRolesUpdate({
    id: '',
    active: true, // optional
    code: 'field_sales', // optional
    description: 'Visits the customer. The rep who travels to the account.', // optional
    descriptions: {
        "de": "Besucht den Kunden.",
        "en": "Visits the customer."
    }, // optional
    isDefault: true, // optional
    isSystem: true, // optional
    labels: {
        "de": "Au\u00dfendienst",
        "en": "Field sales"
    }, // optional
    position: 1, // optional
    title: 'Field sales', // optional
    tone: sdk.AssignmentRoleUpdateRequestTone.Neutral, // optional
    idempotencyKey: '' // optional
});
```
