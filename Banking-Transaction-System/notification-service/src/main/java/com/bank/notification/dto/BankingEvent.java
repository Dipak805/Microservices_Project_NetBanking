package com.bank.notification.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class BankingEvent {

    private String eventId;
    private String eventType;
    private String status;
    private Long customerId;
    private String customerName;
    private String customerEmail;
    private String customerPhone;
    private String fromAccountNumber;
    private String toAccountNumber;
    private BigDecimal amount;
    private BigDecimal balanceAfterTransaction;
    private String message;
    private LocalDateTime eventTime;

    public BankingEvent() {}

    public BankingEvent(String eventId, String eventType, String status, Long customerId,
                        String customerName, String customerEmail, String customerPhone,
                        String fromAccountNumber, String toAccountNumber, BigDecimal amount,
                        BigDecimal balanceAfterTransaction, String message, LocalDateTime eventTime) {
        this.eventId = eventId;
        this.eventType = eventType;
        this.status = status;
        this.customerId = customerId;
        this.customerName = customerName;
        this.customerEmail = customerEmail;
        this.customerPhone = customerPhone;
        this.fromAccountNumber = fromAccountNumber;
        this.toAccountNumber = toAccountNumber;
        this.amount = amount;
        this.balanceAfterTransaction = balanceAfterTransaction;
        this.message = message;
        this.eventTime = eventTime;
    }

    public String getEventId() { return eventId; }
    public void setEventId(String eventId) { this.eventId = eventId; }

    public String getEventType() { return eventType; }
    public void setEventType(String eventType) { this.eventType = eventType; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Long getCustomerId() { return customerId; }
    public void setCustomerId(Long customerId) { this.customerId = customerId; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public String getCustomerEmail() { return customerEmail; }
    public void setCustomerEmail(String customerEmail) { this.customerEmail = customerEmail; }

    public String getCustomerPhone() { return customerPhone; }
    public void setCustomerPhone(String customerPhone) { this.customerPhone = customerPhone; }

    public String getFromAccountNumber() { return fromAccountNumber; }
    public void setFromAccountNumber(String fromAccountNumber) { this.fromAccountNumber = fromAccountNumber; }

    public String getToAccountNumber() { return toAccountNumber; }
    public void setToAccountNumber(String toAccountNumber) { this.toAccountNumber = toAccountNumber; }

    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }

    public BigDecimal getBalanceAfterTransaction() { return balanceAfterTransaction; }
    public void setBalanceAfterTransaction(BigDecimal balanceAfterTransaction) { this.balanceAfterTransaction = balanceAfterTransaction; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public LocalDateTime getEventTime() { return eventTime; }
    public void setEventTime(LocalDateTime eventTime) { this.eventTime = eventTime; }

    @Override
    public String toString() {
        return "BankingEvent{eventId=" + eventId + ", eventType=" + eventType +
               ", status=" + status + ", customerId=" + customerId +
               ", customerEmail=" + customerEmail + "}";
    }
}