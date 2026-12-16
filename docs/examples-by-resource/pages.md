# pages

## pages-library-list

Search the reusable-block library

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesLibraryList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    bundles: 'hero,teaser', // optional
    text: 'hero' // optional
});
```

## pages-library-delete

Soft-delete a library item

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesLibraryDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## pages-library-get

Read one library item

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesLibraryGet({
    id: ''
});
```

## pages-library-update

Update a library item

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesLibraryUpdate({
    id: '',
    actor: {}, // optional
    bundle: 'teaser', // optional
    label: 'Newsletter teaser', // optional
    metadata: {}, // optional
    tree: {}, // optional
    idempotencyKey: '' // optional
});
```

## pages-menus-list

List navigation menus

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesMenusList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    site: sdk.PageSite.Shop // optional
});
```

## pages-menus-upsert

Create or replace a menu by key

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesMenusUpsert({
    label: 'Main navigation',
    menuKey: 'main',
    actor: {}, // optional
    items: [], // optional
    site: sdk.PageSite.Shop, // optional
    idempotencyKey: '' // optional
});
```

## pages-menus-delete

Soft-delete a menu

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesMenusDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## pages-menus-get

Read one menu by id

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesMenusGet({
    id: ''
});
```

## pages-menus-update

Update a menu's label and items

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesMenusUpdate({
    id: '',
    actor: {}, // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    createdBy: '', // optional
    deletedAt: '2026-01-01T12:00:00Z', // optional
    idBody: '', // optional
    items: [], // optional
    label: 'Main navigation', // optional
    menuKey: 'main', // optional
    metadata: {}, // optional
    purgeAt: '2026-01-01T12:00:00Z', // optional
    purgeBlockedReason: 'this record is still referenced by other records', // optional
    tenantId: '', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    site: sdk.Site.Shop, // optional
    idempotencyKey: '' // optional
});
```

## pages-pages-list

List pages

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPagesList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    bundle: 'standard', // optional
    status: sdk.PageStatus.Draft, // optional
    q: 'contact', // optional
    deleted: sdk.Deleted.Only, // optional
    site: sdk.PageSite.Shop // optional
});
```

## pages-pages-create

Create a page

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPagesCreate({
    title: 'About us',
    actor: {}, // optional
    bundle: 'standard', // optional
    hostOptions: {}, // optional
    meta: {}, // optional
    route: '/cart', // optional
    slug: 'about-us', // optional
    sourceLanguage: 'de', // optional
    templateId: '', // optional
    site: sdk.PageSite.Shop, // optional
    idempotencyKey: '' // optional
});
```

## pages-pages-bundles

List the page types in use

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPagesBundles({
    limit: 1, // optional
    offset: 1, // optional
    deleted: sdk.Deleted.Only, // optional
    site: sdk.PageSite.Shop // optional
});
```

## pages-pages-publish-source-translations

Publish the source language of live pages

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPagesPublishSourceTranslations({
    actor: {}, // optional
    dryRun: true, // optional
    idempotencyKey: '' // optional
});
```

## pages-pages-trash-empty

Empty the page trash

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPagesTrashEmpty({
    actor: {}, // optional
    idempotencyKey: '' // optional
});
```

## pages-pages-delete

Soft-delete a page

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPagesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## pages-pages-get

Read one page by id

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPagesGet({
    id: ''
});
```

## pages-pages-update

Update page metadata

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPagesUpdate({
    id: '',
    actor: {}, // optional
    analyzeIgnored: [], // optional
    bundle: 'standard', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    createdBy: '', // optional
    deletedAt: '2026-01-01T12:00:00Z', // optional
    hostOptions: {}, // optional
    idBody: '', // optional
    meta: {}, // optional
    publishedRevisionId: '', // optional
    purgeAt: '2026-01-01T12:00:00Z', // optional
    purgeBlockedReason: 'this record is still referenced by other records', // optional
    route: '/cart', // optional
    searchText: 'About us\nabout-us', // optional
    slug: 'about-us', // optional
    sourceLanguage: 'de', // optional
    status: sdk.PageStatus.Draft, // optional
    tenantId: '', // optional
    title: 'About us', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    updatedBy: '', // optional
    site: sdk.Site.Shop, // optional
    idempotencyKey: '' // optional
});
```

## pages-pages-duplicate

Duplicate a page

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPagesDuplicate({
    id: '',
    actor: {}, // optional
    slug: 'about-us-2', // optional
    title: 'About us (copy)', // optional
    idempotencyKey: '' // optional
});
```

## pages-pages-purge

Delete a page in the trash for good

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPagesPurge({
    id: '',
    actor: {}, // optional
    idempotencyKey: '' // optional
});
```

