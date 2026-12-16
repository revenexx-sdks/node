# sales-reps.sign-in

## sales-reps-auth-approvals-read

The sign-ins waiting for the rep's phone

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthApprovalsRead();
```

## sales-reps-auth-approvals-answer

Approve or deny a sign-in on the phone

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthApprovalsAnswer({
    id: '',
    decision: sdk.RepSignInDecision.Approve,
    code: '492018', // optional
    number: 47, // optional
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-enrol

Sign the authenticator app in with the QR code

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthEnrol({
    enrolment: '',
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-invitation-accept

Take an invitation up and set the password

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthInvitationAccept({
    secret: '',
    userId: 'usr_7c19f4a2e0',
    password: '', // optional
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-login

Sign a rep in with their address and password

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthLogin({
    email: 'jana.berger@example.com',
    password: '',
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-logout

End one of a rep's sessions

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthLogout({
    sessionId: 'ses_5f2a91c3d7',
    userId: 'usr_7c19f4a2e0',
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-magic-link-request

Mail a rep a link that signs them in

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthMagicLinkRequest({
    email: 'jana.berger@example.com',
    url: 'https://reps.example.com/sign-in', // optional
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-magic-link-confirm

Sign a rep in with the mailed link

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthMagicLinkConfirm({
    secret: '',
    userId: 'usr_7c19f4a2e0',
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-me

The rep behind a session, or 401

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthMe({
    sessionId: 'ses_5f2a91c3d7',
    userId: 'usr_7c19f4a2e0',
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-mfa-approval-request

Ask the phone to confirm a sign-in

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthMfaApprovalRequest({
    sessionSecret: '',
    ip: '', // optional
    userAgent: '', // optional
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-mfa-approval-confirm

Ask how the phone answered

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthMfaApprovalConfirm({
    requestId: '',
    sessionSecret: '',
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-mfa-authenticator-delete

Remove the authenticator and sign out its phone

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthMfaAuthenticatorDelete({
    challengeId: 'chl_19e0c4b7aa', // optional
    code: '492018', // optional
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-mfa-authenticator-create

Set up an authenticator and answer its QR link

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthMfaAuthenticatorCreate({
    challengeId: 'chl_19e0c4b7aa', // optional
    code: '492018', // optional
    sessionSecret: '', // optional
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-mfa-authenticator-confirm

Confirm the authenticator with a code it shows

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthMfaAuthenticatorConfirm({
    code: '492 018',
    sessionSecret: '', // optional
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-mfa-challenge-request

Mail the second-factor code again, or ask for the authenticator's

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthMfaChallengeRequest({
    sessionSecret: '',
    factor: sdk.RepMfaFactor.Email, // optional
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-mfa-challenge-confirm

Confirm the second-factor code

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthMfaChallengeConfirm({
    challengeId: 'chl_19e0c4b7aa',
    code: '',
    sessionSecret: '',
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-otp-request

Mail a rep a one-time code

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthOtpRequest({
    email: 'jana.berger@example.com',
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-otp-confirm

Sign a rep in with the mailed code

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthOtpConfirm({
    code: '',
    email: 'jana.berger@example.com',
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-recovery-request

Mail a rep a link to set a new password

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthRecoveryRequest({
    email: 'jana.berger@example.com',
    url: 'https://reps.example.com/sign-in', // optional
    idempotencyKey: '' // optional
});
```

## sales-reps-auth-recovery-confirm

Set a new password with the mailed link

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthRecoveryConfirm({
    password: '',
    secret: '',
    userId: 'usr_7c19f4a2e0',
    idempotencyKey: '' // optional
});
```

## sales-reps-reps-identity

Link or create a rep's login, mailing nothing

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsRepsIdentity({
    id: '',
    idempotencyKey: '' // optional
});
```

## sales-reps-reps-invite

Give a rep their login and mail the invitation

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const salesRepsSignIn = new sdk.SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsRepsInvite({
    id: '',
    inviter: 'Jana Berger', // optional
    team: 'Außendienst Süd', // optional
    url: 'https://reps.example.com/sign-in', // optional
    idempotencyKey: '' // optional
});
```
