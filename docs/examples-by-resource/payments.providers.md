# payments.providers

## payments-logos-get

Serve a provider logo

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const paymentsProviders = new sdk.PaymentsProviders(client);

const result = await paymentsProviders.paymentsLogosGet({
    slug: 'stripe',
    variant: sdk.PaymentsLogosGetVariant.Logo // optional
});
```

## payments-providers-list

List PSP configurations

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const paymentsProviders = new sdk.PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    provider: 'stripe', // optional
    enabled: true, // optional
    testMode: true // optional
});
```

## payments-providers-create

Create a PSP configuration

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const paymentsProviders = new sdk.PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersCreate({
    provider: 'stripe',
    checkoutMode: sdk.PaymentCheckoutMode.Embedded, // optional
    credentials: {}, // optional
    enabled: true, // optional
    name: 'Stripe', // optional
    options: {
        "capture_method": "automatic",
        "logo_url": "https:\/\/apps.example.com\/payments\/logos\/stripe",
        "three_ds": false
    }, // optional
    publicKey: '', // optional
    testMode: true, // optional
    webhookSecret: '', // optional
    idempotencyKey: '' // optional
});
```

## payments-providers-catalog

List the PSPs that can be configured

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const paymentsProviders = new sdk.PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersCatalog();
```

## payments-providers-delete

Delete a PSP configuration

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const paymentsProviders = new sdk.PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersDelete({
    id: '',
    idempotencyKey: '' // optional
});
```

## payments-providers-get

Read one PSP configuration

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const paymentsProviders = new sdk.PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersGet({
    id: ''
});
```

## payments-providers-update

Update a PSP configuration

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const paymentsProviders = new sdk.PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersUpdate({
    id: '',
    checkoutMode: sdk.PaymentCheckoutMode.Embedded, // optional
    credentials: {}, // optional
    enabled: true, // optional
    name: 'Stripe', // optional
    options: {
        "capture_method": "automatic",
        "logo_url": "https:\/\/apps.example.com\/payments\/logos\/stripe",
        "three_ds": false
    }, // optional
    provider: 'stripe', // optional
    publicKey: '', // optional
    testMode: true, // optional
    webhookSecret: '', // optional
    idempotencyKey: '' // optional
});
```

## payments-providers-check

Check a PSP configuration's credentials

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const paymentsProviders = new sdk.PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersCheck({
    id: '',
    idempotencyKey: '' // optional
});
```
