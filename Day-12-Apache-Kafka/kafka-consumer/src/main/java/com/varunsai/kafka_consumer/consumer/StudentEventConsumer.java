package com.varunsai.kafka_consumer.consumer;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class StudentEventConsumer {

    @KafkaListener(
        topics = "student-events",
        groupId = "student-consumer-group"
    )
    public void consumeStudentEvent(String message) {

        System.out.println("================================");
        System.out.println("STUDENT EVENT RECEIVED");
        System.out.println("Message: " + message);
        System.out.println("================================");
    }
}