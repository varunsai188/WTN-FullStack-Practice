
package com.varunsai.student_management;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final Map<Integer, Student> students =
            new ConcurrentHashMap<>();

    // GET: Retrieve all students
    @GetMapping
    public List<Student> getAllStudents() {
        return new ArrayList<>(students.values());
    }

    // GET: Retrieve student by ID
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(
            @PathVariable int id) {

        Student student = students.get(id);

        if (student == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(student);
    }

    // POST: Add a new student
    @PostMapping
    public ResponseEntity<Student> addStudent(
            @RequestBody Student student) {

        if (students.containsKey(student.getStudentId())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }

        students.put(student.getStudentId(), student);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(student);
    }

    // PUT: Update an existing student
    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(
            @PathVariable int id,
            @RequestBody Student updatedStudent) {

        if (!students.containsKey(id)) {
            return ResponseEntity.notFound().build();
        }

        updatedStudent.setStudentId(id);
        students.put(id, updatedStudent);

        return ResponseEntity.ok(updatedStudent);
    }

    // DELETE: Delete a student
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(
            @PathVariable int id) {

        if (!students.containsKey(id)) {
            return ResponseEntity.notFound().build();
        }

        students.remove(id);

        return ResponseEntity.noContent().build();
    }
}
