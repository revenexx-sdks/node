# customers

## customers-auth-handoff

Sign a buyer in for a trusted app

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthHandoff({
    handoffKey: '',
    actingRep: 'REP-01', // optional
    contactId: '', // optional
    email: 'einkauf@example.com', // optional
    impersonationId: '', // optional
    idempotencyKey: '' // optional
});
```

## customers-auth-login

Create a platform session

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthLogin({
    password: '',
    email: 'einkauf@example.com', // optional
    identifier: 'einkauf@example.com', // optional
    idempotencyKey: '' // optional
});
```

## customers-auth-logout

Revoke a platform session

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthLogout({
    sessionId: '',
    userId: '',
    idempotencyKey: '' // optional
});
```

## customers-auth-magic-link

Send a sign-in link

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthMagicLink({
    email: 'einkauf@example.com',
    url: 'https://example.com',
    idempotencyKey: '' // optional
});
```

## customers-auth-magic-link-confirm

Sign in with a mailed link

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthMagicLinkConfirm({
    secret: '',
    userId: '',
    idempotencyKey: '' // optional
});
```

## customers-auth-me

Resolve the signed-in buyer

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthMe({
    sessionId: '',
    userId: '',
    idempotencyKey: '' // optional
});
```

## customers-auth-mfa-challenge

Send a second-factor code

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthMfaChallenge({
    sessionSecret: '',
    factor: sdk.AuthMfaChallengeRequestFactor.Email, // optional
    idempotencyKey: '' // optional
});
```

## customers-auth-mfa-challenge-confirm

Answer a second-factor challenge

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthMfaChallengeConfirm({
    challengeId: '',
    code: '',
    sessionSecret: '',
    userId: '', // optional
    idempotencyKey: '' // optional
});
```

## customers-auth-otp

Send a sign-in code

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthOtp({
    email: 'einkauf@example.com',
    idempotencyKey: '' // optional
});
```

## customers-auth-otp-confirm

Sign in with a mailed code

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthOtpConfirm({
    email: 'einkauf@example.com',
    secret: '',
    idempotencyKey: '' // optional
});
```

## customers-auth-recovery

Start password recovery

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthRecovery({
    email: 'einkauf@example.com',
    url: 'https://example.com',
    idempotencyKey: '' // optional
});
```

## customers-auth-recovery-confirm

Confirm password recovery

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthRecoveryConfirm({
    password: '',
    secret: '',
    userId: '',
    idempotencyKey: '' // optional
});
```

## customers-auth-register

Register a buyer

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthRegister({
    email: 'einkauf@example.com',
    password: '',
    billingAddress: {}, // optional
    customerNumber: '10042', // optional
    firstName: 'Anna', // optional
    jobTitle: 'Einkaufsleitung', // optional
    lastName: 'Berger', // optional
    locale: 'de-DE', // optional
    organizationId: '', // optional
    organizationName: 'Beispiel Industrietechnik GmbH', // optional
    phone: '+49 30 5550123', // optional
    salutation: 'Frau', // optional
    url: 'https://shop.example.com/account', // optional
    vatId: 'DE123456789', // optional
    verificationUrl: 'https://shop.example.com/bestaetigen', // optional
    customerGroup: 'electrical_installer', // optional
    legalForm: 'gmbh', // optional
    idempotencyKey: '' // optional
});
```

## customers-auth-verification

Send an address verification

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthVerification({
    url: 'https://example.com',
    userId: '',
    idempotencyKey: '' // optional
});
```

## customers-auth-verification-confirm

Confirm an address

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersAuthVerificationConfirm({
    secret: '',
    userId: '',
    idempotencyKey: '' // optional
});
```

## customers-principal-resolve

Resolve an acting principal

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customers = new sdk.Customers(client);

const result = await customers.customersPrincipalResolve({
    contactId: '', // optional
    sessionId: '', // optional
    userId: '284392058374652910', // optional
    idempotencyKey: '' // optional
});
```
