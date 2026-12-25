\# Day 12: Apache Kafka



\## 1. Project Overview



This project demonstrates the implementation of Apache Kafka with Spring Boot microservices. It covers Kafka installation, broker configuration, topic creation, message production, message consumption, and integration with Student Service and Marks Service.



The main objective is to understand event-driven communication between independent microservices using Apache Kafka.



\### Technologies Used



\- Java 21

\- Spring Boot 4.2.1

\- Apache Kafka 4.4.0

\- Spring Kafka

\- Spring Data JPA

\- MySQL 8.0

\- Spring Cloud Netflix Eureka

\- Spring Cloud OpenFeign

\- Maven

\- Postman

\- Visual Studio Code



\---



\## 2. Project Structure



```text

Day-12-Apache-Kafka/

│

├── kafka/

│   └── kafka\_2.13-4.4.0/

│

├── kafka-producer/

│   └── Spring Boot Kafka Producer

│

├── kafka-consumer/

│   └── Spring Boot Kafka Consumer

│

├── student-service/

│   └── Student Microservice with Kafka Producer

│

├── marks-service/

│   └── Marks Microservice with Kafka Consumer

│

├── screenshots/

│   ├── 01-Kafka-Broker-Started.png

│   ├── 02-Kafka-Port-9092-Listening.png

│   ├── 03-Kafka-Topic-Created.png

│   ├── 04-Kafka-Producer-Success.png

│   ├── 05-Kafka-Student-Event-Received.png

│   ├── 06-Spring-Kafka-Consumer-Received.png

│   ├── 07-Live-Kafka-Event-Received.png

│   ├── 08-Kafka-Producer-Postman-Success.png

│   ├── 09-Kafka-Final-Producer-Test.png

│   └── 10-Kafka-Final-Consumer-Received.png

│

└── README.md

```



\---



\## 3. Exercise 1: Apache Kafka Setup



Apache Kafka 4.4.0 was downloaded and extracted.



Kafka was configured using KRaft mode, which allows Kafka to operate without requiring an external ZooKeeper server.



\### Kafka Configuration



\- Broker address: `localhost:9092`

\- Controller address: `localhost:9093`

\- Log directory: `K:/data`

\- Mode: KRaft

\- Java version: 21



\### Start Kafka Broker



The Kafka installation was accessed through the Windows virtual drive `K:` to avoid Windows path-length issues.



```powershell

subst K: "C:\\Users\\admin\\Downloads\\student-management\\Day-12-Apache-Kafka\\kafka\\kafka\_2.13-4.4.0"



cd K:\\

```



Start the Kafka broker:



```powershell

$env:KAFKA\_HEAP\_OPTS="-Xmx1G -Xms1G"



.\\bin\\windows\\kafka-server-start.bat .\\config\\server.properties

```



The broker listens on port `9092`.



\---



\## 4. Exercise 2: Create Kafka Topic



A Kafka topic named `student-events` was created to exchange student registration messages.



\### Create Topic



```powershell

.\\bin\\windows\\kafka-topics.bat --create --topic student-events --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1

```



\### List Topics



```powershell

.\\bin\\windows\\kafka-topics.bat --list --bootstrap-server localhost:9092

```



\*\*Topic Name:\*\* `student-events`



\---



\## 5. Exercise 3: Create Kafka Producer



A Spring Boot application named `kafka-producer` was developed to publish messages to the Kafka topic.



\### Producer Configuration



\- Spring Boot: 4.2.1

\- Java: 21

\- Kafka Topic: `student-events`

\- Server Port: `8085`



\### Producer Functionality



The producer uses `KafkaTemplate` to publish student registration messages to Kafka.



\### API Endpoint



```http

POST http://localhost:8085/producer/send

```



The application sends messages to the `student-events` topic.



\---



\## 6. Exercise 4: Publish Student Registration Events



Student registration messages were published through the Kafka Producer application.



Example message:



```text

Student Registered: Ravi Kumar

```



Additional test messages were published to verify message production.



The producer application sends messages to the Kafka broker using the configured topic.



\---



\## 7. Exercise 5: Create Kafka Consumer



A Spring Boot application named `kafka-consumer` was developed to receive messages from Kafka.



\### Consumer Configuration



\- Spring Boot: 4.2.1

\- Java: 21

\- Kafka Topic: `student-events`

\- Consumer Group: `student-consumer-group`



\### Consumer Functionality



The consumer uses the `@KafkaListener` annotation to listen for messages from the `student-events` topic.



The received messages are displayed in the application terminal.



\---



\## 8. Exercise 6: Receive and Display Kafka Messages



The Kafka consumer was used to receive messages published by the producer.



\### Sample Messages



```text

Student Registered: Ravi Kumar



Student Registered: Varun Sai



Student Registered: Day 12 Kafka Test



Student Registered: Kafka Day 12 Final Test

```



The consumer application displays incoming messages in the terminal.



This demonstrates communication between the Kafka Producer and Kafka Consumer.



\---



\## 9. Exercise 7: Integrate Kafka with Student Service and Marks Service



Apache Kafka was integrated into the existing Student Service and Marks Service microservices to implement event-driven communication.



