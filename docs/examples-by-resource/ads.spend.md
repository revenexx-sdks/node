# ads.spend

## ads-spend-figures

Read the spend, clicks and conversions of an ad account per day

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsSpend = new sdk.AdsSpend(client);

const result = await adsSpend.adsSpendFigures({
    id: ''
});
```

## ads-spend-campaigns

Read the ad spend of several campaigns

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsSpend = new sdk.AdsSpend(client);

const result = await adsSpend.adsSpendCampaigns({
    campaignIds: '',
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});
```

## ads-spend-roas

Read the return on ad spend of a campaign

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsSpend = new sdk.AdsSpend(client);

const result = await adsSpend.adsSpendRoas({
    campaignId: '',
    model: sdk.AdsSpendRoasModel.FirstTouch // optional
});
```

## ads-spend-campaign

Read a campaign's ad spend per platform

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsSpend = new sdk.AdsSpend(client);

const result = await adsSpend.adsSpendCampaign({
    campaignId: '',
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});
```

## ads-spend-list

List imported daily ad spend

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsSpend = new sdk.AdsSpend(client);

const result = await adsSpend.adsSpendList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    adAccountId: '', // optional
    externalCampaignId: '', // optional
    linkId: '', // optional
    campaignId: '', // optional
    platform: '', // optional
    spendDate: '', // optional
    currency: '', // optional
    impressions: '', // optional
    clicks: '', // optional
    bookingState: '', // optional
    bookingError: '' // optional
});
```

## ads-spend-import

Import daily ad spend per ad campaign

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsSpend = new sdk.AdsSpend(client);

const result = await adsSpend.adsSpendImport({
    rows: [],
    idempotencyKey: '' // optional
});
```

## ads-spend-get

Read one day of ad spend

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsSpend = new sdk.AdsSpend(client);

const result = await adsSpend.adsSpendGet({
    id: ''
});
```

## ads-spend-summary

Read this app's part of the marketing start page

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const adsSpend = new sdk.AdsSpend(client);

const result = await adsSpend.adsSpendSummary({
    lang: sdk.Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});
```
