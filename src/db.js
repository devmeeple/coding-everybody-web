const { DatabaseSync } = require('node:sqlite');
const database = new DatabaseSync(':memory:');

console.log('데이터베이스 연결');

database.exec(`
    CREATE TABLE IF NOT EXISTS books(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        author TEXT NOT NULL
    );
`);

module.exports = database;