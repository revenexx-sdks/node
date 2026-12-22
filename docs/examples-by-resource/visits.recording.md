# visits.recording

## visits-recording-list

The recording policy

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsRecording = new sdk.VisitsRecording(client);

const result = await visitsRecording.visitsRecordingList();
```

## visits-recording-get

Read the recording policy

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsRecording = new sdk.VisitsRecording(client);

const result = await visitsRecording.visitsRecordingGet({
    id: ''
});
```

## visits-recording-update

Change the recording switches

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsRecording = new sdk.VisitsRecording(client);

const result = await visitsRecording.visitsRecordingUpdate({
    id: '',
    changedBy: '', // optional
    checkIn: sdk.RecordingPolicyUpdateCheckIn.Off, // optional
    onSwitchOff: sdk.RecordingPolicyUpdateOnSwitchOff.Keep, // optional
    recordTimes: true, // optional
    retentionDays: 1, // optional
    storeCoordinates: true, // optional
    version: 1, // optional
    idempotencyKey: '' // optional
});
```
