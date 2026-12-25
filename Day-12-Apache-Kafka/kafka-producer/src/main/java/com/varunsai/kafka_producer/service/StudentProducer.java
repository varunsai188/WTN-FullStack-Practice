
package com.varunsai.kafka_producer.service;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class StudentProducer {

    private static final String TOPIC = "student-events";

    private final KafkaTemplate<String, String> kafkaTemplate;

    public StudentProducer(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void sendStudentEvent(String message) {
        kafkaTemplate.send(TOPIC, message);
        System.out.println("Student event sent: " + message);
    }
}
