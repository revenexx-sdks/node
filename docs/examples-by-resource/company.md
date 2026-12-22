# company

## company-get-brand

Only the brand

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyGetBrand({
    domain: '', // optional
    brandProfile: '' // optional
});
```

## company-list-brand-profiles

The looks the tenant's surfaces choose from, the default first

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyListBrandProfiles();
```

## company-create-brand-profile

Add a brand profile

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyCreateBrandProfile({
    key: '',
    name: '',
    primaryColor: '',
    accentColor: '' // optional
});
```

## company-delete-brand-profile

Remove a brand profile

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyDeleteBrandProfile({
    key: '',
    ifMatch: ''
});
```

## company-get-brand-profile

One brand profile

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyGetBrandProfile({
    key: ''
});
```

## company-update-brand-profile

Change the name or a colour. Only the fields given change

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyUpdateBrandProfile({
    key: '',
    ifMatch: '',
    accentColor: '', // optional
    name: '', // optional
    primaryColor: '' // optional
});
```

## company-delete-brand-asset

Take a picture out of the profile

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyDeleteBrandAsset({
    key: '',
    slot: sdk.CompanySlot.LogoLight,
    ifMatch: ''
});
```

## company-put-brand-asset

Upload a logo, a symbol or a favicon

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyPutBrandAsset({
    key: '',
    slot: sdk.CompanySlot.LogoLight,
    data: '',
    ifMatch: ''
});
```

## company-set-default-brand-profile

Make it the default, shown wherever nobody names another

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companySetDefaultBrandProfile({
    key: ''
});
```

## company-restore-brand-profile

Go back to an earlier version

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyRestoreBrandProfile({
    key: '',
    revision: 1,
    ifMatch: ''
});
```

## company-list-brand-profile-usages

What builds on it, and so keeps it from being removed

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyListBrandProfileUsages({
    key: ''
});
```

## company-list-certificates

The certificates and standards the companies hold

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyListCertificates({
    legalEntity: '' // optional
});
```

## company-create-certificate

Add a certificate

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyCreateCertificate({
    issuer: '', // optional
    kind: '', // optional
    legalEntity: '', // optional
    name: '', // optional
    number: '', // optional
    public: true, // optional
    url: '', // optional
    validUntil: '' // optional
});
```

## company-delete-certificate

Remove a certificate

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyDeleteCertificate({
    key: '',
    ifMatch: ''
});
```

## company-get-certificate

One certificate

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyGetCertificate({
    key: ''
});
```

## company-update-certificate

Change a certificate. Only the fields given change

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyUpdateCertificate({
    key: '',
    ifMatch: '',
    issuer: '', // optional
    kind: '', // optional
    legalEntity: '', // optional
    name: '', // optional
    number: '', // optional
    public: true, // optional
    url: '', // optional
    validUntil: '' // optional
});
```

## company-delete-certificate-document

Take the PDF away from a certificate

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyDeleteCertificateDocument({
    key: '',
    ifMatch: ''
});
```

## company-get-certificate-document

The PDF kept with a certificate

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyGetCertificateDocument({
    key: ''
});
```

## company-put-certificate-document

Keep a PDF with a certificate

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyPutCertificateDocument({
    key: '',
    data: InputFile.fromPath('/path/to/file', 'filename'),
    ifMatch: ''
});
```

## company-list-entities

Keys and names for a field in which somebody chooses

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyListEntities();
```

## company-list-legal-entities

The companies the tenant sells as, the default first, 25 a page

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyListLegalEntities({
    q: '', // optional
    page: 1 // optional
});
```

## company-create-legal-entity

Add a legal entity

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyCreateLegalEntity({
    key: '',
    address: {},
    imprintContact: {},
    legalForm: '',
    legalName: '',
    tradingName: '',
    brandProfile: '', // optional
    contact: {}, // optional
    description: '', // optional
    dpo: {}, // optional
    economicId: '', // optional
    euRepresentative: '', // optional
    privacyAuthority: '', // optional
    privacyContactEmail: '', // optional
    professionalRules: '', // optional
    register: {}, // optional
    representatives: [], // optional
    supervisoryAuthority: '', // optional
    taxNumber: '', // optional
    vatId: '' // optional
});
```

## company-delete-legal-entity

Remove a legal entity

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyDeleteLegalEntity({
    key: '',
    ifMatch: ''
});
```

## company-get-legal-entity

One legal entity

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyGetLegalEntity({
    key: ''
});
```

## company-update-legal-entity

Change a legal entity. Only the fields given change

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyUpdateLegalEntity({
    key: '',
    ifMatch: '',
    address: {}, // optional
    brandProfile: '', // optional
    contact: {}, // optional
    description: '', // optional
    dpo: {}, // optional
    economicId: '', // optional
    euRepresentative: '', // optional
    imprintContact: {}, // optional
    legalForm: '', // optional
    legalName: '', // optional
    privacyAuthority: '', // optional
    privacyContactEmail: '', // optional
    professionalRules: '', // optional
    register: {}, // optional
    representatives: [], // optional
    supervisoryAuthority: '', // optional
    taxNumber: '', // optional
    tradingName: '', // optional
    vatId: '' // optional
});
```

## company-set-default-legal-entity

Make it the default, the seller wherever a domain or a market names none

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companySetDefaultLegalEntity({
    key: ''
});
```

## company-list-legal-entity-usages

What builds on it, and so keeps it from being removed

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyListLegalEntityUsages({
    key: ''
});
```

## company-get-profile

Social profiles and a short description of the tenant

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyGetProfile();
```

## company-update-profile

Change the profile. Only the fields given change

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyUpdateProfile({
    ifMatch: '',
    description: '', // optional
    sameAs: [] // optional
});
```

## company-get-public

Everything a domain may show

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyGetPublic({
    domain: '',
    brandProfile: '' // optional
});
```

## company-list-revisions

Who changed what, newest first, 50 a page

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const company = new sdk.Company(client);

const result = await company.companyListRevisions({
    entity: sdk.CompanyListRevisionsEntity.LegalEntity, // optional
    key: '', // optional
    before: 1 // optional
});
```
