
package com.varunsai.studentservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.varunsai.studentservice.entity.Student;

public interface StudentRepository
        extends JpaRepository<Student, Long> {
}
