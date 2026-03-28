package com.aadhaarconnect.identity.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.redis.core.RedisHash;

@Data
@RedisHash(value = "Session", timeToLive = 300) // 5 minutes TTL
public class IdentitySession {
    @Id
    private String id;
    private String userHash;
    private boolean isVerified;
    private String derivedAge;
    private String derivedState;
}
