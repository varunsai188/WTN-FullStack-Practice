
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

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/students")
@Tag(name = "Student Management", description = "APIs for managing students, departments, courses and academic records")
public class StudentController {

    private final StudentRepository studentRepository;
    private final AddressRepository addressRepository;
    private final DepartmentRepository departmentRepository;
    private final CourseRepository courseRepository;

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
    @Operation(summary = "Get all students", description = "Retrieves all student records from the database.")
    @ApiResponse(responseCode = "200", description = "Students retrieved successfully",
            content = @Content(array = @ArraySchema(schema = @Schema(implementation = Student.class))))
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // GET: Retrieve student by ID
    @GetMapping("/{id}")
    @Operation(summary = "Get student by ID", description = "Retrieves a student using their unique ID.")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student found",
                content = @Content(schema = @Schema(implementation = Student.class))),
        @ApiResponse(responseCode = "404", description = "Student not found")
    })
    public ResponseEntity<Student> getStudentById(
            @Parameter(description = "Unique student ID", example = "101")
            @PathVariable int id) {

        Student student = studentRepository.findById(id)
                .orElseThrow(() ->
                        new StudentNotFoundException(
                                "Student not found with ID: " + id));

        return ResponseEntity.ok(student);
    }

    // POST: Add a new student
    @PostMapping
    @Operation(summary = "Create student", description = "Creates a new student after validating the submitted details.")
    @ApiResponses({
        @ApiResponse(responseCode = "201", description = "Student created successfully",
                content = @Content(schema = @Schema(implementation = Student.class))),
        @ApiResponse(responseCode = "400", description = "Invalid student details"),
        @ApiResponse(responseCode = "409", description = "Student ID already exists")
    })
    public ResponseEntity<Student> addStudent(
            @io.swagger.v3.oas.annotations.parameters.RequestBody(
                    description = "Student information to create",
                    required = true,
                    content = @Content(schema = @Schema(implementation = Student.class)))
            @Valid @RequestBody Student student) {

        if (studentRepository.existsById(student.getStudentId())) {
            throw new DuplicateStudentException(
                    "Student already exists with ID: "
                            + student.getStudentId());
        }

        if (!Double.isFinite(student.getMarks())
                || student.getMarks() < 0
                || student.getMarks() > 100) {

            throw new InvalidMarksException(
                    "Marks must be between 0 and 100");
        }

        Student savedStudent = studentRepository.save(student);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedStudent);
    }

    // PUT: Update an existing student
    @PutMapping("/{id}")
    @Operation(summary = "Update student", description = "Updates the details of an existing student.")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student updated successfully",
                content = @Content(schema = @Schema(implementation = Student.class))),
        @ApiResponse(responseCode = "400", description = "Invalid student details"),
        @ApiResponse(responseCode = "404", description = "Student not found")
    })
    public ResponseEntity<Student> updateStudent(
            @Parameter(description = "ID of the student to update", example = "101")
            @PathVariable int id,
            @Valid @RequestBody Student updatedStudent) {

        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(
                    "Student not found with ID: " + id);
        }

        if (!Double.isFinite(updatedStudent.getMarks())
                || updatedStudent.getMarks() < 0
                || updatedStudent.getMarks() > 100) {

            throw new InvalidMarksException(
                    "Marks must be between 0 and 100");
        }

        updatedStudent.setStudentId(id);

        Student savedStudent =
                studentRepository.save(updatedStudent);

        return ResponseEntity.ok(savedStudent);
    }

    // DELETE: Delete a student
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete student", description = "Deletes a student using their unique ID.")
    @ApiResponses({
        @ApiResponse(responseCode = "204", description = "Student deleted successfully"),
        @ApiResponse(responseCode = "404", description = "Student not found")
    })
    public ResponseEntity<Void> deleteStudent(
            @Parameter(description = "ID of the student to delete", example = "101")
            @PathVariable int id) {

        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(
                    "Student not found with ID: " + id);
        }

        studentRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }

    // Find students by department name
    @GetMapping("/department/{department}")
    @Operation(summary = "Find students by department")
    @ApiResponse(responseCode = "200", description = "Students retrieved successfully")
    public List<Student> getStudentsByDepartment(
            @Parameter(description = "Department name", example = "CSE")
            @PathVariable String department) {

        return studentRepository.findByDepartment_DepartmentName(department);
    }

    // Find students by name
    @GetMapping("/name/{studentName}")
    @Operation(summary = "Find students by name")
    @ApiResponse(responseCode = "200", description = "Students retrieved successfully")
    public List<Student> getStudentsByName(
            @Parameter(description = "Student name", example = "Ravi Kumar")
            @PathVariable String studentName) {

        return studentRepository.findByStudentName(studentName);
    }

    // Find students with marks greater than a value
    @GetMapping("/marks-greater-than/{marks}")
    @Operation(summary = "Find students by minimum marks")
    @ApiResponse(responseCode = "200", description = "Students retrieved successfully")
    public List<Student> getStudentsByMarksGreaterThan(
            @Parameter(description = "Minimum marks", example = "80")
            @PathVariable double marks) {

        return studentRepository.findByMarksGreaterThan(marks);
    }

    // Pagination
    @GetMapping("/page")
    @Operation(summary = "Get students with pagination")
    @ApiResponse(responseCode = "200", description = "Paginated student records retrieved")
    public Page<Student> getStudentsWithPagination(
            @Parameter(description = "Page number starting from 0", example = "0")
            @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Number of records per page", example = "5")
            @RequestParam(defaultValue = "5") int size) {

        Pageable pageable = PageRequest.of(page, size);
        return studentRepository.findAll(pageable);
    }

    // Sorting
    @GetMapping("/sort")
    @Operation(summary = "Get students with sorting")
    @ApiResponse(responseCode = "200", description = "Sorted student records retrieved")
    public List<Student> getStudentsWithSorting(
            @Parameter(description = "Sort field: studentName or marks", example = "studentName")
            @RequestParam(defaultValue = "studentName") String field,
            @Parameter(description = "Sort direction: asc or desc", example = "asc")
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

    // Create department
    @PostMapping("/departments")
    @Operation(summary = "Create department")
    @ApiResponse(responseCode = "201", description = "Department created",
            content = @Content(schema = @Schema(implementation = Department.class)))
    public ResponseEntity<Department> createDepartment(
            @RequestBody Department department) {

        Department savedDepartment = departmentRepository.save(department);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedDepartment);
    }

    // Create course
    @PostMapping("/courses")
    @Operation(summary = "Create course")
    @ApiResponse(responseCode = "201", description = "Course created",
            content = @Content(schema = @Schema(implementation = Course.class)))
    public ResponseEntity<Course> createCourse(
            @RequestBody Course course) {

        Course savedCourse = courseRepository.save(course);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedCourse);
    }

    // Assign address
    @PostMapping("/{id}/address")
    @Operation(summary = "Assign address to student")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Address assigned"),
        @ApiResponse(responseCode = "404", description = "Student not found")
    })
    public ResponseEntity<Student> assignAddress(
            @PathVariable int id,
            @RequestBody Address address) {

        Student student = studentRepository.findById(id)
                .orElseThrow(() ->
                        new StudentNotFoundException(
                                "Student not found with ID: " + id));

        student.setAddress(address);
        Student savedStudent = studentRepository.save(student);

        return ResponseEntity.ok(savedStudent);
    }

    // Assign department
    @PostMapping("/{id}/department/{departmentId}")
    @Operation(summary = "Assign department to student")
    @ApiResponse(responseCode = "200", description = "Department assigned")
    public ResponseEntity<Student> assignDepartment(
            @PathVariable int id,
            @PathVariable int departmentId) {

        Student student = studentRepository.findById(id)
                .orElseThrow(() ->
                        new StudentNotFoundException(
                                "Student not found with ID: " + id));

        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Department not found with ID: " + departmentId));

        student.setDepartment(department);
        Student savedStudent = studentRepository.save(student);

        return ResponseEntity.ok(savedStudent);
    }

    // Assign course
    @PostMapping("/{id}/courses/{courseId}")
    @Operation(summary = "Assign course to student")
    @ApiResponse(responseCode = "200", description = "Course assigned")
    public ResponseEntity<Student> assignCourse(
            @PathVariable int id,
            @PathVariable int courseId) {

        Student student = studentRepository.findById(id)
                .orElseThrow(() ->
                        new StudentNotFoundException(
                                "Student not found with ID: " + id));

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Course not found with ID: " + courseId));

        if (student.getCourses() == null) {
            student.setCourses(new ArrayList<>());
        }

        boolean alreadyAssigned = student.getCourses().stream()
                .anyMatch(existing -> existing.getCourseId() == courseId);

        if (!alreadyAssigned) {
            student.getCourses().add(course);
        }

        Student savedStudent = studentRepository.save(student);
        return ResponseEntity.ok(savedStudent);
    }

    // JPQL: Find students by marks
    @GetMapping("/jpql/marks/{marks}")
    @Operation(summary = "Find students using JPQL by marks")
    @ApiResponse(responseCode = "200", description = "Matching students retrieved")
    public List<Student> getStudentsByMarksJPQL(
            @PathVariable double marks) {

        return studentRepository.findStudentsWithMarksAbove(marks);
    }

    // JPQL: Find students by department
    @GetMapping("/jpql/department/{departmentName}")
    @Operation(summary = "Find students using JPQL by department")
    @ApiResponse(responseCode = "200", description = "Matching students retrieved")
    public List<Student> getStudentsByDepartmentJPQL(
            @PathVariable String departmentName) {

        return studentRepository.findStudentsByDepartmentJPQL(departmentName);
    }

    // JPQL: Find students by course
    @GetMapping("/jpql/course/{courseName}")
    @Operation(summary = "Find students using JPQL by course")
    @ApiResponse(responseCode = "200", description = "Matching students retrieved")
    public List<Student> getStudentsByCourseJPQL(
            @PathVariable String courseName) {

        return studentRepository.findStudentsByCourseName(courseName);
    }
}
