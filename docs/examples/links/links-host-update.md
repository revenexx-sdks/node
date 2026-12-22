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
