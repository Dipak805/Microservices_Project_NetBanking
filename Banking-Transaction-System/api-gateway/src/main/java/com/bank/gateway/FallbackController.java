package com.bank.gateway;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/fallback")
public class FallbackController {

    // ── Customer Service is DOWN ──────────────────────────
    @GetMapping("/customer")
    public ResponseEntity<Map<String, Object>> customerFallback() {
        return buildFallbackResponse(
            "Customer Service is currently unavailable. " +
            "Please try again after some time.");
    }

    // ── Transaction Service is DOWN ───────────────────────
    @GetMapping("/transaction")
    public ResponseEntity<Map<String, Object>> transactionFallback() {
        return buildFallbackResponse(
            "Transaction Service is currently unavailable. " +
            "Please try again after some time.");
    }

    // ── Notification Service is DOWN ──────────────────────
    @GetMapping("/notification")
    public ResponseEntity<Map<String, Object>> notificationFallback() {
        return buildFallbackResponse(
            "Notification Service is currently unavailable. " +
            "Please try again after some time.");
    }

    // ── Common Fallback Response Builder ──────────────────
    private ResponseEntity<Map<String, Object>> buildFallbackResponse(
            String message) {

        Map<String, Object> response = new HashMap<>();
        response.put("timestamp", LocalDateTime.now());
        response.put("status",    HttpStatus.SERVICE_UNAVAILABLE.value());
        response.put("error",     "Service Unavailable");
        response.put("message",   message);

        return ResponseEntity
                .status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(response);
    }
}