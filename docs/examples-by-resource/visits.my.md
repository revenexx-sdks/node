# visits.my

## visits-agenda-day

The caller's agenda for a day

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsMy = new sdk.VisitsMy(client);

const result = await visitsMy.visitsAgendaDay({
    date: '2026-01-01' // optional
});
```

## visits-my-recording

What is recorded about me

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsMy = new sdk.VisitsMy(client);

const result = await visitsMy.visitsMyRecording();
```
