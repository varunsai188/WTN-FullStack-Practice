
package com.varunsai.studentservice.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.varunsai.studentservice.entity.Student;
import com.varunsai.studentservice.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student createStudent(Student student) {
        student.setStudentId(null);
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
            .orElseThrow(() ->
                new RuntimeException("Student not found: " + id));
    }

    public Student updateStudent(Long id, Student student) {
        Student existing = getStudentById(id);

        existing.setStudentName(student.getStudentName());
        existing.setEmail(student.getEmail());
        existing.setMarks(student.getMarks());

        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        Student existing = getStudentById(id);
        studentRepository.delete(existing);
    }
}
