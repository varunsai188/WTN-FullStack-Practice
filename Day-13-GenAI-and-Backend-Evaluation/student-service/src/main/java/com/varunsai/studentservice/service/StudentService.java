
package com.varunsai.studentservice.service;

import java.util.List;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import com.varunsai.studentservice.entity.Student;
import com.varunsai.studentservice.event.StudentRegisteredEvent;
import com.varunsai.studentservice.repository.StudentRepository;

@Service
public class StudentService {

    private static final String TOPIC = "student-events";

    private final StudentRepository studentRepository;

    private final KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate;

    public StudentService(
            StudentRepository studentRepository,
            KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate) {

        this.studentRepository = studentRepository;
        this.kafkaTemplate = kafkaTemplate;
    }

    // Create student and publish Kafka event
    public Student createStudent(Student student) {

        student.setStudentId(null);

        // Save student in MySQL
        Student savedStudent = studentRepository.save(student);

        // Create student registration event
        StudentRegisteredEvent event = new StudentRegisteredEvent(
                savedStudent.getStudentId(),
                savedStudent.getStudentName(),
                savedStudent.getEmail(),
                savedStudent.getMarks()
        );

        // Publish event to Kafka
        kafkaTemplate.send(
                TOPIC,
                savedStudent.getStudentId().toString(),
                event
        );

        return savedStudent;
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Get student by ID
    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Student not found: " + id));
    }

    // Update student
    public Student updateStudent(Long id, Student student) {

        Student existing = getStudentById(id);

        existing.setStudentName(student.getStudentName());
        existing.setEmail(student.getEmail());
        existing.setMarks(student.getMarks());

        return studentRepository.save(existing);
    }

    // Delete student
    public void deleteStudent(Long id) {

        Student existing = getStudentById(id);

        studentRepository.delete(existing);
    }
}
