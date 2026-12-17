# visits.reports

## visits-reports-list

List visit reports in reach

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsReports = new sdk.VisitsReports(client);

const result = await visitsReports.visitsReportsList({
    limit: 1, // optional
    offset: 1, // optional
    order: sdk.VisitsReportsListOrder.CreatedAtAsc, // optional
    visitId: '', // optional
    state: sdk.VisitsReportsListState.Draft, // optional
    owner: '', // optional
    organizationId: '', // optional
    templateCode: '', // optional
    overdue: true // optional
});
```

## visits-reports-get

Read the report of a visit

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsReports = new sdk.VisitsReports(client);

const result = await visitsReports.visitsReportsGet({
    id: '',
    version: 1 // optional
});
```

## visits-reports-save

Save the report draft of a visit

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsReports = new sdk.VisitsReports(client);

const result = await visitsReports.visitsReportsSave({
    id: '',
    answers: {}, // optional
    clientId: '', // optional
    photos: [], // optional
    summary: '', // optional
    templateId: '', // optional
    idempotencyKey: '' // optional
});
```

## visits-reports-amend

Start a correction of a submitted report

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsReports = new sdk.VisitsReports(client);

const result = await visitsReports.visitsReportsAmend({
    id: '',
    idempotencyKey: '' // optional
});
```

## visits-reports-submit

Submit the report of a visit

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsReports = new sdk.VisitsReports(client);

const result = await visitsReports.visitsReportsSubmit({
    id: '',
    idempotencyKey: '' // optional
});
```
