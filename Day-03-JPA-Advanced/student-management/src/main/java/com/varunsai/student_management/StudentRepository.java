
package com.varunsai.student_management;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface StudentRepository extends JpaRepository<Student, Integer> {

    // Find students by department name
    List<Student> findByDepartment_DepartmentName(String departmentName);

    // Find students by name
    List<Student> findByStudentName(String studentName);

    // Find students with marks greater than a value
    List<Student> findByMarksGreaterThan(double marks);

    // DAY 03 - EXERCISE 3: JPQL QUERY
    // Find students whose marks are greater than the given value
    @Query("SELECT s FROM Student s WHERE s.marks > :marks")
    List<Student> findStudentsWithMarksAbove(
            @Param("marks") double marks);

    // DAY 03 - EXERCISE 3: JPQL QUERY
    // Find students by department name
    @Query("SELECT s FROM Student s WHERE LOWER(s.department.departmentName) = LOWER(:departmentName)")
    List<Student> findStudentsByDepartmentJPQL(
            @Param("departmentName") String departmentName);

    // DAY 03 - EXERCISE 3: JPQL QUERY
    // Find students enrolled in a particular course
    @Query("SELECT s FROM Student s JOIN s.courses c WHERE LOWER(c.courseName) = LOWER(:courseName)")
    List<Student> findStudentsByCourseName(
            @Param("courseName") String courseName);
}
