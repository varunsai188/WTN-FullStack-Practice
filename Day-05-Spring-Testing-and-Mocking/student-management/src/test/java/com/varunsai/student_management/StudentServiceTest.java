
package com.varunsai.student_management;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    // Create a valid test student
    private Student createTestStudent() {

        Student student = new Student();
        student.setStudentId(101);
        student.setStudentName("Ravi Kumar");
        student.setEmail("ravi@gmail.com");
        student.setMarks(95.0);

        return student;
    }

    // TEST 1: Student creation
    @Test
    void testCreateStudent() {

        Student student = createTestStudent();

        when(studentRepository.existsById(101))
                .thenReturn(false);

        when(studentRepository.save(student))
                .thenReturn(student);

        Student result = studentService.createStudent(student);

        assertNotNull(result);
        assertEquals(101, result.getStudentId());
        assertEquals("Ravi Kumar", result.getStudentName());

        verify(studentRepository).existsById(101);
        verify(studentRepository).save(student);
    }

    // TEST 2: Student retrieval
    @Test
    void testGetStudentById() {

        Student student = createTestStudent();

        when(studentRepository.findById(101))
                .thenReturn(Optional.of(student));

        Student result = studentService.getStudentById(101);

        assertNotNull(result);
        assertEquals(101, result.getStudentId());
        assertEquals("Ravi Kumar", result.getStudentName());

        verify(studentRepository).findById(101);
    }

    // TEST 3: Student not found
    @Test
    void testStudentNotFound() {

        when(studentRepository.findById(999))
                .thenReturn(Optional.empty());

        StudentNotFoundException exception = assertThrows(
                StudentNotFoundException.class,
                () -> studentService.getStudentById(999)
        );

        assertEquals(
                "Student not found with ID: 999",
                exception.getMessage()
        );

        verify(studentRepository).findById(999);
    }

    // TEST 4: Student deletion
    @Test
    void testDeleteStudent() {

        when(studentRepository.existsById(101))
                .thenReturn(true);

        assertDoesNotThrow(
                () -> studentService.deleteStudent(101)
        );

        verify(studentRepository).existsById(101);
        verify(studentRepository).deleteById(101);
    }

    // TEST 5: Duplicate student
    @Test
    void testDuplicateStudent() {

        Student student = createTestStudent();

        when(studentRepository.existsById(101))
                .thenReturn(true);

        DuplicateStudentException exception = assertThrows(
                DuplicateStudentException.class,
                () -> studentService.createStudent(student)
        );

        assertEquals(
                "Student already exists with ID: 101",
                exception.getMessage()
        );

        verify(studentRepository).existsById(101);
        verify(studentRepository, never())
                .save(any(Student.class));
    }
}
