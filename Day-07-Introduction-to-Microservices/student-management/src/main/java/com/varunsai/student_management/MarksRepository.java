package com.varunsai.student_management;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface MarksRepository extends JpaRepository<Marks, Long> {

    List<Marks> findByStudentId(Integer studentId);

    List<Marks> findBySubject(String subject);
}