# Student Management Microservices

## 1. Software required
| Software | Version | Purpose |
|----------|---------|---------|
| JDK (Eclipse Temurin) | 21 | Run Java |
| Apache Maven | 3.9 or later | Build |
| IntelliJ IDEA Community (or VS Code) | latest | Editor |
| Docker Desktop | latest | Runs MySQL and Kafka |
| Postman | latest | API testing |
| Git + GitHub account | latest | Submission |

Stack: Spring Boot 4.2.1, Spring Cloud 2026.0.1, springdoc 3.3.0.

## 2. Install and check
Install the software, set `JAVA_HOME`, add Maven's `bin` folder to `Path`, then open a new terminal:
```
java -version
mvn -version
docker --version
git --version
```

## 3. Create the folder
```
mkdir C:\Projects
cd C:\Projects
```
Extract `student-management.zip` here, then `cd student-management`.
Open the folder in IntelliJ (File > Open) and let Maven download the dependencies.

Layout: `eureka-server`, `api-gateway`, `student-service`, `course-service`, `marks-service`, `database`, `postman`, `docs`.

## 4. Start MySQL and Kafka
Start Docker Desktop, then:
```
docker compose up -d
docker compose ps
```
The database script runs automatically the first time. If port 3306 is busy, stop your local MySQL.

## 5. Build and test
```
mvn clean package
```
Expect BUILD SUCCESS. Screenshot the test results.

## 6. Run (one terminal each, in this order)
```
mvn -pl eureka-server spring-boot:run
mvn -pl student-service spring-boot:run
mvn -pl course-service spring-boot:run
mvn -pl marks-service spring-boot:run
mvn -pl api-gateway spring-boot:run
```
Open http://localhost:8761 and wait until the four clients are listed. Allow about 30 seconds more before calling the gateway.

## 7. Swagger
- Student: http://localhost:8081/swagger-ui.html
- Course: http://localhost:8082/swagger-ui.html
- Marks: http://localhost:8083/swagger-ui.html

## 8. Postman
Import `postman/student-management.postman_collection.json` and click Run collection (empty database).

## 9. Check Kafka and Resilience4j
- After adding marks, the student-service log shows `Notification received`.
- Stop course-service and add marks: you get 503. Restart it and it recovers.

## 10. Push to GitHub
Create an empty repository on github.com, then:
```
git init
git add .
git commit -m "Student management microservices"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/student-management.git
git push -u origin main
```

## 11. Submission checklist
- [ ] GitHub repository link (source code)
- [ ] Postman collection (`postman/`)
- [ ] Database script (`database/init.sql`)
- [ ] Architecture diagram (`docs/architecture.png`)
- [ ] Exercises 1-4 (`docs/`) with your screenshots

## Reset the database
`docker compose down -v` then `docker compose up -d`
