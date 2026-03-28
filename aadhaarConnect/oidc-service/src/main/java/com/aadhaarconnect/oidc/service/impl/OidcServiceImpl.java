package com.aadhaarconnect.oidc.service.impl;

import com.aadhaarconnect.oidc.service.OidcService;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.UUID;

@Service
public class OidcServiceImpl implements OidcService {

    @Override
    public String recordConsent(String clientId, String userHash, String[] consentedClaims) {
        // Business logic to persist consent
        return "mock_auth_code_" + UUID.randomUUID().toString().substring(0, 6);
    }

    @Override
    public Map<String, String> generateTokens(String authCode, String clientId, String codeVerifier) {
        // Business logic to sign tokens with Pairwise Sub
        return Map.of(
            "access_token", "jwt_access_" + UUID.randomUUID().toString(),
            "id_token", "jwt_id_" + UUID.randomUUID().toString()
        );
    }
}
