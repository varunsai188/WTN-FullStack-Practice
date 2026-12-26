
const http = require("http");

const students = [
  {
    id: "2300030172",
    name: "Donthula Varun Sai",
    department: "Computer Science",
    course: "Full Stack Development",
    email: "varun@example.com",
  },
  {
    id: "2300030173",
    name: "Rahul Kumar",
    department: "Information Technology",
    course: "Java Programming",
    email: "rahul@example.com",
  },
  {
    id: "2300030174",
    name: "Priya Sharma",
    department: "Computer Science",
    course: "React JS",
    email: "priya@example.com",
  },
];

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  });

  const response = {
    message: "Student information retrieved successfully",
    totalStudents: students.length,
    students: students,
  };

  res.end(JSON.stringify(response, null, 2));
});

server.listen(4000, () => {
  console.log("Student JSON server is running!");
  console.log("Open http://localhost:4000 in your browser");
});
