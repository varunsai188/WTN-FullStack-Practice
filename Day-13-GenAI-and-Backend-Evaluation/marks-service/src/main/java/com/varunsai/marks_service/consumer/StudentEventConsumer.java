package com.varunsai.marks_service.consumer;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

import com.varunsai.marks_service.event.StudentRegisteredEvent;

@Component
public class StudentEventConsumer {

    @KafkaListener(
            topics = "student-events",
            groupId = "marks-service-group"
    )
    public void consumeStudentEvent(StudentRegisteredEvent event) {

        System.out.println("==================================");
        System.out.println("Student Registration Event Received");
        System.out.println("Student ID   : " + event.getStudentId());
        System.out.println("Student Name : " + event.getStudentName());
        System.out.println("Email        : " + event.getEmail());
        System.out.println("Marks        : " + event.getMarks());
        System.out.println("==================================");
    }
}