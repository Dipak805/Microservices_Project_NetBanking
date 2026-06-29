package com.bank.notification.consumer;

import com.bank.notification.dto.BankingEvent;
import com.bank.notification.service.NotificationService;
import com.bank.notification.util.AppConstants;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.support.KafkaHeaders;
import org.springframework.messaging.handler.annotation.Header;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.stereotype.Service;

@Service
public class KafkaConsumerService {

    private static final Logger log = LoggerFactory.getLogger(KafkaConsumerService.class);

    private final NotificationService notificationService;

    public KafkaConsumerService(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @KafkaListener(
        topics   = AppConstants.TOPIC_DEPOSIT,
        groupId  = AppConstants.GROUP_ID,
        containerFactory = "kafkaListenerContainerFactory"
    )
    public void consumeDepositEvent(
            @Payload BankingEvent event,
            @Header(KafkaHeaders.RECEIVED_TOPIC) String topic,
            @Header(KafkaHeaders.RECEIVED_PARTITION) int partition,
            @Header(KafkaHeaders.OFFSET) long offset) {

        log.info("DEPOSIT event received | Topic : {} | Partition : {} | Offset : {} | Customer : {}",
                 topic, partition, offset, event.getCustomerEmail());
        try {
            notificationService.sendNotification(event);
            log.info("DEPOSIT notification sent | EventId : {}", event.getEventId());
        } catch (Exception ex) {
            log.error("Failed to process DEPOSIT event | EventId : {} | Error : {}",
                      event.getEventId(), ex.getMessage());
        }
    }

    @KafkaListener(
        topics   = AppConstants.TOPIC_WITHDRAW,
        groupId  = AppConstants.GROUP_ID,
        containerFactory = "kafkaListenerContainerFactory"
    )
    public void consumeWithdrawEvent(
            @Payload BankingEvent event,
            @Header(KafkaHeaders.RECEIVED_TOPIC) String topic,
            @Header(KafkaHeaders.RECEIVED_PARTITION) int partition,
            @Header(KafkaHeaders.OFFSET) long offset) {

        log.info("WITHDRAW event received | Topic : {} | Partition : {} | Offset : {} | Customer : {}",
                 topic, partition, offset, event.getCustomerEmail());
        try {
            notificationService.sendNotification(event);
            log.info("WITHDRAW notification sent | EventId : {}", event.getEventId());
        } catch (Exception ex) {
            log.error("Failed to process WITHDRAW event | EventId : {} | Error : {}",
                      event.getEventId(), ex.getMessage());
        }
    }

    @KafkaListener(
        topics   = AppConstants.TOPIC_TRANSFER,
        groupId  = AppConstants.GROUP_ID,
        containerFactory = "kafkaListenerContainerFactory"
    )
    public void consumeTransferEvent(
            @Payload BankingEvent event,
            @Header(KafkaHeaders.RECEIVED_TOPIC) String topic,
            @Header(KafkaHeaders.RECEIVED_PARTITION) int partition,
            @Header(KafkaHeaders.OFFSET) long offset) {

        log.info("TRANSFER event received | Topic : {} | Partition : {} | Offset : {} | Customer : {}",
                 topic, partition, offset, event.getCustomerEmail());
        try {
            notificationService.sendNotification(event);
            log.info("TRANSFER notification sent | EventId : {}", event.getEventId());
        } catch (Exception ex) {
            log.error("Failed to process TRANSFER event | EventId : {} | Error : {}",
                      event.getEventId(), ex.getMessage());
        }
    }
}