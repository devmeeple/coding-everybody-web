const express = require('express');
const path = require('path');
const { StatusCodes } = require('http-status-codes');

const app = express();
const port = 3000;

// 미들웨어를 사용하여 index.html 파일을 오픈
// template engine을 적용하면 app.get으로 변경
app.use(express.static(path.join(__dirname, 'public')));

// JSON 형식의 요청 본문을 파싱하기 위해 사용
app.use(express.json());

const books = [];
let id = 1;

const seedBooks = () => {
    books.push(
        { id: id++, title: "Clean Code", author: "Robert C. Martin" },
        { id: id++, title: "Refactoring", author: "Martin Fowler" },
    );
};
seedBooks();

app.post('/books', (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(StatusCodes.BAD_REQUEST).json({
            message: 'title과 author는 필수입니다.'
        });
    }

    const newBook = {
        id: id++,
        title,
        author
    };

    books.push(newBook);
    
    res.status(StatusCodes.CREATED).json(newBook);
});

app.get('/books', (req, res) => {
    res.json(books);
});

app.get('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);

    const book = books.find(book => book.id === bookId);

    if (!book) {
        return res.status(StatusCodes.NOT_FOUND).json({
            message: '도서를 찾을 수 없습니다.'
        });
    }

    res.json(book);
});

app.patch('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id, 10);
    const { title, author} = req.body;

    if (title === undefined && author === undefined) {
        return res.status(StatusCodes.BAD_REQUEST).json({
            message: '수정할 필드(title 또는 author)가 필요합니다.'
        });
    }

    const book = books.find(book => book.id === bookId);
    if (!book) {
        return res.status(StatusCodes.NOT_FOUND).json({
            message: '도서를 찾을 수 없습니다.'
        });
    }

    if (title !== undefined) {
        book.title = title;
    }
    if (author !== undefined) {
        book.author = author;
    }

    return res.status(StatusCodes.OK).json(book);
});

app.delete('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);

    const index = books.findIndex(book => book.id === bookId);

    if (index === -1) {
        return res.status(StatusCodes.NOT_FOUND).json({
            message: '도서를 찾을 수 없습니다.'
        });
    }

    books.splice(index, 1);
    return res.status(StatusCodes.NO_CONTENT).send();
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
