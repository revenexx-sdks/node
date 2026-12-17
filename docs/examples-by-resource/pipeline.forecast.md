# pipeline.forecast

## pipeline-forecast-months

The forecast by month

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineForecast = new sdk.PipelineForecast(client);

const result = await pipelineForecast.pipelineForecastMonths({
    pipelineId: '', // optional
    from: '', // optional
    to: '', // optional
    owner: '' // optional
});
```

## pipeline-forecast-by-owner

The forecast per owner

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineForecast = new sdk.PipelineForecast(client);

const result = await pipelineForecast.pipelineForecastByOwner({
    pipelineId: '', // optional
    from: '', // optional
    to: '' // optional
});
```

## pipeline-forecast-summary

Open and weighted value by stage

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pipelineForecast = new sdk.PipelineForecast(client);

const result = await pipelineForecast.pipelineForecastSummary({
    pipelineId: '' // optional
});
```
