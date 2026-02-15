const express = require('express');
const { StatusCodes } = require('http-status-codes');

const router = express.Router();

let id = 1;
const books = [];

const seedBooks = () => {
    books.push(
        { id: id++, title: "Clean Code", author: "Robert C. Martin" },
        { id: id++, title: "Refactoring", author: "Martin Fowler" }
    );
};
seedBooks();

router.post('/', (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(StatusCodes.BAD_REQUEST).json({
            message: 'title과 author는 필수입니다.'
        });
    }

    const newBook = { id: id++, title, author };
    books.push(newBook);
    return res.status(StatusCodes.CREATED).json(newBook);
});

router.get('/', (req, res) => {
    return res.json(books);
});

router.get('/:id', (req, res) => {
    const bookId = parseInt(req.params.id, 10);
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(StatusCodes.NOT_FOUND).json({
            message: '도서를 찾을 수 없습니다.'
        });
    }

    return res.json(book);
});

router.patch('/:id', (req, res) => {
    const bookId = parseInt(req.params.id, 10);
    const { title, author } = req.body;

    if (title === undefined && author === undefined) {
        return res.status(StatusCodes.BAD_REQUEST).json({
            message: '수정할 필드(title 또는 author)가 필요합니다.'
        });
    }

    const book = books.find(b => b.id === bookId);
    if (!book) {
        return res.status(StatusCodes.NOT_FOUND).json({
            message: '도서를 찾을 수 없습니다.'
        });
    }

    if (title !== undefined) book.title = title;
    if (author !== undefined) book.author = author;

    return res.status(StatusCodes.OK).json(book);
});

router.delete('/:id', (req, res) => {
    const bookId = parseInt(req.params.id, 10);
    const index = books.findIndex(b => b.id === bookId);

    if (index === -1) {
        return res.status(StatusCodes.NOT_FOUND).json({
            message: '도서를 찾을 수 없습니다.'
        });
    }

    books.splice(index, 1);
    return res.status(StatusCodes.NO_CONTENT).send();
});

module.exports = router;