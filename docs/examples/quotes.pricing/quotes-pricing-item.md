```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const quotesPricing = new sdk.QuotesPricing(client);

const result = await quotesPricing.quotesPricingItem({
    id: '',
    itemId: '',
    discountPercent: 8, // optional
    effectiveDiscountPercent: 8, // optional
    leadTimeDays: 1, // optional
    priceReason: sdk.PriceItemRequestPriceReason.Volume, // optional
    quantity: 12, // optional
    quotedPrice: 980, // optional
    unitPrice: 980, // optional
    idempotencyKey: '' // optional
});
```
