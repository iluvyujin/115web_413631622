// Model 層：唯一可以讀寫 JSON 資料檔的地方。
// 只做資料操作，不碰 req / res / 狀態碼，也不做 HTTP 相關的事。
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'books.json');

// 讀檔：檔案不存在時視為空陣列；檔案內容不是陣列時也視為空陣列。
function readBooks() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    if (err instanceof SyntaxError) return [];
    throw err;
  }
}

// 寫檔：每次異動後立刻寫回，伺服器重啟後資料仍在。
function writeBooks(books) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(books, null, 2), 'utf8');
}

function findAll() {
  return readBooks();
}

function findById(id) {
  const books = readBooks();
  return books.find((b) => b.id === id) || null;
}

// id 由 Model 配發：現有最大 id + 1，空資料時從 1 開始。
// title / author 進來時已由 Controller 驗證並 trim 過。
function create(title, author) {
  const books = readBooks();
  const nextId = books.length === 0 ? 1 : Math.max(...books.map((b) => b.id)) + 1;
  const book = { id: nextId, title, author };
  books.push(book);
  writeBooks(books);
  return book;
}

function remove(id) {
  const books = readBooks();
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) return false;
  books.splice(index, 1);
  writeBooks(books);
  return true;
}

module.exports = { findAll, findById, create, remove };
