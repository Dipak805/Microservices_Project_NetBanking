package com.bank.transaction.kafka;

import com.bank.transaction.util.AppConstants;
import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

@Configuration
public class KafkaTopicConfig {

    // Create deposit topic with 3 partitions and 1 replica
    @Bean
    public NewTopic depositTopic() {
        return TopicBuilder
                .name(AppConstants.TOPIC_DEPOSIT)
                .partitions(3)
                .replicas(1)
                .build();
    }

    // Create withdraw topic
    @Bean
    public NewTopic withdrawTopic() {
        return TopicBuilder
                .name(AppConstants.TOPIC_WITHDRAW)
                .partitions(3)
                .replicas(1)
                .build();
    }

    // Create transfer topic
    @Bean
    public NewTopic transferTopic() {
        return TopicBuilder
                .name(AppConstants.TOPIC_TRANSFER)
                .partitions(3)
                .replicas(1)
                .build();
    }
}