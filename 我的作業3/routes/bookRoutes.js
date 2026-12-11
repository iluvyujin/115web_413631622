// Route 層：只負責把 URL 對應到 Controller，不寫商業邏輯、不碰資料檔。
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

router.get('/books', bookController.getAllBooks);
router.get('/books/:id', bookController.getBookById);
router.post('/books', bookController.createBook);
router.delete('/books/:id', bookController.deleteBook);

module.exports = router;
