# visits.calendar

## visits-calendar-accounts

The Microsoft 365 calendar account

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsCalendar = new sdk.VisitsCalendar(client);

const result = await visitsCalendar.visitsCalendarAccounts();
```

## visits-calendar-connect

Connect Microsoft 365 and prove the restriction

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsCalendar = new sdk.VisitsCalendar(client);

const result = await visitsCalendar.visitsCalendarConnect({
    groupId: '',
    insideMailbox: '',
    outsideMailbox: '',
    connectionId: '', // optional
    groupName: '', // optional
    idempotencyKey: '' // optional
});
```

## visits-calendar-disconnect

Stop calendar sync

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsCalendar = new sdk.VisitsCalendar(client);

const result = await visitsCalendar.visitsCalendarDisconnect({
    id: '',
    idempotencyKey: '' // optional
});
```

## visits-calendar-verify

Prove the restriction again

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsCalendar = new sdk.VisitsCalendar(client);

const result = await visitsCalendar.visitsCalendarVerify({
    id: '',
    idempotencyKey: '' // optional
});
```

## visits-calendar-busy

The caller's busy times

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsCalendar = new sdk.VisitsCalendar(client);

const result = await visitsCalendar.visitsCalendarBusy({
    from: '2026-01-01T12:00:00Z', // optional
    to: '2026-01-01T12:00:00Z' // optional
});
```
