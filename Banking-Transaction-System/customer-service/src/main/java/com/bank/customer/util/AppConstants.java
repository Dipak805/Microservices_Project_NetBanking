package com.bank.customer.util;

public class AppConstants {

    private AppConstants() {}

    // Account Types
    public static final String ACCOUNT_SAVINGS      = "SAVINGS";
    public static final String ACCOUNT_CURRENT      = "CURRENT";

    // Status
    public static final String STATUS_ACTIVE        = "ACTIVE";
    public static final String STATUS_INACTIVE      = "INACTIVE";

    // Account Number Prefix
    public static final String ACCOUNT_PREFIX       = "BANK";

    // Min Opening Balance
    public static final double MIN_OPENING_BALANCE  = 500.00;

    // Messages
    public static final String CUSTOMER_CREATED     = "Customer created successfully";
    public static final String CUSTOMER_UPDATED     = "Customer updated successfully";
    public static final String CUSTOMER_DELETED     = "Customer deleted successfully";
    public static final String ACCOUNT_CREATED      = "Account created successfully";
    public static final String ACCOUNT_CLOSED       = "Account closed successfully";
}