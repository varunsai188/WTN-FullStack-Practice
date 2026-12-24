
package com.varunsai.student_management;

import org.springframework.stereotype.Service;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Create a student
    public Student createStudent(Student student) {

        if (studentRepository.existsById(student.getStudentId())) {
            throw new DuplicateStudentException(
                    "Student already exists with ID: " + student.getStudentId());
        }

        if (!Double.isFinite(student.getMarks())
                || student.getMarks() < 0
                || student.getMarks() > 100) {
            throw new InvalidMarksException(
                    "Marks must be between 0 and 100");
        }

        return studentRepository.save(student);
    }

    // Retrieve a student
    public Student getStudentById(int id) {

        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(
                        "Student not found with ID: " + id));
    }

    // Delete a student
    public void deleteStudent(int id) {

        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(
                    "Student not found with ID: " + id);
        }

        studentRepository.deleteById(id);
    }
}
