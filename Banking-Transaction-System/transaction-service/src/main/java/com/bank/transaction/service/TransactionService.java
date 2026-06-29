package com.bank.transaction.service;

import com.bank.transaction.dto.*;

import java.time.LocalDateTime;
import java.util.List;

public interface TransactionService {

    // Core banking operations
    TransactionResponse deposit(DepositRequest request);
    TransactionResponse withdraw(WithdrawRequest request);
    TransactionResponse transfer(TransferRequest request);

    // Query operations
    TransactionResponse getTransactionById(Long transactionId);
    TransactionResponse getTransactionByRef(String transactionRef);
    List<TransactionResponse> getTransactionsByCustomerId(Long customerId);
    List<TransactionResponse> getTransactionsByAccountNumber(String accountNumber);
    List<TransactionResponse> getTransactionsByDateRange(
            Long customerId,
            LocalDateTime startDate,
            LocalDateTime endDate);
    List<TransactionResponse> getAllTransactions();
}