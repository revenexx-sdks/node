# visits.visits

## visits-visits-list

List visits in reach

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsVisits = new sdk.VisitsVisits(client);

const result = await visitsVisits.visitsVisitsList({
    limit: 1, // optional
    offset: 1, // optional
    order: sdk.VisitsVisitsListOrder.VisitDateAsc, // optional
    owner: '', // optional
    organizationId: '', // optional
    state: sdk.VisitsVisitsListState.Open, // optional
    purpose: '', // optional
    outcome: '', // optional
    appointmentId: '', // optional
    reportState: sdk.ReportState.None, // optional
    visitDate: '2026-01-01' // optional
});
```

## visits-visits-start

Start a visit, planned or unplanned

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsVisits = new sdk.VisitsVisits(client);

const result = await visitsVisits.visitsVisitsStart({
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

## visits-visits-get

Read one visit

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsVisits = new sdk.VisitsVisits(client);

const result = await visitsVisits.visitsVisitsGet({
    id: ''
});
```

## visits-visits-cancel

Cancel a visit

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsVisits = new sdk.VisitsVisits(client);

const result = await visitsVisits.visitsVisitsCancel({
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

const visitsVisits = new sdk.VisitsVisits(client);

const result = await visitsVisits.visitsCheckInsList({
    id: ''
});
```

## visits-visits-check-in

Check in or out of a visit

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsVisits = new sdk.VisitsVisits(client);

const result = await visitsVisits.visitsVisitsCheckIn({
    id: '',
    kind: sdk.VisitsVisitsCheckInKind.Arrival,
    accuracyM: 9.99, // optional
    at: '2026-01-01T12:00:00Z', // optional
    clientId: '', // optional
    latitude: 9.99, // optional
    longitude: 9.99, // optional
    idempotencyKey: '' // optional
});
```

## visits-visits-complete

Complete a visit

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsVisits = new sdk.VisitsVisits(client);

const result = await visitsVisits.visitsVisitsComplete({
    id: '',
    endedAt: '2026-01-01T12:00:00Z', // optional
    outcome: '', // optional
    idempotencyKey: '' // optional
});
```
