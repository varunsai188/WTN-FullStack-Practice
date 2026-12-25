# Exercise 1: REST API test cases

**Prompt used:** "Generate test cases for Student, Course and Marks REST APIs, covering success, validation, duplicate and not-found cases."

Run them in this order on an empty database. The same cases are in the Postman collection.

| # | Request | Input | Expected | Actual |
|---|---------|-------|----------|--------|
| 1 | POST /api/students | valid student | 201 | |
| 2 | POST /api/students | same email again | 409 | |
| 3 | POST /api/students | email "bad" | 400 | |
| 4 | GET /api/students | none | 200 | |
| 5 | GET /api/students/1 | existing id | 200 | |
| 6 | GET /api/students/999 | unknown id | 404 | |
| 7 | PUT /api/students/1 | change department | 200 | |
| 8 | POST /api/courses | valid course | 201 | |
| 9 | GET /api/courses | none | 200 | |
| 10 | POST /api/marks | studentId 1, courseId 1, score 85 | 201 | |
| 11 | POST /api/marks | score 150 | 400 | |
| 12 | POST /api/marks | studentId 999 | 404 | |
| 13 | GET /api/marks/student/1 | existing id | 200 | |
| 14 | POST /api/marks (manual) | course-service stopped | 503 | |
