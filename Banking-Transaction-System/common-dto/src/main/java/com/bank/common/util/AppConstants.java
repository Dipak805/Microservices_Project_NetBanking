package com.bank.common.util;

public class AppConstants {

    private AppConstants() {}

    // Kafka Topic Names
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

    // Account Types
    public static final String ACCOUNT_SAVINGS      = "SAVINGS";
    public static final String ACCOUNT_CURRENT      = "CURRENT";

    // Customer Status
    public static final String CUSTOMER_ACTIVE      = "ACTIVE";
    public static final String CUSTOMER_INACTIVE    = "INACTIVE";
}