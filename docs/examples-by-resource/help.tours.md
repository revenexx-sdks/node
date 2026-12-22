# help.tours

## help-tours-steps-list

List steps

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursStepsList({
    tourId: '', // optional
    anchor: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```

## help-tours-steps-create

Create a step

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursStepsCreate({
    anchor: '',
    title: {},
    tourId: '',
    advance: sdk.HelpStepWriteAdvance.Next, // optional
    body: {}, // optional
    path: '', // optional
    placement: sdk.HelpStepWritePlacement.Auto, // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});
```

## help-tours-steps-delete

Delete a step

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursStepsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## help-tours-steps-get

Read one step

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursStepsGet({
    id: ''
});
```

## help-tours-steps-update

Change a step

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursStepsUpdate({
    id: '',
    advance: sdk.HelpStepChangeAdvance.Next, // optional
    anchor: '', // optional
    body: {}, // optional
    path: '', // optional
    placement: sdk.HelpStepChangePlacement.Auto, // optional
    position: 1, // optional
    title: {}, // optional
    tourId: '', // optional
    idempotencyKey: '' // optional
});
```

## help-tours-list

List tours

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursList({
    surface: sdk.HelpSurface.Shop, // optional
    status: sdk.HelpStatus.Draft, // optional
    audience: sdk.HelpAudience.Everyone, // optional
    key: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});
```

## help-tours-create

Create a tour

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursCreate({
    key: '',
    title: {},
    audience: sdk.HelpTourWriteAudience.Everyone, // optional
    durationSeconds: 1, // optional
    pages: [], // optional
    position: 1, // optional
    startPath: '', // optional
    summary: {}, // optional
    surface: sdk.HelpTourWriteSurface.Shop, // optional
    idempotencyKey: '' // optional
});
```

## help-tours-delete

Delete a tour

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## help-tours-get

Read one tour

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursGet({
    id: ''
});
```

## help-tours-update

Change a tour

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursUpdate({
    id: '',
    audience: sdk.HelpTourChangeAudience.Everyone, // optional
    durationSeconds: 1, // optional
    key: '', // optional
    pages: [], // optional
    position: 1, // optional
    startPath: '', // optional
    summary: {}, // optional
    surface: sdk.HelpTourChangeSurface.Shop, // optional
    title: {}, // optional
    idempotencyKey: '' // optional
});
```

## help-tours-archive

Archive a tour

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursArchive({
    id: '',
    idempotencyKey: '' // optional
});
```

## help-tours-figures

Read the figures of a tour

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursFigures({
    id: '',
    lang: '' // optional
});
```

## help-tours-preview

Open a tour as a preview

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursPreview({
    id: '',
    idempotencyKey: '' // optional
});
```

## help-tours-publish

Publish a tour

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursPublish({
    id: '',
    idempotencyKey: '' // optional
});
```

## help-tours-readiness

Check whether a tour can go live

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpTours = new sdk.HelpTours(client);

const result = await helpTours.helpToursReadiness({
    id: '',
    lang: '' // optional
});
```
