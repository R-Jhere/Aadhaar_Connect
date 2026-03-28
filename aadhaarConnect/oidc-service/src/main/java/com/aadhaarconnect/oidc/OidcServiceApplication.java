package com.aadhaarconnect.oidc;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class OidcServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(OidcServiceApplication.class, args);
    }
}
