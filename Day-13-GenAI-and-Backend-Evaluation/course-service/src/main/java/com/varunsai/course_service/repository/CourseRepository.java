package com.varunsai.course_service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.varunsai.course_service.entity.Course;

public interface CourseRepository extends JpaRepository<Course, Long> {
}