package com.bank.customer.repository;

import com.bank.customer.entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface AccountRepository extends JpaRepository<Account, Long> {

    // Find account by account number
    Optional<Account> findByAccountNumber(String accountNumber);

    // Find all accounts of a customer
    List<Account> findByCustomer_CustomerId(Long customerId);

    // Check if account number exists
    boolean existsByAccountNumber(String accountNumber);

    // Update balance directly in DB
    @Modifying
    @Transactional
    @Query("UPDATE Account a SET a.balance = :balance " +
           "WHERE a.accountNumber = :accountNumber")
    int updateBalance(@Param("accountNumber") String accountNumber,
                      @Param("balance") BigDecimal balance);

    // Find accounts by type for a customer
    List<Account> findByCustomer_CustomerIdAndAccountType(
            Long customerId, String accountType);
}