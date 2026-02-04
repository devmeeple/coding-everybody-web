const { createServer } = require('node:http');
const { readFileSync } = require("node:fs");

const port = 3000;

const app = createServer((req, res) => {
    let url = req.url;

    if (req.url == '/') {
        url = '/index.html';
    }
    if (req.url == '/favicon.ico') {
        return res.writeHead(404);
    }
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');
    res.end(readFileSync(__dirname + url));
});

app.listen(port);
