package com.aadhaarconnect.oidc.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/consent")
public class ConsentController {

    /**
     * Endpoint: The AadhaarConnect UI hits this endpoint when the user clicks "Allow"
     * after reviewing what claims an external App (like HDFC Bank) wants to access.
     */
    @PostMapping("/submit")
    public ResponseEntity<?> submitConsent(@RequestBody Map<String, Object> request) {
        String clientId = (String) request.get("client_id");
        String userHash = (String) request.get("user_hash");
        
        // TODO: Map user's array of 'consented_claims' (e.g., ["age_over_18"]) into the PostgreSQL DB.
        // TODO: Look up the user's Session ID to verify they completed OTP successfully.
        
        // Once consent is recorded, we mint a short-lived authorization code.
        return ResponseEntity.ok(Map.of(
            "status", "CONSENT_RECORDED",
            "message", "User has securely consented to data claims sharing",
            "authorization_code", "mock_auth_code_948f2b"
        ));
    }
}
