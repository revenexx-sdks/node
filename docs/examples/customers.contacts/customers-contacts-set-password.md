```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const customersContacts = new sdk.CustomersContacts(client);

const result = await customersContacts.customersContactsSetPassword({
    contactId: '',
    actor: '', // optional
    notify: true, // optional
    password: '', // optional
    passwordHash: '', // optional
    idempotencyKey: '' // optional
});
```
