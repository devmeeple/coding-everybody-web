const express = require('express');
const path = require('path');

const booksRouter = require('./routes/books');

const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.use('/books', booksRouter);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});