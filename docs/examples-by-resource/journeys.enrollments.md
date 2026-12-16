# journeys.enrollments

## journeys-enrollments-list

List enrollments

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const journeysEnrollments = new sdk.JourneysEnrollments(client);

const result = await journeysEnrollments.journeysEnrollmentsList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    journeyId: '', // optional
    version: '', // optional
    journeyVersionId: '', // optional
    contactId: '', // optional
    organizationId: '', // optional
    email: '', // optional
    phone: '', // optional
    locale: '', // optional
    market: '', // optional
    currentStep: '', // optional
    state: '', // optional
    exitReason: '', // optional
    triggerEventId: '' // optional
});
```

## journeys-enrollments-get

Read one enrollment

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const journeysEnrollments = new sdk.JourneysEnrollments(client);

const result = await journeysEnrollments.journeysEnrollmentsGet({
    id: ''
});
```

## journeys-enrollments-exit

Take a person out of a journey

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const journeysEnrollments = new sdk.JourneysEnrollments(client);

const result = await journeysEnrollments.journeysEnrollmentsExit({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});
```
