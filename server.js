const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
    console.log(`Request received: ${req.method} ${req.url}`);
    console.log("Processing request...");

    res.setHeader("Content-Type", "text/plain");

    if (req.url === "/") {
        res.statusCode = 200;
        console.log("Sending Welcome response...");
        res.end("Welcome to Node Server");
    }

    else if (req.url === "/about") {
        res.statusCode = 200;
        console.log("Sending About response...");
        res.end("About Page");
    }

    else if (req.url === "/contact") {
        res.statusCode = 200;
        console.log("Sending Contact response...");
        res.end("Contact Page");
    }

    else {
        res.statusCode = 404;
        console.log("Invalid route requested.");
        res.end("404 - Page Not Found");
    }
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log("Available routes:");
    console.log("http://localhost:3000/");
    console.log("http://localhost:3000/about");
    console.log("http://localhost:3000/contact");
});