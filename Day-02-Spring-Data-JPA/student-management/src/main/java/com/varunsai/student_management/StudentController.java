
package com.varunsai.student_management;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentRepository studentRepository;

    // Constructor injection
    public StudentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // GET: Retrieve all students
    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // GET: Retrieve student by ID
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(
            @PathVariable int id) {

        return studentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // POST: Add a new student
    @PostMapping
    public ResponseEntity<Student> addStudent(
            @RequestBody Student student) {

        if (studentRepository.existsById(student.getStudentId())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }

        Student savedStudent = studentRepository.save(student);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedStudent);
    }

    // PUT: Update an existing student
    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(
            @PathVariable int id,
            @RequestBody Student updatedStudent) {

        if (!studentRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        updatedStudent.setStudentId(id);

        Student savedStudent = studentRepository.save(updatedStudent);

        return ResponseEntity.ok(savedStudent);
    }

    // DELETE: Delete a student
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(
            @PathVariable int id) {

        if (!studentRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        studentRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }

    // Find students by department
    @GetMapping("/department/{department}")
    public List<Student> getStudentsByDepartment(
            @PathVariable String department) {

        return studentRepository.findByDepartment(department);
    }

    // Find students by name
    @GetMapping("/name/{studentName}")
    public List<Student> getStudentsByName(
            @PathVariable String studentName) {

        return studentRepository.findByStudentName(studentName);
    }

    // Find students with marks greater than a value
    @GetMapping("/marks-greater-than/{marks}")
    public List<Student> getStudentsByMarksGreaterThan(
            @PathVariable double marks) {

        return studentRepository.findByMarksGreaterThan(marks);
    }
}
