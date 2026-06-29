package com.bank.transaction.util;

public class AppConstants {

    private AppConstants() {}

    // Kafka Topics
    public static final String TOPIC_DEPOSIT        = "banking-deposit-topic";
    public static final String TOPIC_WITHDRAW       = "banking-withdraw-topic";
    public static final String TOPIC_TRANSFER       = "banking-transfer-topic";

    // Transaction Types
    public static final String TXN_DEPOSIT          = "DEPOSIT";
    public static final String TXN_WITHDRAW         = "WITHDRAW";
    public static final String TXN_TRANSFER         = "TRANSFER";

    // Transaction Status
    public static final String STATUS_SUCCESS       = "SUCCESS";
    public static final String STATUS_FAILED        = "FAILED";
    public static final String STATUS_PENDING       = "PENDING";

    // Messages
    public static final String DEPOSIT_SUCCESS      = "Amount deposited successfully";
    public static final String WITHDRAW_SUCCESS     = "Amount withdrawn successfully";
    public static final String TRANSFER_SUCCESS     = "Amount transferred successfully";
    public static final String INSUFFICIENT_BALANCE = "Insufficient balance";
    public static final String ACCOUNT_NOT_FOUND    = "Account not found";
    public static final String ACCOUNT_INACTIVE     = "Account is inactive";
}