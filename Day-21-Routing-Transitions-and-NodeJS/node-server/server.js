
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html",
  });

  res.end(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Node.js Student Server</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #f1f5fb;
            margin: 0;
            padding: 60px 20px;
            color: #172747;
            text-align: center;
          }

          .card {
            max-width: 600px;
            margin: auto;
            padding: 40px;
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
          }

          h1 {
            color: #2454d6;
          }

          p {
            line-height: 1.8;
          }

          .status {
            display: inline-block;
            padding: 8px 16px;
            border-radius: 20px;
            background: #dcfce7;
            color: #15803d;
            font-weight: bold;
          }
        </style>
      </head>

      <body>
        <div class="card">
          <h1>Welcome to Node.js Server!</h1>
          <p>Your HTTP server is running successfully.</p>
          <p class="status">Server Status: Active</p>
          <p>Day 21 - Exercise 4</p>
          <p>Student Management System</p>
        </div>
      </body>
    </html>
  `);
});

server.listen(3000, () => {
  console.log("Node.js server is running!");
  console.log("Open http://localhost:3000 in your browser");
});
