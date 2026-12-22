# forms

## forms-list

List forms

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsList({
    id: '', // optional
    name: 'Contact request', // optional
    slug: 'contact', // optional
    status: sdk.FormStatus.Draft, // optional
    campaignRef: '', // optional
    leadStage: 'lead', // optional
    createdAt: '2026-01-31T09:15:00Z', // optional
    updatedAt: '2026-01-31T09:15:00Z', // optional
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc' // optional
});
```

## forms-create

Create a form

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsCreate({
    name: 'Price request',
    campaignRef: '', // optional
    definition: [{"$formkit":"text","label":"Company","name":"company","validation":"required"},{"$formkit":"email","label":"Email","name":"email","validation":"required|email"},{"$formkit":"textarea","label":"What do you need a price for?","name":"message","rows":4},{"$el":"p","children":"We answer price requests within one working day."}], // optional
    leadStage: 'lead', // optional
    metadata: {}, // optional
    settings: {}, // optional
    slug: 'price-request', // optional
    status: sdk.FormStatus.Draft, // optional
    idempotencyKey: '' // optional
});
```

## forms-blocks

Ready building blocks for a form

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsBlocks({
    subscriptionType: 'newsletter' // optional
});
```

## forms-defaults

Seed the sample contact form

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsDefaults({
    idempotencyKey: '' // optional
});
```

## forms-submissions-list

List submissions

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsSubmissionsList({
    id: '', // optional
    formId: '', // optional
    formSlug: 'contact', // optional
    source: '/contact', // optional
    status: sdk.FormSubmissionStatus.New, // optional
    contactId: '', // optional
    pageUrl: 'https://example.com/kontakt', // optional
    campaignRef: '', // optional
    leadStage: 'lead', // optional
    isPreview: true, // optional
    createdAt: '2026-01-31T09:15:00Z', // optional
    updatedAt: '2026-01-31T09:15:00Z', // optional
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc' // optional
});
```

## forms-submissions-create

Record a submission

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsSubmissionsCreate({
    data: {
        "company": "Example GmbH",
        "email": "buyer@example.com",
        "message": "Please quote 200 units of ACME-4711-BLK, delivered to Hamburg."
    },
    formId: '',
    attribution: {}, // optional
    campaignRef: '', // optional
    ip: '203.0.113.10', // optional
    locale: 'de-DE', // optional
    metadata: {}, // optional
    pageUrl: 'https://example.com/kontakt', // optional
    previewToken: '', // optional
    source: '/contact', // optional
    userAgent: 'Mozilla/5.0', // optional
    idempotencyKey: '' // optional
});
```

## forms-submissions-prune

Prune submissions past retention

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsSubmissionsPrune({
    dryRun: true, // optional
    formSlug: 'contact', // optional
    isPreview: true, // optional
    olderThanDays: 1, // optional
    status: sdk.FormSubmissionPruneRequestStatus.New, // optional
    idempotencyKey: '' // optional
});
```

## forms-submissions-delete

Delete a submission

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsSubmissionsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## forms-submissions-get

Read one submission

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsSubmissionsGet({
    id: ''
});
```

## forms-submissions-update

Update a submission

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsSubmissionsUpdate({
    id: '',
    data: {
        "company": "Example GmbH",
        "email": "buyer@example.com",
        "message": "Please quote 200 units of ACME-4711-BLK, delivered to Hamburg."
    }, // optional
    formId: '', // optional
    formSlug: 'contact', // optional
    metadata: {}, // optional
    source: '/contact', // optional
    status: sdk.FormSubmissionStatus.New, // optional
    idempotencyKey: '' // optional
});
```

## forms-summary

Read this app's part of the marketing start page

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsSummary({
    lang: sdk.Lang.De, // optional
    from: '2026-11-26', // optional
    to: '2026-12-10' // optional
});
```

## forms-vocabularies-list

List vocabularies

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsVocabulariesList();
```

## forms-vocabularies-get

Read one vocabulary

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsVocabulariesGet({
    name: sdk.FormsVocabulariesGetName.Formstatuses
});
```

## forms-delete

Delete a form

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## forms-get

Read one form

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsGet({
    id: ''
});
```

## forms-update

Update a form

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsUpdate({
    id: '',
    campaignRef: '', // optional
    definition: [{"$formkit":"text","label":"Company","name":"company","validation":"required"},{"$formkit":"email","label":"Email","name":"email","validation":"required|email"},{"$formkit":"textarea","label":"What do you need a price for?","name":"message","rows":4},{"$el":"p","children":"We answer price requests within one working day."}], // optional
    leadStage: 'lead', // optional
    metadata: {}, // optional
    name: 'Price request', // optional
    settings: {}, // optional
    slug: 'price-request', // optional
    status: sdk.FormStatus.Draft, // optional
    idempotencyKey: '' // optional
});
```

## forms-after-submit

What happens after a form is sent

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsAfterSubmit({
    id: '',
    acceptLanguage: 'de-DE' // optional
});
```

## forms-checklist

Is a form ready to publish

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsChecklist({
    id: '',
    acceptLanguage: 'de-DE' // optional
});
```

## forms-figures

What a form brought in

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsFigures({
    id: '',
    acceptLanguage: 'de-DE' // optional
});
```

## forms-preview-grant

Issue a preview grant

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsPreviewGrant({
    id: '',
    ttlHours: 72, // optional
    idempotencyKey: '' // optional
});
```

## forms-preview-grants-list

List a form's preview grants

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsPreviewGrantsList({
    id: ''
});
```

## forms-preview-grants-revoke

Revoke a preview grant

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsPreviewGrantsRevoke({
    id: '',
    grantId: '',
    idempotencyKey: '' // optional
});
```

## forms-share

How a form gets onto a page

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const forms = new sdk.Forms(client);

const result = await forms.formsShare({
    id: '',
    acceptLanguage: 'de-DE' // optional
});
```
