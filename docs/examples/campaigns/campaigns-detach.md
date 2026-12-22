```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const campaigns = new sdk.Campaigns(client);

const result = await campaigns.campaignsDetach({
    id: '',
    adCampaignLinkId: '', // optional
    assetApp: sdk.CampaignDetachRequestAssetApp.Promotions, // optional
    assetEntity: '', // optional
    assetId: '', // optional
    formId: '', // optional
    journeyId: '', // optional
    label: '', // optional
    libraryItemId: '', // optional
    mailingId: '', // optional
    pageId: '', // optional
    promotionId: '', // optional
    idempotencyKey: '' // optional
});
```
