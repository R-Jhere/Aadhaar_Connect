package com.aadhaarconnect.identity.repository;

import com.aadhaarconnect.identity.model.IdentitySession;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SessionRepository extends CrudRepository<IdentitySession, String> {
}
