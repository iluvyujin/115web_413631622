// 前端：純 HTML + JS，用 fetch 呼叫後端 API，不直接碰資料檔。
const listEl = document.getElementById('book-list');
const formEl = document.getElementById('add-form');
const titleEl = document.getElementById('title');
const authorEl = document.getElementById('author');
const errorEl = document.getElementById('error');

function showError(message) {
  errorEl.textContent = message || '';
}

function clearError() {
  errorEl.textContent = '';
}

async function loadBooks() {
  const res = await fetch('/api/books');
  const books = await res.json();
  listEl.innerHTML = '';
  books.forEach((book) => {
    const li = document.createElement('li');

    const text = document.createElement('span');
    text.textContent = `${book.title} — ${book.author}`;
    li.appendChild(text);

    const delBtn = document.createElement('button');
    delBtn.textContent = '刪除';
    delBtn.addEventListener('click', async () => {
      clearError();
      const delRes = await fetch(`/api/books/${book.id}`, { method: 'DELETE' });
      if (delRes.status === 204) {
        loadBooks();
      } else {
        const data = await delRes.json().catch(() => ({}));
        showError(data.message || '刪除失敗');
      }
    });
    li.appendChild(delBtn);

    listEl.appendChild(li);
  });
}

formEl.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearError();
  const res = await fetch('/api/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: titleEl.value, author: authorEl.value }),
  });
  if (res.status === 201) {
    titleEl.value = '';
    authorEl.value = '';
    loadBooks();
  } else {
    const data = await res.json().catch(() => ({}));
    showError(data.message || '新增失敗');
  }
});

loadBooks();
