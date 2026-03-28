package com.aadhaarconnect.oidc.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
public class OidcController {

    /**
     * OIDC Discovery Endpoint: Apps check this to figure out how to interact with us.
     */
    @GetMapping("/.well-known/openid-configuration")
    public ResponseEntity<?> getOidcConfig() {
        return ResponseEntity.ok(Map.of(
            "issuer", "https://aadhaarconnect.com",
            "authorization_endpoint", "https://aadhaarconnect.com/authorize",
            "token_endpoint", "https://aadhaarconnect.com/token",
            "userinfo_endpoint", "https://aadhaarconnect.com/userinfo",
            "jwks_uri", "https://aadhaarconnect.com/jwks.json",
            "scopes_supported", new String[]{"openid", "profile", "age_over_18"},
            "response_types_supported", new String[]{"code"}
        ));
    }

    /**
     * OIDC Authorize Endpoint: The starting point when a user clicks "Login with AadhaarConnect".
     * Validates the client, then redirects them to our frontend.
     */
    @GetMapping("/authorize")
    public ResponseEntity<?> authorize(
            @RequestParam("client_id") String clientId,
            @RequestParam("redirect_uri") String redirectUri,
            @RequestParam("response_type") String responseType,
            @RequestParam("scope") String scope,
            @RequestParam(value = "state", required = false) String state,
            @RequestParam(value = "code_challenge", required = false) String codeChallenge) {
        
        // TODO: Validate Client against `rp_clients` Postgres Table.
        // Example: Redirect to http://localhost:5173/vid?session_state=...

        return ResponseEntity.ok(Map.of(
            "status", "REDIRECT",
            "message", "Validation successful. Redirecting user to AadhaarConnect Frontend Identity UI..."
        ));
    }

    /**
     * OIDC Token Endpoint: Traded by external apps backend to get the actual User Identity JWTs.
     */
    @PostMapping("/token")
    public ResponseEntity<?> token(@RequestParam Map<String, String> parameters) {
        
        // TODO: Validate Authorization Code against `consents`
        // TODO: Validate PKCE Code Verifier
        // TODO: Issue Pairwise Subject Identifier ID Token (JWT)

        return ResponseEntity.ok(Map.of(
            "access_token", "mock_access_token_xyz_123",
            "token_type", "Bearer",
            "expires_in", 3600,
            "id_token", "mock_jwt_header.mock_jwt_payload.mock_signature"
        ));
    }
}
