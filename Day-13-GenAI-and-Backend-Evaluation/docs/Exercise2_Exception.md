# Exercise 2: Explaining a Spring Boot exception

**Sample exception**
```
org.springframework.beans.factory.UnsatisfiedDependencyException: Error creating bean with name 'studentController'
...
Caused by: org.springframework.beans.factory.NoSuchBeanDefinitionException:
No qualifying bean of type 'com.example.student.StudentService' available
```

**Prompt used:** "Explain this Spring Boot exception and give debugging steps."

**Explanation:** `StudentController` needs a `StudentService` in its constructor, but Spring has no such bean, so the application cannot start.

**Debugging steps**
1. Read the last "Caused by" line first. It names the real problem.
2. Check that `StudentService` has `@Service`.
3. Check that it is in the same package as the `@SpringBootApplication` class, or a sub-package.
4. Check that no `@Profile` or `@Conditional` annotation is excluding it.
5. Run `mvn clean package` to remove stale classes.
6. If still failing, run with `--debug` and read the condition report.

**How to reproduce:** remove `@Service` from `StudentService`, start the service, take a screenshot, then restore the annotation.
