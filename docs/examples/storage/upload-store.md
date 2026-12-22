```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const storage = new sdk.Storage(client);

const result = await storage.uploadStore({
    fileName: '',
    sizeBytes: 1,
    altText: '', // optional
    description: '', // optional
    displayName: '', // optional
    folderId: '', // optional
    tags: [], // optional
    visibility: sdk.CreateUploadRequestVisibility.Public // optional
});
```
