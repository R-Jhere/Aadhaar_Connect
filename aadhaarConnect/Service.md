Why do we need the common-lib?
In heavily decentralized microservice architectures, you inevitably run into code duplication between services that speak to each other. We use a single shared common-lib to hold:

Shared DTOs (Data Transfer Objects): If the identity-service creates a UserSession payload, and the oidc-service needs to read that exact same payload, placing the UserSessionResponse.java definition inside common-lib means both services can import the same exact Java object without copying code.
Global Exception Handling: If you want your API to always return errors in the exact same format (e.g., { "status": 400, "error": "Invalid VID" }), you write one @ControllerAdvice script in the common-lib and inject it everywhere.
Security Configurations: Shared utility scripts for JWT parsing or HMAC hashing can be stored centrally.
API Controllers Created
To help you start interacting with the system immediately (via Postman, React UI, or cURL), I've scaffolded standard Spring Boot @RestControllers which you can view in your editor!

1. IdentityController (Inside identity-service)

POST /api/v1/identity/generate-otp: Submit { "vid": "12345..." } to simulate hitting UIDAI and getting a session_id.
POST /api/v1/identity/verify-otp: Submit the OTP to securely confirm the session and generate the "user hash".
2. OidcController (Inside oidc-service)

GET /.well-known/openid-configuration: The public discovery endpoint used by apps (like HDFC/Zomato) to know your URLs.
GET /authorize: The start of the OpenID Connect flow. Validates the requesting app.
POST /token: Trades the resulting Auth Code for the actual id_token JWT.
3. ConsentController (Inside oidc-service)

POST /api/v1/consent/submit: Records the user’s approval (e.g., "Allow HDFC Bank to see Age > 18") directly into the PostgreSQL tracking table.
Because of our infra-server, you don’t need to worry about calling ports 8081 or 8085. You can hit all these controllers using http://localhost:8080 (the Gateway port)!