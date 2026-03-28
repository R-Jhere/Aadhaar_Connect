package com.aadhaarconnect.oidc.service;

import java.util.Map;

public interface OidcService {
    
    /**
     * Records the user's consent in PostgreSQL and returns an Auth Code.
     */
    String recordConsent(String clientId, String userHash, String[] consentedClaims);
    
    /**
     * Exchanges an Auth Code for an OIDC Token Set (Access Token, ID Token).
     */
    Map<String, String> generateTokens(String authCode, String clientId, String codeVerifier);
}
