package com.bank.customer.config;

import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.transaction.annotation.EnableTransactionManagement;

@Configuration
@EnableTransactionManagement
@EnableJpaRepositories(basePackages = "com.bank.customer.repository")
@EntityScan(basePackages = "com.bank.customer.entity")
public class OracleConfig {
    // Spring Boot auto-configures Oracle from application.properties
    // This class enables JPA repositories and transaction management
}