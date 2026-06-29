package com.bank.transaction.exception;

public class TransactionException extends RuntimeException {

    private final String errorCode;

    public TransactionException(String message) {
        super(message);
        this.errorCode = "TXN_ERROR";
    }

    public TransactionException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}