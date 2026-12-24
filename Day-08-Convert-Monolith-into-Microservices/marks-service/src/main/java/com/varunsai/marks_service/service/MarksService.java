
package com.varunsai.marks_service.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.varunsai.marks_service.entity.Marks;
import com.varunsai.marks_service.repository.MarksRepository;

@Service
public class MarksService {

    private final MarksRepository marksRepository;

    public MarksService(MarksRepository marksRepository) {
        this.marksRepository = marksRepository;
    }

    public Marks createMarks(Marks marks) {
        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public Marks getMarksById(int id) {
        return marksRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Marks not found with ID: " + id));
    }

    public List<Marks> getMarksByStudentId(int studentId) {
        return marksRepository.findByStudentId(studentId);
    }

    public Marks updateMarks(int id, Marks updatedMarks) {
        Marks existingMarks = getMarksById(id);

        existingMarks.setStudentId(updatedMarks.getStudentId());
        existingMarks.setSubject(updatedMarks.getSubject());
        existingMarks.setMarksObtained(updatedMarks.getMarksObtained());
        existingMarks.setExamName(updatedMarks.getExamName());

        return marksRepository.save(existingMarks);
    }

    public void deleteMarks(int id) {
        Marks existingMarks = getMarksById(id);
        marksRepository.delete(existingMarks);
    }
}
