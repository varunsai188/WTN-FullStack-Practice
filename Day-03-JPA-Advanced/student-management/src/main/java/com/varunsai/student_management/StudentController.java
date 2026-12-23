
package com.varunsai.student_management;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentRepository studentRepository;
    private final AddressRepository addressRepository;
    private final DepartmentRepository departmentRepository;
    private final CourseRepository courseRepository;

    // Constructor injection
    public StudentController(
            StudentRepository studentRepository,
            AddressRepository addressRepository,
            DepartmentRepository departmentRepository,
            CourseRepository courseRepository) {

        this.studentRepository = studentRepository;
        this.addressRepository = addressRepository;
        this.departmentRepository = departmentRepository;
        this.courseRepository = courseRepository;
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

    // Find students by department name
    @GetMapping("/department/{department}")
    public List<Student> getStudentsByDepartment(
            @PathVariable String department) {

        return studentRepository
                .findByDepartment_DepartmentName(department);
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

    // DAY 03 - EXERCISE 1: PAGINATION
    @GetMapping("/page")
    public Page<Student> getStudentsWithPagination(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        Pageable pageable = PageRequest.of(page, size);

        return studentRepository.findAll(pageable);
    }

    // DAY 03 - EXERCISE 1: SORTING
    @GetMapping("/sort")
    public List<Student> getStudentsWithSorting(
            @RequestParam(defaultValue = "studentName") String field,
            @RequestParam(defaultValue = "asc") String direction) {

        if (!field.equals("studentName") && !field.equals("marks")) {
            throw new IllegalArgumentException(
                    "Sort field must be studentName or marks");
        }

        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(field).descending()
                : Sort.by(field).ascending();

        return studentRepository.findAll(sort);
    }

    // DAY 03 - EXERCISE 2: CREATE DEPARTMENT
    @PostMapping("/departments")
    public ResponseEntity<Department> createDepartment(
            @RequestBody Department department) {

        Department savedDepartment =
                departmentRepository.save(department);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedDepartment);
    }

    // DAY 03 - EXERCISE 2: CREATE COURSE
    @PostMapping("/courses")
    public ResponseEntity<Course> createCourse(
            @RequestBody Course course) {

        Course savedCourse = courseRepository.save(course);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedCourse);
    }

    // DAY 03 - EXERCISE 2: ASSIGN ADDRESS TO STUDENT
    @PostMapping("/{id}/address")
    public ResponseEntity<Student> assignAddress(
            @PathVariable int id,
            @RequestBody Address address) {

        return studentRepository.findById(id)
                .map(student -> {

                    student.setAddress(address);

                    Student savedStudent =
                            studentRepository.save(student);

                    return ResponseEntity.ok(savedStudent);
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // DAY 03 - EXERCISE 2: ASSIGN DEPARTMENT TO STUDENT
    @PostMapping("/{id}/department/{departmentId}")
    public ResponseEntity<Student> assignDepartment(
            @PathVariable int id,
            @PathVariable int departmentId) {

        var studentOptional = studentRepository.findById(id);
        var departmentOptional =
                departmentRepository.findById(departmentId);

        if (studentOptional.isEmpty()
                || departmentOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Student student = studentOptional.get();
        Department department = departmentOptional.get();

        student.setDepartment(department);

        Student savedStudent =
                studentRepository.save(student);

        return ResponseEntity.ok(savedStudent);
    }

    // DAY 03 - EXERCISE 2: ASSIGN COURSE TO STUDENT
    @PostMapping("/{id}/courses/{courseId}")
    public ResponseEntity<Student> assignCourse(
            @PathVariable int id,
            @PathVariable int courseId) {

        var studentOptional = studentRepository.findById(id);
        var courseOptional = courseRepository.findById(courseId);

        if (studentOptional.isEmpty()
                || courseOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Student student = studentOptional.get();
        Course course = courseOptional.get();

        if (student.getCourses() == null) {
            student.setCourses(new ArrayList<>());
        }

        boolean alreadyAssigned = student.getCourses().stream()
                .anyMatch(existing ->
                        existing.getCourseId() == courseId);

        if (!alreadyAssigned) {
            student.getCourses().add(course);
        }

        Student savedStudent =
                studentRepository.save(student);

        return ResponseEntity.ok(savedStudent);
    }

    // DAY 03 - EXERCISE 3: CUSTOM JPQL QUERIES

    // Find students with marks above a specified value
    @GetMapping("/jpql/marks/{marks}")
    public List<Student> getStudentsByMarksJPQL(
            @PathVariable double marks) {

        return studentRepository.findStudentsWithMarksAbove(marks);
    }

    // Find students by department using JPQL
    @GetMapping("/jpql/department/{departmentName}")
    public List<Student> getStudentsByDepartmentJPQL(
            @PathVariable String departmentName) {

        return studentRepository
                .findStudentsByDepartmentJPQL(departmentName);
    }

    // Find students by course using JPQL
    @GetMapping("/jpql/course/{courseName}")
    public List<Student> getStudentsByCourseJPQL(
            @PathVariable String courseName) {

        return studentRepository.findStudentsByCourseName(courseName);
    }
}
