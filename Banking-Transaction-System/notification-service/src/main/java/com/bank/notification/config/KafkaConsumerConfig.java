package com.bank.notification.config;

import com.bank.notification.dto.BankingEvent;
import com.bank.notification.util.AppConstants;
import org.apache.kafka.clients.consumer.ConsumerConfig;
import org.apache.kafka.common.serialization.StringDeserializer;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.annotation.EnableKafka;
import org.springframework.kafka.config.ConcurrentKafkaListenerContainerFactory;
import org.springframework.kafka.core.ConsumerFactory;
import org.springframework.kafka.core.DefaultKafkaConsumerFactory;
import org.springframework.kafka.support.serializer.JsonDeserializer;

import java.util.HashMap;
import java.util.Map;

@EnableKafka
@Configuration
public class KafkaConsumerConfig {

    @Value("${spring.kafka.bootstrap-servers}")
    private String bootstrapServers;

    // Consumer Factory — how to create a Kafka consumer
    @Bean
    public ConsumerFactory<String, BankingEvent> consumerFactory() {

        JsonDeserializer<BankingEvent> deserializer =
                new JsonDeserializer<>(BankingEvent.class);

        // Trust all packages (accept events from any service)
        deserializer.addTrustedPackages("*");
        deserializer.setUseTypeMapperForKey(false);

        Map<String, Object> config = new HashMap<>();
        config.put(ConsumerConfig.BOOTSTRAP_SERVERS_CONFIG,
                   bootstrapServers);
        config.put(ConsumerConfig.GROUP_ID_CONFIG,
                   AppConstants.GROUP_ID);
        config.put(ConsumerConfig.KEY_DESERIALIZER_CLASS_CONFIG,
                   StringDeserializer.class);
        config.put(ConsumerConfig.VALUE_DESERIALIZER_CLASS_CONFIG,
                   deserializer);

        // Read from beginning if no offset found
        config.put(ConsumerConfig.AUTO_OFFSET_RESET_CONFIG, "earliest");

        // Manual acknowledgment for reliability
        config.put(ConsumerConfig.ENABLE_AUTO_COMMIT_CONFIG, false);

        return new DefaultKafkaConsumerFactory<>(
                config,
                new StringDeserializer(),
                deserializer);
    }

    // Listener Container Factory — manages listener threads
    @Bean
    public ConcurrentKafkaListenerContainerFactory<String, BankingEvent>
           kafkaListenerContainerFactory() {

        ConcurrentKafkaListenerContainerFactory<String, BankingEvent>
                factory = new ConcurrentKafkaListenerContainerFactory<>();

        factory.setConsumerFactory(consumerFactory());

        // 3 concurrent threads to process messages in parallel
        factory.setConcurrency(3);

        return factory;
    }
}