# documents.register

## documents-documents-list

List the documents filed against a transaction

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsRegister = new sdk.DocumentsRegister(client);

const result = await documentsRegister.documentsDocumentsList({
    id: '', // optional
    entityType: 'order', // optional
    entityId: '', // optional
    organizationId: '', // optional
    kind: 'invoice', // optional
    number: 'RE-2026-004711', // optional
    source: sdk.DocumentsDocumentsListSource.Storage, // optional
    storageAssetId: 'ast_8f2b1c4d9e', // optional
    deliveryPath: 'documents/2026/09/RE-2026-004711.pdf', // optional
    externalUrl: 'https://files.example.test/ls/LS-2026-008812.pdf', // optional
    filename: 'RE-2026-004711.pdf', // optional
    contentType: 'application/pdf', // optional
    byteSize: 148213, // optional
    issuedAt: '2026-09-28', // optional
    dueDate: '2026-09-28', // optional
    totalAmount: 1284.5, // optional
    currency: 'EUR', // optional
    visibility: sdk.Visibility.Internal, // optional
    externalId: 'BC-INV-000412', // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    deletedAt: '2026-01-01T12:00:00Z', // optional
    deletedBy: 'ops@example.test', // optional
    deletedById: '', // optional
    trashBatch: '', // optional
    purgeAt: '2026-01-01T12:00:00Z', // optional
    purgeBlockedReason: '', // optional
    trashed: sdk.DocumentTrashedMode.Exclude, // optional
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc' // optional
});
```

## documents-documents-create

Record a document, or update the one its source already filed

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsRegister = new sdk.DocumentsRegister(client);

const result = await documentsRegister.documentsDocumentsCreate({
    entityId: '',
    entityType: 'order',
    filename: 'RE-2026-004711.pdf',
    kind: 'invoice',
    byteSize: 148213, // optional
    contentType: 'application/pdf', // optional
    currency: 'EUR', // optional
    deliveryPath: 'documents/2026/09/RE-2026-004711.pdf', // optional
    dueDate: '2026-10-28', // optional
    externalId: 'BC-INV-000412', // optional
    externalRefs: {
        "archive": "ARC-2026-99817",
        "business-central": "BC-INV-000412"
    }, // optional
    externalUrl: 'https://files.example.test/ls/LS-2026-008812.pdf', // optional
    issuedAt: '2026-09-28', // optional
    metadata: {
        "erp_series": "RE"
    }, // optional
    number: 'RE-2026-004711', // optional
    organizationId: '', // optional
    source: sdk.DocumentSource.Storage, // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "Belegart": "Rechnung"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-09-28T05:45:00.000Z', // optional
    storageAssetId: 'ast_8f2b1c4d9e', // optional
    totalAmount: 1284.5, // optional
    visibility: sdk.DocumentVisibility.Customer, // optional
    idempotencyKey: '' // optional
});
```

## documents-documents-empty-trash

Delete every document in the trash for good

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsRegister = new sdk.DocumentsRegister(client);

const result = await documentsRegister.documentsDocumentsEmptyTrash({
    data: {},
    idempotencyKey: '' // optional
});
```

## documents-documents-purge

Delete for good what outlived the trash retention

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsRegister = new sdk.DocumentsRegister(client);

const result = await documentsRegister.documentsDocumentsPurge({
    data: {},
    idempotencyKey: '' // optional
});
```

## documents-documents-delete

Move one document to the trash, or delete a trashed one for good

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsRegister = new sdk.DocumentsRegister(client);

const result = await documentsRegister.documentsDocumentsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## documents-documents-get

Read one document

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsRegister = new sdk.DocumentsRegister(client);

const result = await documentsRegister.documentsDocumentsGet({
    id: ''
});
```

## documents-documents-update

Edit one document

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsRegister = new sdk.DocumentsRegister(client);

const result = await documentsRegister.documentsDocumentsUpdate({
    id: '',
    byteSize: 148213, // optional
    contentType: 'application/pdf', // optional
    currency: 'EUR', // optional
    deliveryPath: 'documents/2026/09/RE-2026-004711.pdf', // optional
    dueDate: '2026-10-28', // optional
    entityId: '', // optional
    entityType: 'order', // optional
    externalId: 'BC-INV-000412', // optional
    externalRefs: {
        "archive": "ARC-2026-99817",
        "business-central": "BC-INV-000412"
    }, // optional
    externalUrl: 'https://files.example.test/ls/LS-2026-008812.pdf', // optional
    filename: 'RE-2026-004711.pdf', // optional
    issuedAt: '2026-09-28', // optional
    kind: 'invoice', // optional
    metadata: {
        "erp_series": "RE"
    }, // optional
    number: 'RE-2026-004711', // optional
    organizationId: '', // optional
    source: sdk.DocumentSource.Storage, // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "Belegart": "Rechnung"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-09-28T05:45:00.000Z', // optional
    storageAssetId: 'ast_8f2b1c4d9e', // optional
    totalAmount: 1284.5, // optional
    visibility: sdk.DocumentVisibility.Customer, // optional
    idempotencyKey: '' // optional
});
```

## documents-documents-link

Mint a short-lived link to one document's bytes

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsRegister = new sdk.DocumentsRegister(client);

const result = await documentsRegister.documentsDocumentsLink({
    id: '',
    idempotencyKey: '' // optional
});
```

## documents-documents-restore

Take one document back out of the trash

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const documentsRegister = new sdk.DocumentsRegister(client);

const result = await documentsRegister.documentsDocumentsRestore({
    id: '',
    idempotencyKey: '' // optional
});
```
