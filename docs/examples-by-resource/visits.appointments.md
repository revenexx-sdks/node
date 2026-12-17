# visits.appointments

## visits-appointments-list

List appointments in reach

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsAppointments = new sdk.VisitsAppointments(client);

const result = await visitsAppointments.visitsAppointmentsList({
    limit: 1, // optional
    offset: 1, // optional
    order: sdk.VisitsAppointmentsListOrder.StartsAtAsc, // optional
    owner: '', // optional
    organizationId: '', // optional
    state: sdk.VisitsAppointmentsListState.Planned, // optional
    kind: sdk.VisitsAppointmentsListKind.Visit, // optional
    reassign: true, // optional
    visitId: '', // optional
    calendarState: '', // optional
    from: '2026-01-01T12:00:00Z', // optional
    to: '2026-01-01T12:00:00Z' // optional
});
```

## visits-appointments-create

Plan an appointment with a customer

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsAppointments = new sdk.VisitsAppointments(client);

const result = await visitsAppointments.visitsAppointmentsCreate({
    organizationId: '',
    startsAt: '2026-01-01T12:00:00Z',
    city: '', // optional
    clientId: '', // optional
    contactId: '', // optional
    contactName: '', // optional
    endsAt: '2026-01-01T12:00:00Z', // optional
    kind: sdk.VisitsAppointmentsListKind.Visit, // optional
    note: '', // optional
    owner: '', // optional
    placeLatitude: 9.99, // optional
    placeLongitude: 9.99, // optional
    street: '', // optional
    title: '', // optional
    idempotencyKey: '' // optional
});
```

## visits-appointments-get

Read one appointment

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsAppointments = new sdk.VisitsAppointments(client);

const result = await visitsAppointments.visitsAppointmentsGet({
    id: ''
});
```

## visits-appointments-update

Change, confirm or mark an appointment missed

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsAppointments = new sdk.VisitsAppointments(client);

const result = await visitsAppointments.visitsAppointmentsUpdate({
    id: '',
    city: '', // optional
    clientId: '', // optional
    contactId: '', // optional
    contactName: '', // optional
    endsAt: '2026-01-01T12:00:00Z', // optional
    kind: sdk.VisitsAppointmentsListKind.Visit, // optional
    note: '', // optional
    organizationId: '', // optional
    owner: '', // optional
    placeLatitude: 9.99, // optional
    placeLongitude: 9.99, // optional
    startsAt: '2026-01-01T12:00:00Z', // optional
    state: sdk.VisitsAppointmentsUpdateState.Planned, // optional
    street: '', // optional
    title: '', // optional
    version: 1, // optional
    idempotencyKey: '' // optional
});
```

## visits-appointments-cancel

Cancel an appointment

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsAppointments = new sdk.VisitsAppointments(client);

const result = await visitsAppointments.visitsAppointmentsCancel({
    id: '',
    reason: '', // optional
    idempotencyKey: '' // optional
});
```

## visits-planner-range

The planner range for the Cockpit week grid

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsAppointments = new sdk.VisitsAppointments(client);

const result = await visitsAppointments.visitsPlannerRange({
    from: '2026-01-01', // optional
    to: '2026-01-01', // optional
    owner: '' // optional
});
```