\### Student Service



Student Service is responsible for managing student information.



Existing functionalities include:



\- Create Student

\- Get All Students

\- Get Student By ID

\- Update Student

\- Delete Student



\### Kafka Producer Integration



When a new student is registered:



1\. Student information is saved in the MySQL database.

2\. A `StudentRegisteredEvent` object is created.

3\. The event contains student ID, student name, email, and marks.

4\. The event is published to the `student-events` Kafka topic.



\### Marks Service



Marks Service manages student examination and marks information.



Existing functionalities include:



\- Create Marks

\- Get All Marks

\- Get Marks By ID

\- Get Marks By Student ID

\- Update Marks

\- Delete Marks

\- Get Student Details using OpenFeign



\### Kafka Consumer Integration



Marks Service uses a Kafka consumer with the `@KafkaListener` annotation.



The consumer listens to the `student-events` topic and receives student registration events.



The received student information includes:



\- Student ID

\- Student Name

\- Email

\- Marks



\### Event Communication Architecture



```text

&#x20;            Student Service

&#x20;                   |

&#x20;                   |

&#x20;            Register Student

&#x20;                   |

&#x20;                   v

&#x20;             MySQL Database

&#x20;                   |

&#x20;                   |

&#x20;                   v

&#x20;         StudentRegisteredEvent

&#x20;                   |

&#x20;                   v

&#x20;            Kafka Producer

&#x20;                   |

&#x20;                   v

&#x20;         Kafka Topic:

&#x20;         student-events

&#x20;                   |

&#x20;                   v

&#x20;            Kafka Consumer

&#x20;                   |

&#x20;                   v

&#x20;             Marks Service

&#x20;                   |

&#x20;                   v

&#x20;         Receive Student Event

```



\### Kafka Configuration



\*\*Student Service\*\*



\- Kafka Bootstrap Server: `localhost:9092`

\- Topic: `student-events`

\- Value Serializer: JSON Serializer



\*\*Marks Service\*\*



\- Kafka Bootstrap Server: `localhost:9092`

\- Topic: `student-events`

\- Consumer Group: `marks-service-group`

\- Value Deserializer: JSON Deserializer



This architecture demonstrates asynchronous communication between Student Service and Marks Service using Apache Kafka.



\---



\## 10. Application Ports



| Application | Port |

|---|---:|

| Kafka Broker | 9092 |

| Kafka Controller | 9093 |

| Kafka Producer | 8085 |

| Kafka Consumer | 8080 |

| Student Service | 8081 |

| Marks Service | 8083 |

| Eureka Server | 8761 |



\---



\## 11. Database Configuration



The microservices use MySQL for persistent data storage.



\### Student Service Database



```text

Database: student\_service\_db

Username: root

Password: ${DB\_PASSWORD}

```



\### Marks Service Database



```text

Database: marks\_service\_db

Username: root

Password: ${DB\_PASSWORD}

```



The database password is configured through the Windows environment variable `DB\_PASSWORD`.



\---



\## 12. Running the Applications



\### Step 1: Start Kafka Broker



Start the Kafka broker using the Kafka Windows startup script.



\### Step 2: Start Eureka Server



Start the Eureka Server on port `8761` if running the microservices with service discovery.



\### Step 3: Start Student Service



Navigate to the Student Service directory:



```powershell

cd student-service

```



Run:



```powershell

.\\mvnw.cmd spring-boot:run

```



\### Step 4: Start Marks Service



Navigate to the Marks Service directory:



```powershell

cd marks-service

```



Run:



```powershell

.\\mvnw.cmd spring-boot:run

```



\### Step 5: Start Kafka Producer



```powershell

cd kafka-producer

.\\mvnw.cmd spring-boot:run

```



\### Step 6: Start Kafka Consumer



```powershell

cd kafka-consumer

.\\mvnw.cmd spring-boot:run

```



\---



\## 13. Learning Outcomes



Through these exercises, the following concepts were covered:



1\. Apache Kafka installation and configuration.

2\. Understanding Kafka brokers and KRaft mode.

3\. Creating and managing Kafka topics.

4\. Implementing Kafka producers using Spring Boot.

5\. Implementing Kafka consumers using Spring Boot.

6\. Publishing and receiving messages.

7\. Configuring JSON serialization and deserialization.

8\. Integrating Kafka with Spring Boot microservices.

9\. Understanding event-driven architecture.

10\. Understanding asynchronous communication between microservices.



\---



\## 14. Conclusion



This project demonstrates the use of Apache Kafka for event-driven communication in a Spring Boot microservices architecture.



It covers Kafka installation, broker configuration, topic creation, producer and consumer implementation, and integration with Student Service and Marks Service.



The project provides practical experience with asynchronous messaging, event publishing, event consumption, and microservice communication using Apache Kafka.



\---



\*\*Project:\*\* Wipro TalentNext Full Stack Training  

\*\*Day:\*\* 12  

\*\*Topic:\*\* Apache Kafka  

\*\*Language:\*\* Java 21  

\*\*Framework:\*\* Spring Boot 4.2.1