## pages-pages-restore

Restore a soft-deleted page

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPagesRestore({
    id: '',
    idempotencyKey: '' // optional
});
```

## pages-pages-revisions

List a page's publish history

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPagesRevisions({
    id: '',
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    label: 'Autumn campaign', // optional
    createdBy: '', // optional
    createdByName: '', // optional
    createdAt: '' // optional
});
```

## pages-popups-list

List pop-ups

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPopupsList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    campaignRef: '' // optional
});
```

## pages-popups-create

Create a pop-up

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPopupsCreate({
    label: 'Newsletter-Anmeldung Herbst',
    actor: {}, // optional
    campaignRef: '', // optional
    metadata: {}, // optional
    popup: {}, // optional
    tree: {}, // optional
    idempotencyKey: '' // optional
});
```

## pages-popups-update

Change a pop-up

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesPopupsUpdate({
    id: '',
    actor: {}, // optional
    campaignRef: '', // optional
    label: 'Newsletter-Anmeldung Winter', // optional
    metadata: {}, // optional
    popup: {}, // optional
    tree: {}, // optional
    idempotencyKey: '' // optional
});
```

## pages-seed

Seed a theme's default content

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesSeed({
    actor: {}, // optional
    library: [], // optional
    menus: [], // optional
    mode: sdk.PagesSeedMode.Fill, // optional
    pages: [], // optional
    settings: {}, // optional
    site: sdk.PageSite.Shop, // optional
    idempotencyKey: '' // optional
});
```

## pages-settings-site-list

List site settings

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesSettingsSiteList({
    site: sdk.PageSite.Shop // optional
});
```

## pages-settings-site-delete

Remove a site setting

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesSettingsSiteDelete({
    key: '',
    site: sdk.PageSite.Shop, // optional
    idempotencyKey: '' // optional
});
```

## pages-settings-site-get

Read one site setting

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesSettingsSiteGet({
    key: '',
    site: sdk.PageSite.Shop // optional
});
```

## pages-settings-site-put

Set a site setting

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesSettingsSitePut({
    key: '',
    value: null,
    actor: {}, // optional
    site: sdk.PageSite.Shop, // optional
    idempotencyKey: '' // optional
});
```

## pages-template-assignments-list

List template assignments

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesTemplateAssignmentsList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    resourceType: 'product', // optional
    pageSlug: 'product-detail' // optional
});
```

## pages-template-assignments-delete

Remove a template assignment

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesTemplateAssignmentsDelete({
    resourceType: '',
    resourceId: '',
    idempotencyKey: '' // optional
});
```

## pages-template-assignments-put

Assign a template page to a record

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesTemplateAssignmentsPut({
    resourceType: '',
    resourceId: '',
    pageSlug: 'product-detail',
    actor: {}, // optional
    idempotencyKey: '' // optional
});
```

## pages-templates-list

List block templates

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesTemplatesList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    label: 'Hero with two teasers', // optional
    description: 'Full-width hero followed by a two-column teaser row.', // optional
    pageBundle: 'standard', // optional
    fieldName: 'content', // optional
    isDefault: true, // optional
    isPageDefault: true, // optional
    createdBy: '', // optional
    createdAt: '', // optional
    updatedAt: '' // optional
});
```

## pages-templates-delete

Delete a template

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesTemplatesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## pages-templates-get

Read one template

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesTemplatesGet({
    id: ''
});
```

## pages-templates-patch

Patch a template

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesTemplatesPatch({
    id: '',
    actor: {}, // optional
    description: 'Full-width hero followed by a two-column teaser row.', // optional
    fieldName: 'content', // optional
    isDefault: true, // optional
    isPageDefault: true, // optional
    label: 'Hero with two teasers', // optional
    pageBundle: 'standard', // optional
    tree: [], // optional
    idempotencyKey: '' // optional
});
```

## pages-templates-update

Update a template

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesTemplatesUpdate({
    id: '',
    actor: {}, // optional
    description: 'Full-width hero followed by a two-column teaser row.', // optional
    fieldName: 'content', // optional
    isDefault: true, // optional
    isPageDefault: true, // optional
    label: 'Hero with two teasers', // optional
    pageBundle: 'standard', // optional
    tree: [], // optional
    idempotencyKey: '' // optional
});
```

## pages-vocabularies-list

List vocabularies

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesVocabulariesList();
```

## pages-vocabularies-get

Read one vocabulary

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const pages = new sdk.Pages(client);

const result = await pages.pagesVocabulariesGet({
    name: sdk.PagesVocabulariesGetName.Editstatestatuses
});
```
