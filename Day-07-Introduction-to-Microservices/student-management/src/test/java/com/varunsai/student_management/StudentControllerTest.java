
package com.varunsai.student_management;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private StudentRepository studentRepository;

    // TEST 1: Retrieve all students
    @Test
    void testGetAllStudents() throws Exception {

        mockMvc.perform(get("/students"))
                .andExpect(status().isOk());
    }

    // TEST 2: Retrieve student by ID
    @Test
    void testGetStudentById() throws Exception {

        mockMvc.perform(get("/students/101"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentId").value(101));
    }

    // TEST 3: Student not found
    @Test
    void testStudentNotFound() throws Exception {

        mockMvc.perform(get("/students/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message")
                        .value("Student not found with ID: 999"));
    }

    // TEST 4: Create a student
    @Test
    void testCreateStudent() throws Exception {

        studentRepository.findById(951)
                .ifPresent(studentRepository::delete);

        String studentJson = """
                {
                    "studentId": 951,
                    "studentName": "MockMvc Student",
                    "email": "mockmvc@gmail.com",
                    "marks": 90.0
                }
                """;

        mockMvc.perform(post("/students")
                .contentType(MediaType.APPLICATION_JSON)
                .content(studentJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentId").value(951))
                .andExpect(jsonPath("$.studentName")
                        .value("MockMvc Student"));
    }

    // TEST 5: Invalid student data
    @Test
    void testInvalidStudentData() throws Exception {

        String invalidStudentJson = """
                {
                    "studentId": 952,
                    "studentName": "",
                    "email": "invalid-email",
                    "marks": 90.0
                }
                """;

        mockMvc.perform(post("/students")
                .contentType(MediaType.APPLICATION_JSON)
                .content(invalidStudentJson))
                .andExpect(status().isBadRequest());
    }

    // TEST 6: Update a student
    @Test
    void testUpdateStudent() throws Exception {

        String studentJson = """
                {
                    "studentId": 101,
                    "studentName": "Updated Ravi Kumar",
                    "email": "ravi.updated@gmail.com",
                    "marks": 96.0
                }
                """;

        mockMvc.perform(put("/students/101")
                .contentType(MediaType.APPLICATION_JSON)
                .content(studentJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName")
                        .value("Updated Ravi Kumar"));
    }

    // TEST 7: Delete a student
    @Test
    void testDeleteStudent() throws Exception {

        studentRepository.findById(953)
                .ifPresent(studentRepository::delete);

        Student student = new Student();
        student.setStudentId(953);
        student.setStudentName("Delete Test Student");
        student.setEmail("delete.test@gmail.com");
        student.setMarks(85.0);

        studentRepository.saveAndFlush(student);

        mockMvc.perform(delete("/students/953"))
                .andExpect(status().isNoContent());
    }
}
