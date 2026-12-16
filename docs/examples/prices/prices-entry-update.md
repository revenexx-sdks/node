```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const prices = new sdk.Prices(client);

const result = await prices.pricesEntryUpdate({
    id: '',
    description: 'Cable, per 100 m, alloy surcharge included', // optional
    discountPercent: 9.99, // optional
    metadata: {
        "imported_batch": "2026-02-14",
        "source_system": "erp"
    }, // optional
    priceListId: '', // optional
    priceQuantity: 9.99, // optional
    priceQuantityUnit: 'm', // optional
    priceType: sdk.PriceEntryType.Standard, // optional
    productId: '', // optional
    quantityMin: 9.99, // optional
    referencePrice: 9.99, // optional
    sku: 'BOLT-M8-30', // optional
    unit: 'pcs', // optional
    unitPrice: 9.99, // optional
    validFrom: '2026-03-01T00:00:00Z', // optional
    validUntil: '2026-03-31T23:59:59Z', // optional
    idempotencyKey: '' // optional
});
```
