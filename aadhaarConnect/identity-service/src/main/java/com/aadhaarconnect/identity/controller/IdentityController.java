package com.aadhaarconnect.identity.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/identity")
public class IdentityController {

    /**
     * Endpoint 1: The user enters their Aadhaar VID on the UI.
     * We trigger a mock UIDAI OTP flow and return a temporary session_id.
     */
    @PostMapping("/generate-otp") // zomato
    public ResponseEntity<?> generateOtp(@RequestBody Map<String, String> request) {
        String vid = request.get("vid");
        
        if (vid == null || vid.length() != 16) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid 16-digit VID"));
        }

        // TODO: In reality, call UIDAI APIs to send an OTP via SMS.

        return ResponseEntity.ok(Map.of(
            "status", "OTP_SENT",
            "message", "OTP sent successfully to registered mobile number",
            "session_id", UUID.randomUUID().toString()
        ));
    }

    /**
     * Endpoint 2: The user submits the OTP.
     * We extract the mock KYC data, derive standard claims anonymously, and pass a hash forward.
     */
    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> request) {
        String sessionId = request.get("session_id");
        String otp = request.get("otp");

        // TODO: Call UIDAI to verify the OTP.
        // TODO: Extract e-KYC payload, derive standard claims (age, state), and cache in Redis.

        return ResponseEntity.ok(Map.of(
            "status", "SUCCESS",
            "message", "Identity Verified and KYC Derived",
            "user_hash", "blinded_hash_" + UUID.randomUUID().toString().substring(0, 8)
        ));
    }

}
