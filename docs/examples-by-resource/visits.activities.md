# visits.activities

## visits-activities-list

List activities in reach

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsActivities = new sdk.VisitsActivities(client);

const result = await visitsActivities.visitsActivitiesList({
    limit: 1, // optional
    offset: 1, // optional
    order: sdk.VisitsActivitiesListOrder.OccurredAtAsc, // optional
    organizationId: '', // optional
    contactId: '', // optional
    owner: '', // optional
    kind: sdk.VisitsActivitiesListKind.Note, // optional
    from: '2026-01-01T12:00:00Z', // optional
    to: '2026-01-01T12:00:00Z' // optional
});
```

## visits-activities-create

Log a note or a call for a customer

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsActivities = new sdk.VisitsActivities(client);

const result = await visitsActivities.visitsActivitiesCreate({
    kind: sdk.VisitsActivitiesListKind.Note,
    organizationId: '',
    text: '',
    clientId: '', // optional
    contactId: '', // optional
    contactName: '', // optional
    followUp: {}, // optional
    occurredAt: '2026-01-01T12:00:00Z', // optional
    owner: '', // optional
    idempotencyKey: '' // optional
});
```

## visits-activities-get

Read one activity

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsActivities = new sdk.VisitsActivities(client);

const result = await visitsActivities.visitsActivitiesGet({
    id: ''
});
```
