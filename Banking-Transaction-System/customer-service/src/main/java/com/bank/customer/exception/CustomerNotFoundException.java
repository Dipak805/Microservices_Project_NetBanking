package com.bank.customer.exception;
public class CustomerNotFoundException extends RuntimeException {
    public CustomerNotFoundException(Long id) { super("Customer not found with ID: " + id); }
    public CustomerNotFoundException(String msg) { super(msg); }
}
