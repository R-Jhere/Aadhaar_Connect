package com.aadhaarconnect.identity.service;

import java.util.Map;

public interface IdentityService {
    
    /**
     * Triggers OTP generation process for a given Virtual ID.
     */
    Map<String, String> generateOtp(String vid);

    /**
     * Verifies the OTP against the active session and derives claims.
     */
    Map<String, String> verifyOtp(String sessionId, String otp);
}
