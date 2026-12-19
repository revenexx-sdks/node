# help.onboarding

## help-onboarding-get

Read the onboarding of a customer

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const helpOnboarding = new sdk.HelpOnboarding(client);

const result = await helpOnboarding.helpOnboardingGet({
    organizationId: '',
    lang: '' // optional
});
```
