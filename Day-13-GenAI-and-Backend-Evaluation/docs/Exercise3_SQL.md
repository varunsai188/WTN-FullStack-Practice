# Exercise 3: Sample SQL queries and verification

**Prompt used:** "Using my students, courses and marks tables, write SQL for common reports."

Run `database/init.sql` first, then this sample data **on an empty database, before using the APIs** (or clear it afterwards).

```sql
INSERT INTO student_db.students (id,name,email,department) VALUES (1,'Ravi','ravi@x.com','CSE'),(2,'Sita','sita@x.com','ECE'),(3,'John','john@x.com','CSE');
INSERT INTO course_db.courses (id,code,title,credits) VALUES (1,'CS101','Java',4),(2,'CS102','DBMS',3);
INSERT INTO marks_db.marks (student_id,course_id,score) VALUES (1,1,85),(1,2,75),(2,1,92);
```

The expected results below were checked on SQLite (database prefixes removed). Run them in MySQL and add screenshots. These cross-database joins are for reporting only; the services never join across databases.

## Query 1: Students in CSE
```sql
SELECT name FROM student_db.students WHERE department = 'CSE' ORDER BY name;
```
Expected result: (John), (Ravi)

## Query 2: Marks report (JOIN)
```sql
SELECT s.name, c.code, m.score FROM marks_db.marks m
JOIN student_db.students s ON s.id = m.student_id
JOIN course_db.courses c ON c.id = m.course_id
ORDER BY s.name, c.code;
```
Expected result: (Ravi, CS101, 85), (Ravi, CS102, 75), (Sita, CS101, 92)

## Query 3: Average score per course
```sql
SELECT c.code, AVG(m.score) AS avg_score FROM marks_db.marks m
JOIN course_db.courses c ON c.id = m.course_id
GROUP BY c.code ORDER BY c.code;
```
Expected result: (CS101, 88.5), (CS102, 75.0)

## Query 4: Highest scorer
```sql
SELECT s.name, m.score FROM marks_db.marks m
JOIN student_db.students s ON s.id = m.student_id
WHERE m.score = (SELECT MAX(score) FROM marks_db.marks);
```
Expected result: (Sita, 92)

## Query 5: Students with no marks
```sql
SELECT s.name FROM student_db.students s
LEFT JOIN marks_db.marks m ON m.student_id = s.id
WHERE m.id IS NULL;
```
Expected result: (John)
