
package com.varunsai.student_management;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class MarksService {

    private final MarksRepository marksRepository;
    private final StudentRepository studentRepository;

    public MarksService(
            MarksRepository marksRepository,
            StudentRepository studentRepository) {
        this.marksRepository = marksRepository;
        this.studentRepository = studentRepository;
    }

    public Marks createMarks(Marks marks) {

        if (!studentRepository.existsById(marks.getStudentId())) {
            throw new StudentNotFoundException(
                "Student not found with ID: " + marks.getStudentId()
            );
        }

        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public Marks getMarksById(Long id) {
        return marksRepository.findById(id)
            .orElseThrow(() ->
                new MarksNotFoundException(
                    "Marks record not found with ID: " + id
                )
            );
    }

    public List<Marks> getMarksByStudent(Integer studentId) {

        if (!studentRepository.existsById(studentId)) {
            throw new StudentNotFoundException(
                "Student not found with ID: " + studentId
            );
        }

        return marksRepository.findByStudentId(studentId);
    }

    public Marks updateMarks(Long id, Marks updatedMarks) {

        Marks existing = getMarksById(id);

        if (!studentRepository.existsById(updatedMarks.getStudentId())) {
            throw new StudentNotFoundException(
                "Student not found with ID: " + updatedMarks.getStudentId()
            );
        }

        existing.setStudentId(updatedMarks.getStudentId());
        existing.setSubject(updatedMarks.getSubject());
        existing.setMarksObtained(updatedMarks.getMarksObtained());
        existing.setExamName(updatedMarks.getExamName());

        return marksRepository.save(existing);
    }

    public void deleteMarks(Long id) {

        Marks existing = getMarksById(id);

        marksRepository.delete(existing);
    }
}
