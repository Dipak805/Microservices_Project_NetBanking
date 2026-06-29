package com.bank.transaction.repository;

import com.bank.transaction.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    // Find by transaction reference number
    Optional<Transaction> findByTransactionRef(String transactionRef);

    // Find all transactions of a customer
    List<Transaction> findByCustomerIdOrderByTransactionDateDesc(
            Long customerId);

    // Find by account number (from or to)
    @Query("SELECT t FROM Transaction t WHERE " +
           "t.fromAccountNumber = :accountNumber OR " +
           "t.toAccountNumber   = :accountNumber " +
           "ORDER BY t.transactionDate DESC")
    List<Transaction> findByAccountNumber(
            @Param("accountNumber") String accountNumber);

    // Find by transaction type
    List<Transaction> findByTransactionTypeAndCustomerId(
            String transactionType, Long customerId);

    // Find transactions between dates
    @Query("SELECT t FROM Transaction t WHERE " +
           "t.customerId = :customerId AND " +
           "t.transactionDate BETWEEN :startDate AND :endDate " +
           "ORDER BY t.transactionDate DESC")
    List<Transaction> findByDateRange(
            @Param("customerId")  Long customerId,
            @Param("startDate")   LocalDateTime startDate,
            @Param("endDate")     LocalDateTime endDate);
}