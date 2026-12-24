package com.varunsai.student_management;

public class MarksNotFoundException extends RuntimeException {

    public MarksNotFoundException(String message) {
        super(message);
    }
}