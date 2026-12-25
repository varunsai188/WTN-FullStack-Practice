
package com.varunsai.kafka_producer.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.varunsai.kafka_producer.service.StudentProducer;

@RestController
@RequestMapping("/producer")
public class StudentProducerController {

    private final StudentProducer studentProducer;

    public StudentProducerController(StudentProducer studentProducer) {
        this.studentProducer = studentProducer;
    }

    @PostMapping("/send")
    public ResponseEntity<String> sendEvent(
            @RequestBody String message) {

        studentProducer.sendStudentEvent(message);

        return ResponseEntity.ok(
            "Student event sent successfully!"
        );
    }
}
