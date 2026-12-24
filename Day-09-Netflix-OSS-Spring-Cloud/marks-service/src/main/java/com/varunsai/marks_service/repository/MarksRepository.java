
package com.varunsai.marks_service.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.varunsai.marks_service.entity.Marks;

@Repository
public interface MarksRepository extends JpaRepository<Marks, Integer> {

    List<Marks> findByStudentId(int studentId);
}
