package com.bank.transaction.feign;

import com.bank.common.dto.AccountDto;
import com.bank.common.dto.CustomerDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.math.BigDecimal;

// "customer-service" must match spring.application.name in customer-service
@FeignClient(name = "customer-service")
public interface CustomerFeignClient {

    // Get account details by account number
    @GetMapping("/api/customers/accounts/{accountNumber}")
    AccountDto getAccountByNumber(@PathVariable("accountNumber") String accountNumber);

    // Get customer details by customer ID
    @GetMapping("/api/customers/{customerId}")
    CustomerDto getCustomerById(@PathVariable("customerId") Long customerId);

    // Update account balance after transaction
    @PutMapping("/api/customers/accounts/{accountNumber}/balance")
    AccountDto updateBalance(
            @PathVariable("accountNumber") String accountNumber,
            @RequestParam("balance") BigDecimal balance);
}