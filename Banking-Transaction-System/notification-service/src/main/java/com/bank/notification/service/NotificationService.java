package com.bank.notification.service;

import com.bank.notification.dto.BankingEvent;
import com.bank.notification.util.AppConstants;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class NotificationService {

    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:no-reply@bank.com}")
    private String fromEmail;

    public NotificationService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendNotification(BankingEvent event) {
        if (event.getCustomerEmail() == null || event.getCustomerEmail().isBlank()) {
            log.warn("No email for customer {} — skipping notification", event.getCustomerId());
            return;
        }

        String subject = buildSubject(event);
        String body    = buildBody(event);

        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setFrom(fromEmail);
            mail.setTo(event.getCustomerEmail());
            mail.setSubject(subject);
            mail.setText(body);
            mailSender.send(mail);
            log.info("Email sent to {} for event {}", event.getCustomerEmail(), event.getEventType());
        } catch (Exception ex) {
            log.error("Failed to send email to {} | Error : {}", event.getCustomerEmail(), ex.getMessage());
        }
    }

    private String buildSubject(BankingEvent event) {
        switch (event.getEventType()) {
            case AppConstants.EVENT_DEPOSIT:
                return "Banking Alert: Deposit " + event.getStatus();
            case AppConstants.EVENT_WITHDRAW:
                return "Banking Alert: Withdrawal " + event.getStatus();
            case AppConstants.EVENT_TRANSFER:
                return "Banking Alert: Transfer " + event.getStatus();
            default:
                return "Banking Alert: Transaction " + event.getStatus();
        }
    }

    private String buildBody(BankingEvent event) {
        StringBuilder sb = new StringBuilder();
        sb.append("Dear ").append(event.getCustomerName()).append(",\n\n");
        sb.append("Transaction Details:\n");
        sb.append("  Type    : ").append(event.getEventType()).append("\n");
        sb.append("  Status  : ").append(event.getStatus()).append("\n");
        sb.append("  Amount  : ").append(event.getAmount()).append("\n");

        if (event.getFromAccountNumber() != null)
            sb.append("  From    : ").append(event.getFromAccountNumber()).append("\n");
        if (event.getToAccountNumber() != null)
            sb.append("  To      : ").append(event.getToAccountNumber()).append("\n");

        sb.append("  Balance : ").append(event.getBalanceAfterTransaction()).append("\n");
        sb.append("  Time    : ").append(event.getEventTime()).append("\n\n");
        sb.append(event.getMessage() != null ? event.getMessage() : "");
        sb.append("\n\nThank you for banking with us.\nBank Team");
        return sb.toString();
    }
}