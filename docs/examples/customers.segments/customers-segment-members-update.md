```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customersSegments = new sdk.CustomersSegments(client);

const result = await customersSegments.customersSegmentMembersUpdate({
    id: '',
    organizationId: '', // optional
    segmentId: '', // optional
    source: sdk.SegmentMemberSource.Manual, // optional
    idempotencyKey: '' // optional
});
```
