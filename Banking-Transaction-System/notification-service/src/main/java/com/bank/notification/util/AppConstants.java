package com.bank.notification.util;

public class AppConstants {

    private AppConstants() {}

    // Kafka Topics
    public static final String TOPIC_DEPOSIT        = "banking-deposit-topic";
    public static final String TOPIC_WITHDRAW       = "banking-withdraw-topic";
    public static final String TOPIC_TRANSFER       = "banking-transfer-topic";

    // Consumer Group
    public static final String GROUP_ID             = "notification-group";

    // Transaction / Event Types
    public static final String TXN_DEPOSIT          = "DEPOSIT";
    public static final String TXN_WITHDRAW         = "WITHDRAW";
    public static final String TXN_TRANSFER         = "TRANSFER";

    public static final String EVENT_DEPOSIT        = "DEPOSIT";
    public static final String EVENT_WITHDRAW       = "WITHDRAW";
    public static final String EVENT_TRANSFER       = "TRANSFER";

    // Email Subjects
    public static final String SUBJECT_DEPOSIT      = "Amount Credited - Bank Notification";
    public static final String SUBJECT_WITHDRAW     = "Amount Debited - Bank Notification";
    public static final String SUBJECT_TRANSFER     = "Fund Transfer - Bank Notification";

    // Status
    public static final String STATUS_SUCCESS       = "SUCCESS";
    public static final String STATUS_FAILED        = "FAILED";
}