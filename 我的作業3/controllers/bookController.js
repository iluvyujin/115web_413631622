// Controller 層：處理 HTTP 請求/回應、驗證輸入、決定狀態碼。
// 不直接讀寫 JSON 檔，資料操作一律交給 Model。
const bookModel = require('../models/bookModel');

// 驗證規則：title、author 都必須是字串，trim 後不可為空；title 最多 50 字。
// 回傳錯誤訊息字串，驗證通過回傳 null。
function validateBookInput(body) {
  if (body === undefined || body === null || typeof body !== 'object') {
    return '請提供書名與作者';
  }
  const { title, author } = body;
  if (typeof title !== 'string' || typeof author !== 'string') {
    return '書名與作者都必須是文字';
  }
  if (title.trim() === '' || author.trim() === '') {
    return '書名與作者不可為空';
  }
  if (title.trim().length > 50) {
    return '書名最多 50 個字';
  }
  return null;
}

function getAllBooks(req, res) {
  const books = bookModel.findAll();
  res.status(200).json(books);
}

function getBookById(req, res) {
  const id = Number(req.params.id);
  const book = bookModel.findById(id);
  if (!book) {
    return res.status(404).json({ message: '找不到這本書' });
  }
  res.status(200).json(book);
}

function createBook(req, res) {
  const error = validateBookInput(req.body);
  if (error) {
    return res.status(400).json({ message: error });
  }
  const book = bookModel.create(req.body.title.trim(), req.body.author.trim());
  res.status(201).json(book);
}

function deleteBook(req, res) {
  const id = Number(req.params.id);
  const deleted = bookModel.remove(id);
  if (!deleted) {
    return res.status(404).json({ message: '找不到這本書' });
  }
  res.status(204).send();
}

module.exports = { getAllBooks, getBookById, createBook, deleteBook };
