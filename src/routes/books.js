const express = require('express');
const { StatusCodes } = require('http-status-codes');
const database = require('../db');

const router = express.Router();

router.post('/', (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(StatusCodes.BAD_REQUEST).json({
            message: 'title과 author는 필수입니다.'
        });
    }

    const insert = database.prepare(`
        INSERT INTO books (title, author)
        VALUES (?, ?)
    `);

    const result = insert.run(title, author);

    const newBook = database.prepare(`
        SELECT * FROM books WHERE id = ?
    `).get(result.lastInsertRowid);

    return res.status(StatusCodes.CREATED).json(newBook);
});

router.get('/', (req, res) => {
    const books = database.prepare(`SELECT * FROM books`).all();
    return res.json(books);
});

router.get('/:id', (req, res) => {
    const book = database.prepare(`
        SELECT * FROM books WHERE id = ?
    `).get(req.params.id);

    if (!book) {
        return res.status(StatusCodes.NOT_FOUND).json({
            message: '도서를 찾을 수 없습니다.'
        });
    }

    return res.json(book);
});

router.patch('/:id', (req, res) => {
    const { title, author } = req.body;

    const book = database.prepare(`
       SELECT * FROM books WHERE id = ? 
    `).get(req.params.id);

    if (!book) {
        return res.status(StatusCodes.NOT_FOUND).json({
            message: '도서를 찾을 수 없습니다.'
        });
    }

    const updatedTitle = title ?? book.title;
    const updatedAuthor = author ?? book.author;

    database.prepare(`
        UPDATE books
        SET title = ?, author = ?
        WHERE id = ?
    `).run(updatedTitle, updatedAuthor, req.params.id);

    const updatedBook = database.prepare(`
        SELECT * FROM books WHERE id = ?
    `).get(req.params.id);

    return res.status(StatusCodes.OK).json(updatedBook);
});

router.delete('/:id', (req, res) => {
    const result = database.prepare(`
        DELETE FROM books WHERE id = ?
    `).run(req.params.id);

    if (result.changes === 0) {
        return res.status(StatusCodes.NOT_FOUND).json({
            message: '도서를 찾을 수 없습니다.'
        });
    }

    return res.sendStatus(StatusCodes.NO_CONTENT);
});

module.exports = router;