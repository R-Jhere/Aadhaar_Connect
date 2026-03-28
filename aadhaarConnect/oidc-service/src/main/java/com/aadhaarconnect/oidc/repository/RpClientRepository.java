package com.aadhaarconnect.oidc.repository;

import com.aadhaarconnect.oidc.model.RpClient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RpClientRepository extends JpaRepository<RpClient, String> {
}
