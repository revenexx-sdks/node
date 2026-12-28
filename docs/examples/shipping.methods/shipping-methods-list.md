```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const shippingMethods = new sdk.ShippingMethods(client);

const result = await shippingMethods.shippingMethodsList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'position.asc', // optional
    code: 'express', // optional
    enabled: true, // optional
    pricingType: sdk.ShippingMethodsListPricingType.Matrix, // optional
    carrierId: '8a4d1c7e-2b93-4f61-b0d2-6c5a9e3f1a44', // optional
    carrier: 'acme-parcel', // optional
    externalId: 'VERSANDART-02', // optional
    taxClass: 'reduced', // optional
    scope: sdk.ShippingMethodsListScope.Market // optional
});
```
