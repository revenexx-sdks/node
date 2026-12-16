```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const campaignsCampaigns = new sdk.CampaignsCampaigns(client);

const result = await campaignsCampaigns.campaignsCampaignsLinks({
    id: '',
    medium: '',
    url: '',
    content: '', // optional
    source: '', // optional
    term: '', // optional
    idempotencyKey: '' // optional
});
```
