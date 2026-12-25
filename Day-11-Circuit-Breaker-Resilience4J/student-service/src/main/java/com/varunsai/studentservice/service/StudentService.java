
package com.varunsai.studentservice.service;

import java.util.List;
import java.util.Map;

import org.springframework.cloud.client.circuitbreaker.CircuitBreakerFactory;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.varunsai.studentservice.entity.Student;
import com.varunsai.studentservice.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final RestClient restClient;
    private final CircuitBreakerFactory<?, ?> circuitBreakerFactory;

    public StudentService(
            StudentRepository studentRepository,
            RestClient.Builder restClientBuilder,
            CircuitBreakerFactory<?, ?> circuitBreakerFactory) {

        this.studentRepository = studentRepository;
        this.restClient = restClientBuilder.build();
        this.circuitBreakerFactory = circuitBreakerFactory;
    }

    public Student createStudent(Student student) {
        student.setStudentId(null);
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
            .orElseThrow(() ->
                new RuntimeException("Student not found: " + id));
    }

    public Student updateStudent(Long id, Student student) {
        Student existing = getStudentById(id);

        existing.setStudentName(student.getStudentName());
        existing.setEmail(student.getEmail());
        existing.setMarks(student.getMarks());

        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        Student existing = getStudentById(id);
        studentRepository.delete(existing);
    }

    public List<Map<String, Object>> getAllCourses() {

        return circuitBreakerFactory
            .create("courseService")
            .run(
                () -> restClient.get()
                    .uri("http://course-service/courses")
                    .retrieve()
                    .body(new ParameterizedTypeReference<
                        List<Map<String, Object>>>() {}),
                throwable -> getCourseFallback()
            );
    }

    private List<Map<String, Object>> getCourseFallback() {

        return List.of(
            Map.of(
                "message",
                "Course Service is currently unavailable. Please try again later."
            )
        );
    }
}
