package com.aadhaarconnect.oidc.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "rp_clients")
public class RpClient {
    @Id
    private String clientId;
    private String clientSecret;
    private String clientName;
    private String redirectUris; // Storing as CSV for simplicity, or complex array mapper
    private String allowedScopes;
    private String sectorIdentifier;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
