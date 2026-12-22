# visits

## visits-list

List visits in reach

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visits = new sdk.Visits(client);

const result = await visits.visitsList({
    limit: 1, // optional
    offset: 1, // optional
    order: sdk.VisitsListOrder.VisitDateAsc, // optional
    owner: '', // optional
    organizationId: '', // optional
    state: sdk.VisitsListState.Open, // optional
    purpose: '', // optional
    outcome: '', // optional
    appointmentId: '', // optional
    reportState: sdk.VisitsListReportState.None, // optional
    visitDate: '2026-01-01' // optional
});
```

## visits-start

Start a visit, planned or unplanned

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visits = new sdk.Visits(client);

const result = await visits.visitsStart({
    contacts: [],
    purpose: '',
    appointmentId: '', // optional
    clientId: '', // optional
    organizationId: '', // optional
    owner: '', // optional
    placeLatitude: 9.99, // optional
    placeLongitude: 9.99, // optional
    startedAt: '2026-01-01T12:00:00Z', // optional
    visitDate: '2026-01-01', // optional
    idempotencyKey: '' // optional
});
```

## visits-get

Read one visit

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visits = new sdk.Visits(client);

const result = await visits.visitsGet({
    id: ''
});
```

## visits-cancel

Cancel a visit

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visits = new sdk.Visits(client);

const result = await visits.visitsCancel({
    id: '',
    reason: '', // optional
    idempotencyKey: '' // optional
});
```

## visits-check-ins-list

Read the check-ins of a visit

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visits = new sdk.Visits(client);

const result = await visits.visitsCheckInsList({
    id: ''
});
```

## visits-check-in

Check in or out of a visit

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visits = new sdk.Visits(client);

const result = await visits.visitsCheckIn({
    id: '',
    kind: sdk.VisitsCheckInKind.Arrival,
    accuracyM: 9.99, // optional
    at: '2026-01-01T12:00:00Z', // optional
    clientId: '', // optional
    latitude: 9.99, // optional
    longitude: 9.99, // optional
    idempotencyKey: '' // optional
});
```

## visits-complete

Complete a visit

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visits = new sdk.Visits(client);

const result = await visits.visitsComplete({
    id: '',
    endedAt: '2026-01-01T12:00:00Z', // optional
    outcome: '', // optional
    idempotencyKey: '' // optional
});
```
