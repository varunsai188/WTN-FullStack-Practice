
package com.varunsai.marks_service.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.varunsai.marks_service.client.StudentResponse;
import com.varunsai.marks_service.entity.Marks;
import com.varunsai.marks_service.service.MarksService;

@RestController
@RequestMapping("/marks")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    @PostMapping
    public ResponseEntity<Marks> createMarks(@RequestBody Marks marks) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(marksService.createMarks(marks));
    }

    @GetMapping
    public List<Marks> getAllMarks() {
        return marksService.getAllMarks();
    }

    @GetMapping("/{id}")
    public Marks getMarksById(@PathVariable int id) {
        return marksService.getMarksById(id);
    }

    @GetMapping("/student/{studentId}")
    public List<Marks> getMarksByStudentId(
            @PathVariable int studentId) {
        return marksService.getMarksByStudentId(studentId);
    }

    @PutMapping("/{id}")
    public Marks updateMarks(
            @PathVariable int id,
            @RequestBody Marks marks) {
        return marksService.updateMarks(id, marks);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMarks(@PathVariable int id) {
        marksService.deleteMarks(id);
        return ResponseEntity.noContent().build();
    }

    // Fetch student details from Student Service through Eureka
    @GetMapping("/student-details/{studentId}")
    public StudentResponse getStudentDetails(
            @PathVariable Long studentId) {
        return marksService.getStudentDetails(studentId);
    }
}
