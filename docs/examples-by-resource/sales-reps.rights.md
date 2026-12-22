# sales-reps.rights

## sales-reps-principal-holders

Who holds a permission key with a scope that covers one customer

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsPrincipalHolders({
    permission: '',
    organizationId: ''
});
```

## sales-reps-principal-membership

Which customers a sales user's own or team scope covers, for the gateway

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsPrincipalMembership({
    dimension: 'customers',
    repCode: 'VK-04711',
    scope: sdk.SalesUserMembershipScope.Own,
    idempotencyKey: '' // optional
});
```

## sales-reps-roles-list

List the roles this tenant gives its sales users

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsRolesList({
    id: '', // optional
    key: 'field_sales', // optional
    title: 'Field sales', // optional
    description: 'Looks after their own customers. Gives up to 10 % discount.', // optional
    scope: sdk.SalesRepsRolesListScope.Own, // optional
    active: true, // optional
    isSystem: true, // optional
    position: 1, // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc' // optional
});
```

## sales-reps-roles-create

Add one role

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsRolesCreate({
    title: 'Field sales',
    active: true, // optional
    description: 'Looks after their own customers. Gives up to 10 % discount.', // optional
    descriptions: {
        "de": "Betreut die eigenen Kunden.",
        "en": "Looks after their own customers."
    }, // optional
    key: 'field_sales', // optional
    labels: {
        "de": "Au\u00dfendienst",
        "en": "Field sales"
    }, // optional
    limits: {
        "discount_percent": 10
    }, // optional
    permissions: [], // optional
    position: 1, // optional
    scope: sdk.SalesRoleCreateRequestScope.Own, // optional
    idempotencyKey: '' // optional
});
```

## sales-reps-roles-defaults

Seed the four built-in roles

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsRolesDefaults({
    data: {},
    idempotencyKey: '' // optional
});
```

## sales-reps-roles-delete

Remove one role nobody holds

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsRolesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## sales-reps-roles-get

Read one role

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsRolesGet({
    id: ''
});
```

## sales-reps-roles-update

Change one role's rights, words or order, or switch it off

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsRolesUpdate({
    id: '',
    active: true, // optional
    description: 'Looks after their own customers. Gives up to 10 % discount.', // optional
    descriptions: {
        "de": "Betreut die eigenen Kunden.",
        "en": "Looks after their own customers."
    }, // optional
    key: 'field_sales', // optional
    labels: {
        "de": "Au\u00dfendienst",
        "en": "Field sales"
    }, // optional
    limits: {
        "discount_percent": 10
    }, // optional
    permissions: [], // optional
    position: 1, // optional
    scope: sdk.SalesRoleUpdateRequestScope.Own, // optional
    title: 'Field sales', // optional
    idempotencyKey: '' // optional
});
```

## sales-reps-roles-copy

Add a role that starts with this one's rights

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsRolesCopy({
    id: '',
    title: 'Field sales',
    key: 'field_sales', // optional
    idempotencyKey: '' // optional
});
```

## sales-reps-roles-permissions

Replace a role's whole key set

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsRolesPermissions({
    id: '',
    permissions: [],
    idempotencyKey: '' // optional
});
```

## sales-reps-teams-list

List the teams of sales users

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsTeamsList({
    id: '', // optional
    code: 'NORD', // optional
    name: 'Sales North', // optional
    description: 'Field and inside sales for the northern postcodes.', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc' // optional
});
```

## sales-reps-teams-create

Add one team

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsTeamsCreate({
    code: 'NORD',
    name: 'Sales North',
    description: 'Field and inside sales for the northern postcodes.', // optional
    idempotencyKey: '' // optional
});
```

## sales-reps-teams-delete

Remove one team nobody belongs to

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsTeamsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## sales-reps-teams-get

Read one team

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsTeamsGet({
    id: ''
});
```

## sales-reps-teams-update

Rename one team

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsRights = new sdk.SalesRepsRights(client);

const result = await salesRepsRights.salesRepsTeamsUpdate({
    id: '',
    code: 'NORD', // optional
    description: 'Field and inside sales for the northern postcodes.', // optional
    name: 'Sales North', // optional
    idempotencyKey: '' // optional
});
```
