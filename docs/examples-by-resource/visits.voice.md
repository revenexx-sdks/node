# visits.voice

## visits-voice-transcribe

Turn a dictated summary into a report draft

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsVoice = new sdk.VisitsVoice(client);

const result = await visitsVoice.visitsVoiceTranscribe({
    audio: '',
    mimeType: '',
    visitId: '',
    language: '', // optional
    idempotencyKey: '' // optional
});
```
