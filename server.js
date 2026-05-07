// Import HTTP module
const http = require("http");

// Create Server
const server = http.createServer((req, res) => {

    // Send response
    res.write("Hello from Node.js Server");

    // End response
    res.end();
});

// Server runs on port 3000
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});