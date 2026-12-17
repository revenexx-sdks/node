# documents.catalogs

## documents-catalog-profiles-list

List the catalogue profiles

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogProfilesList();
```

## documents-catalog-profiles-create

Add a catalogue profile

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogProfilesCreate({
    patterns: ["### ### ##"],
    title: 'Standardkataloge',
    isDefault: true, // optional
    idempotencyKey: '' // optional
});
```

## documents-catalog-profiles-delete

Delete a catalogue profile

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogProfilesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## documents-catalog-profiles-update

Edit a catalogue profile

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogProfilesUpdate({
    id: '',
    isDefault: true, // optional
    patterns: ["### ### ##"], // optional
    title: 'Standardkataloge', // optional
    idempotencyKey: '' // optional
});
```

## documents-catalogs-list

List the catalogues

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsList({
    slug: 'sortimentskatalog', // optional
    section: 'Hauptkataloge', // optional
    audience: sdk.Audience.Customer, // optional
    trashed: sdk.CatalogTrashedMode.Exclude, // optional
    limit: 50, // optional
    offset: 0 // optional
});
```

## documents-catalogs-create

Create a catalogue

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsCreate({
    title: 'Sortimentskatalog 2027',
    access: sdk.CatalogAccess.Public, // optional
    active: true, // optional
    customerGroups: ["elektrohandwerk"], // optional
    description: 'Das ganze Sortiment auf 596 Seiten', // optional
    metadata: {
        "campaign": "winter"
    }, // optional
    position: 10, // optional
    printOrderSku: '99900000', // optional
    profileId: '', // optional
    section: 'Hauptkataloge', // optional
    slug: 'sortimentskatalog', // optional
    validFrom: '2026-11-01', // optional
    validUntil: '2026-12-26', // optional
    idempotencyKey: '' // optional
});
```

## documents-catalogs-by-sku

Find the catalogues an article is printed in

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsBySku({
    sku: '08834500',
    audience: sdk.Audience.Customer // optional
});
```

## documents-catalogs-empty-trash

Delete every catalogue in the trash for good

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsEmptyTrash({
    data: {},
    idempotencyKey: '' // optional
});
```

## documents-catalogs-purge

Delete for good the catalogues that outlived the trash retention

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsPurge({
    data: {},
    idempotencyKey: '' // optional
});
```

## documents-catalogs-delete

Move a catalogue to the trash, or delete a trashed one for good

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## documents-catalogs-get

Read one catalogue

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsGet({
    id: '',
    audience: sdk.Audience.Customer // optional
});
```

## documents-catalogs-update

Edit a catalogue

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsUpdate({
    id: '',
    access: sdk.CatalogAccess.Public, // optional
    active: true, // optional
    customerGroups: ["elektrohandwerk"], // optional
    description: 'Das ganze Sortiment auf 596 Seiten', // optional
    metadata: {
        "campaign": "winter"
    }, // optional
    position: 10, // optional
    printOrderSku: '99900000', // optional
    profileId: '', // optional
    section: 'Hauptkataloge', // optional
    slug: 'sortimentskatalog', // optional
    title: 'Sortimentskatalog 2027', // optional
    validFrom: '2026-11-01', // optional
    validUntil: '2026-12-26', // optional
    idempotencyKey: '' // optional
});
```

## documents-catalogs-link

Get the address a viewer reads a catalogue from

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsLink({
    id: '',
    audience: sdk.Audience.Customer, // optional
    versionId: '', // optional
    idempotencyKey: '' // optional
});
```

## documents-catalogs-marks

Read the articles on pages of a catalogue

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsMarks({
    id: '',
    pages: '50-51',
    audience: sdk.Audience.Customer // optional
});
```

## documents-catalogs-restore

Take a catalogue back out of the trash

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsRestore({
    id: '',
    idempotencyKey: '' // optional
});
```

## documents-catalog-versions-list

List the versions of a catalogue

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogVersionsList({
    id: ''
});
```

## documents-catalog-versions-create

Add a file to a catalogue as its next version

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogVersionsCreate({
    id: '',
    storageAssetId: 'ast_01K7Q2M4X8V6',
    idempotencyKey: '' // optional
});
```

## documents-catalog-pages-list

List what was found on the pages of a version

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogPagesList({
    id: '',
    versionId: ''
});
```

## documents-catalog-pages-get

Read every mark on one page of a version

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogPagesGet({
    id: '',
    versionId: '',
    page: 50
});
```

## documents-catalog-pages-update

Correct the marks on one page of a version

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogPagesUpdate({
    id: '',
    versionId: '',
    page: 50,
    marks: [],
    idempotencyKey: '' // optional
});
```

## documents-catalog-versions-publish

Publish a version of a catalogue

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogVersionsPublish({
    id: '',
    versionId: '',
    data: {},
    idempotencyKey: '' // optional
});
```

## documents-catalog-versions-recognize

Look for the article numbers in a version again

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsCatalogs = new sdk.DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogVersionsRecognize({
    id: '',
    versionId: '',
    data: {},
    idempotencyKey: '' // optional
});
```
