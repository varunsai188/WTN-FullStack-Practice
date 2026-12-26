
const fs = require("fs");
const path = require("path");

// 1. Node Modules
console.log("1. NODE MODULES");
console.log("Built-in modules: HTTP, FS, PATH");

// 2. npm
console.log("\n2. NPM");
console.log("npm manages Node.js packages.");

// 3. Buffers
console.log("\n3. BUFFERS");
const buffer = Buffer.from("Hello Node.js");
console.log("Buffer:", buffer);
console.log("Buffer text:", buffer.toString());

// 4. Streams
console.log("\n4. STREAMS");

const filePath = path.join(__dirname, "sample.txt");

fs.writeFileSync(
  filePath,
  "Node.js streams process data in chunks."
);

const readStream = fs.createReadStream(filePath, "utf8");

readStream.on("data", (chunk) => {
  console.log("Stream data:", chunk);
});

readStream.on("end", () => {
  console.log("Stream reading completed.");

  // 5. File System
  console.log("\n5. FILE SYSTEM");

  const studentFile = path.join(__dirname, "student.txt");

  fs.writeFileSync(studentFile, "Student Name: Donthula Varun Sai");

  const studentData = fs.readFileSync(studentFile, "utf8");

  console.log("File content:", studentData);
  console.log("File created and read successfully.");
});
