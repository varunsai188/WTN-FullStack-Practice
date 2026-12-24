
package com.varunsai.marks_service.client;

public record StudentResponse(
        Long studentId,
        String studentName,
        String email,
        double marks
) {
}
