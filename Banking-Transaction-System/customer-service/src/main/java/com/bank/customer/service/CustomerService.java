package com.bank.customer.service;

import com.bank.customer.dto.*;

import java.util.List;

public interface CustomerService {

    // Customer operations
    CustomerResponse createCustomer(CustomerRequest request);
    CustomerResponse getCustomerById(Long customerId);
    CustomerResponse getCustomerByEmail(String email);
    List<CustomerResponse> getAllCustomers();
    List<CustomerResponse> searchCustomersByName(String name);
    CustomerResponse updateCustomer(Long customerId, CustomerRequest request);
    void deleteCustomer(Long customerId);

    // Account operations
    AccountResponse createAccount(AccountRequest request);
    AccountResponse getAccountByNumber(String accountNumber);
    List<AccountResponse> getAccountsByCustomerId(Long customerId);
    AccountResponse updateAccountBalance(String accountNumber, java.math.BigDecimal balance);
    void closeAccount(Long accountId);
}