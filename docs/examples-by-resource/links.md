# links

## links-host-index

The tenant's link hosts

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksHostIndex();
```

## links-host-update

Change a host's link settings

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksHostUpdate({
    host: '',
    codeAlphabet: sdk.LinksHostSettingsCodeAlphabet.PrintSafe, // optional
    codeCaseSensitive: true, // optional
    codeLength: 4, // optional
    rootRedirect: '', // optional
    unknownPath: sdk.LinksHostSettingsUnknownPath.RedirectRoot // optional
});
```

## links-link-index

The tenant's links, newest first

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksLinkIndex({
    host: '', // optional
    kind: '', // optional
    q: '', // optional
    page: '' // optional
});
```

## links-link-store

Create a link on one of the tenant's hosts

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksLinkStore({
    campaignId: '', // optional
    expiresAt: '2026-01-01T12:00:00Z', // optional
    host: '', // optional
    kind: sdk.LinkInputKind.Short, // optional
    match: sdk.LinkInputMatch.Exact, // optional
    passQuery: true, // optional
    path: '', // optional
    redirectStatus: sdk.LinkInputRedirectStatus._301, // optional
    status: sdk.LinkInputStatus.Active, // optional
    tags: [], // optional
    targets: [], // optional
    title: '' // optional
});
```

## links-link-destroy

Delete a link

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksLinkDestroy({
    link: ''
});
```

## links-link-show

One link

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksLinkShow({
    link: ''
});
```

## links-link-update

Change a link

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksLinkUpdate({
    link: '',
    campaignId: '', // optional
    expiresAt: '2026-01-01T12:00:00Z', // optional
    host: '', // optional
    kind: sdk.LinkInputKind.Short, // optional
    match: sdk.LinkInputMatch.Exact, // optional
    passQuery: true, // optional
    path: '', // optional
    redirectStatus: sdk.LinkInputRedirectStatus._301, // optional
    status: sdk.LinkInputStatus.Active, // optional
    tags: [], // optional
    targets: [], // optional
    title: '' // optional
});
```

## links-link-qr

The link's QR code as SVG or PNG; it encodes the link, never the target

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksLinkQr({
    link: '',
    format: '', // optional
    design: '', // optional
    size: '' // optional
});
```

## links-link-qr-check

Whether the QR code will scan, and its minimum print width

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksLinkQrCheck({
    link: '',
    design: '', // optional
    distanceCm: '' // optional
});
```

## links-link-stats

The clicks of a link, per day, by source, country, device and referrer, from beats

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksLinkStats({
    link: '',
    from: '', // optional
    to: '' // optional
});
```

## links-me-show

The signed-in merchant, in the tenant they named

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksMeShow();
```

## links-qr-color-index

The QR palette

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksQrColorIndex();
```

## links-qr-color-store

Add a colour to the QR palette

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksQrColorStore({
    data: {} // optional
});
```

## links-qr-color-destroy

Remove a palette colour

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksQrColorDestroy({
    color: ''
});
```

## links-qr-color-update

Change a palette colour

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksQrColorUpdate({
    color: '',
    data: {} // optional
});
```

## links-qr-design-index

The QR designs

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksQrDesignIndex();
```

## links-qr-design-store

Create a QR design

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksQrDesignStore({
    data: {} // optional
});
```

## links-qr-design-destroy

Delete a QR design and its logo

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksQrDesignDestroy({
    design: ''
});
```

## links-qr-design-update

Change a QR design

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksQrDesignUpdate({
    design: '',
    data: {} // optional
});
```

## links-qr-design-logo-destroy

Remove the design's logo

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksQrDesignLogoDestroy({
    design: ''
});
```

## links-qr-design-logo-store

Upload the design's logo (PNG, JPEG, WebP or SVG, at most 512 KB)

```javascript
const sdk = require('@revenexx/node');
const fs = require('fs');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const links = new sdk.Links(client);

const result = await links.linksQrDesignLogoStore({
    design: '',
    logo: InputFile.fromPath('/path/to/file', 'filename') // optional
});
```
