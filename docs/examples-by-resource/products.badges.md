# products.badges

## products-badge-assignments-list

List label assignments

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgeAssignmentsList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    productId: '', // optional
    badgeId: '', // optional
    source: 'promotions', // optional
    sourceRef: 'PROMO-2026-XMAS', // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    whileInStock: true, // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z' // optional
});
```

## products-badge-assignments-create

Create label assignment

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgeAssignmentsCreate({
    badgeId: '',
    productId: '',
    source: 'promotions', // optional
    sourceRef: 'PROMO-2026-XMAS', // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    whileInStock: false, // optional
    idempotencyKey: '' // optional
});
```

## products-badge-assignments-delete

Delete label assignment

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgeAssignmentsDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## products-badge-assignments-get

Get label assignment

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgeAssignmentsGet({
    id: ''
});
```

## products-badge-assignments-update

Update label assignment

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgeAssignmentsUpdate({
    id: '',
    badgeId: '', // optional
    productId: '', // optional
    source: 'promotions', // optional
    sourceRef: 'PROMO-2026-XMAS', // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    whileInStock: false, // optional
    idempotencyKey: '' // optional
});
```

## products-badges-list

List labels

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgesList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    code: 'sale', // optional
    labels: '{}', // optional
    tone: sdk.ProductsBadgesListTone.Sale, // optional
    icon: 'tag-price-linear', // optional
    priority: 1, // optional
    rules: '{}', // optional
    ruleMatch: sdk.RuleMatch.All, // optional
    active: true, // optional
    externalId: 'SALE', // optional
    externalRefs: '{}', // optional
    metadata: '{}', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z' // optional
});
```

## products-badges-create

Create label

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgesCreate({
    code: 'sale',
    active: true, // optional
    externalId: 'SALE', // optional
    externalRefs: {
        "entitys": "4711",
        "gtin": "4012345000009"
    }, // optional
    icon: 'tag-price-linear', // optional
    labels: {
        "de": "Aktion",
        "en": "Promotion"
    }, // optional
    metadata: {
        "do_not_export": true,
        "sync_owner": "erp-nightly"
    }, // optional
    priority: 10, // optional
    ruleMatch: sdk.BadgesRuleMatch.All, // optional
    rules: {
        "conditions": [
            {
                "field": "attribute:sale_flag",
                "operator": "eq",
                "value": true
            },
            {
                "field": "in_stock",
                "operator": "eq",
                "value": true
            }
        ]
    }, // optional
    tone: sdk.BadgesTone.Sale, // optional
    idempotencyKey: '' // optional
});
```

## products-badges-recompute

Work out every label again

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgesRecompute({
    cursor: '', // optional
    idempotencyKey: '' // optional
});
```

## products-badges-resolve

Read the labels of many products

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgesResolve({
    locale: 'de', // optional
    productIds: [], // optional
    skus: [], // optional
    idempotencyKey: '' // optional
});
```

## products-badges-delete

Delete label

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgesDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## products-badges-get

Get label

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgesGet({
    id: ''
});
```

## products-badges-update

Update label

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgesUpdate({
    id: '',
    active: true, // optional
    code: 'sale', // optional
    externalId: 'SALE', // optional
    externalRefs: {
        "entitys": "4711",
        "gtin": "4012345000009"
    }, // optional
    icon: 'tag-price-linear', // optional
    labels: {
        "de": "Aktion",
        "en": "Promotion"
    }, // optional
    metadata: {
        "do_not_export": true,
        "sync_owner": "erp-nightly"
    }, // optional
    priority: 10, // optional
    ruleMatch: sdk.BadgesRuleMatch.All, // optional
    rules: {
        "conditions": [
            {
                "field": "attribute:sale_flag",
                "operator": "eq",
                "value": true
            },
            {
                "field": "in_stock",
                "operator": "eq",
                "value": true
            }
        ]
    }, // optional
    tone: sdk.BadgesTone.Sale, // optional
    idempotencyKey: '' // optional
});
```

## products-badges-assign

Put a label on products

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgesAssign({
    id: '',
    productIds: [], // optional
    replace: true, // optional
    skus: [], // optional
    source: 'promotions', // optional
    sourceRef: 'PROMO-2026-XMAS', // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    whileInStock: true, // optional
    idempotencyKey: '' // optional
});
```

## products-badges-rules-preview

Preview a label rule

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgesRulesPreview({
    id: '',
    conditions: [],
    ruleMatch: sdk.BadgeRuleMatch.All, // optional
    idempotencyKey: '' // optional
});
```

## products-badges-unassign

Take a label back from products

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsBadgesUnassign({
    id: '',
    productIds: [], // optional
    skus: [], // optional
    source: 'promotions', // optional
    sourceRef: 'PROMO-2026-XMAS', // optional
    idempotencyKey: '' // optional
});
```

## products-product-badges-list

List product labels

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsProductBadgesList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    productId: '', // optional
    badgeId: '', // optional
    position: 1, // optional
    source: sdk.ProductsProductBadgesListSource.Rule, // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z' // optional
});
```

## products-product-badges-get

Get product label

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const productsBadges = new sdk.ProductsBadges(client);

const result = await productsBadges.productsProductBadgesGet({
    id: ''
});
```
