package com.varunsai.student_management;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Integer> {

    // Find students by department
    List<Student> findByDepartment(String department);

    // Find students by name
    List<Student> findByStudentName(String studentName);

    // Find students with marks greater than a value
    List<Student> findByMarksGreaterThan(double marks);
}