const { createServer } = require('node:http');
const { readFileSync } = require("node:fs");

const express = require('express');
const app = express()
const port = 3000;

app.get('/', (req, res) => {
    // index.html 안내
    res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
