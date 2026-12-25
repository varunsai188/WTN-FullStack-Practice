# Exercise 4: Review of a service class

**Code given to GenAI (first draft)**
```java
@Service
public class StudentService {
    @Autowired
    StudentRepository repository;
    @Autowired
    KafkaTemplate<String, String> kafka;

    public Student create(Student s) {
        Student saved = repository.save(s);
        kafka.send("student-registered", "id=" + saved.getId());
        return saved;
    }

    public Student findById(Long id) {
        return repository.findById(id).get();
    }
}
```

**Prompt used:** "Review this Spring Boot service class and identify possible improvements."

| Finding | Improvement |
|---------|-------------|
| Field injection is hard to test | Constructor injection with final fields |
| No duplicate email check | Return 409 Conflict |
| `.get()` fails with a 500 error for unknown ids | Return 404 Not Found |
| Client could send an id and overwrite a record | Set id to null before saving |
| Kafka error could fail the request after the save | Catch and log it |

The improved version is in `student-service/.../StudentService.java`.

**Further improvements (not implemented):** request/response DTOs, pagination, authentication, the outbox pattern for reliable events.
