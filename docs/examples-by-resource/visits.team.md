# visits.team

## visits-team-summary

Figures per sales user for a manager

```javascript
const sdk = require('@revenexx/node');

const client = new sdk.Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>'); // A gateway-managed scoped API key (rvxk_…).

const visitsTeam = new sdk.VisitsTeam(client);

const result = await visitsTeam.visitsTeamSummary({
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});
```
