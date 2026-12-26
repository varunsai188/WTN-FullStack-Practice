
package com.student.student_backend.controller;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    private final List<Map<String, String>> students =
            new ArrayList<>();

    public StudentController() {
        students.add(createStudent(
                "2300030172",
                "Donthula Varun Sai",
                "Computer Science",
                "Full Stack Development",
                "varun@example.com"
        ));

        students.add(createStudent(
                "2300030173",
                "Rahul Kumar",
                "Information Technology",
                "Java Programming",
                "rahul@example.com"
        ));

        students.add(createStudent(
                "2300030174",
                "Priya Sharma",
                "Computer Science",
                "React JS",
                "priya@example.com"
        ));
    }

    private Map<String, String> createStudent(
            String id,
            String name,
            String department,
            String course,
            String email) {

        Map<String, String> student = new LinkedHashMap<>();

        student.put("id", id);
        student.put("name", name);
        student.put("department", department);
        student.put("course", course);
        student.put("email", email);

        return student;
    }

    // GET: Retrieve all students
    @GetMapping
    public Map<String, Object> getAllStudents() {

        Map<String, Object> response = new LinkedHashMap<>();

        response.put("message", "Students retrieved successfully");
        response.put("totalStudents", students.size());
        response.put("students", students);

        return response;
    }

    // GET: Retrieve student by ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentById(
            @PathVariable String id) {

        return students.stream()
                .filter(student -> student.get("id").equals(id))
                .findFirst()
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() ->
                        ResponseEntity.notFound().build());
    }

    // POST: Register a new student
    @PostMapping
    public ResponseEntity<?> addStudent(
            @RequestBody Map<String, String> studentData) {

        String id = studentData.get("id");

        if (id == null || id.isBlank()
                || !hasRequiredFields(studentData)) {
            return ResponseEntity.badRequest()
                    .body("All student details are required.");
        }

        boolean exists = students.stream()
                .anyMatch(student -> student.get("id").equals(id));

        if (exists) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Student ID already exists.");
        }

        Map<String, String> student = createStudent(
                id,
                studentData.get("name"),
                studentData.get("department"),
                studentData.get("course"),
                studentData.get("email")
        );

        students.add(student);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(student);
    }

    // PUT: Update student details
    @PutMapping("/{id}")
    public ResponseEntity<?> updateStudent(
            @PathVariable String id,
            @RequestBody Map<String, String> studentData) {

        if (!hasRequiredFields(studentData)) {
            return ResponseEntity.badRequest()
                    .body("All student details are required.");
        }

        for (Map<String, String> student : students) {

            if (student.get("id").equals(id)) {

                student.put("name", studentData.get("name"));
                student.put("department", studentData.get("department"));
                student.put("course", studentData.get("course"));
                student.put("email", studentData.get("email"));

                return ResponseEntity.ok(student);
            }
        }

        return ResponseEntity.notFound().build();
    }

    // DELETE: Delete a student
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteStudent(
            @PathVariable String id) {

        boolean removed = students.removeIf(
                student -> student.get("id").equals(id)
        );

        if (removed) {
            return ResponseEntity.ok(
                    "Student deleted successfully."
            );
        }

        return ResponseEntity.notFound().build();
    }

    // Validate required student fields
    private boolean hasRequiredFields(
            Map<String, String> data) {

        return data.get("name") != null
                && !data.get("name").isBlank()
                && data.get("department") != null
                && !data.get("department").isBlank()
                && data.get("course") != null
                && !data.get("course").isBlank()
                && data.get("email") != null
                && !data.get("email").isBlank();
    }
}
