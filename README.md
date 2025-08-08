# PocketBase Donor Authentication POC

A proof-of-concept donor authentication system using PocketBase as the API layer and Stripe as the source of truth for donor verification.

## Local Development

1. Download PocketBase binary to project root
2. Start the server:
   ```bash
   ./pocketbase serve
   ```
3. Test the health endpoint:
   ```bash
   curl http://127.0.0.1:8090/api/health
   ```

## API Endpoints

- `GET /api/health` - Health check endpoint

## Architecture

- **PocketBase**: API routing and business logic
- **Stripe**: Donor verification and payment history
- **Railway**: Production hosting platform
- **Webflow**: Frontend integration

## Next Steps

- [ ] Implement donor verification endpoint
- [ ] Add Stripe API integration
- [ ] Create magic link authentication
- [ ] Set up Railway deployment