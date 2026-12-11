// Entry：server.js
// 組裝 Express、掛載靜態前端與 API 路由、處理 JSON 解析錯誤（無效 JSON → 400，不當機）。
const express = require('express');
const path = require('path');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// 解析 JSON body。body 不是合法 JSON 時，express.json() 會丟出 SyntaxError，
// 由下方的錯誤處理 middleware 統一回 400 {"message": ...}，伺服器不會崩潰。
app.use(express.json());

// 前端靜態檔案（public/）
app.use(express.static(path.join(__dirname, 'public')));

// API 路由
app.use('/api', bookRoutes);

// JSON 解析錯誤 / 其他錯誤 → 一律回 {"message": "..."}，不讓伺服器當機。
// 注意：此 middleware 必須放在路由之後、且有 4 個參數才會被 Express 視為錯誤處理器。
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: '請求內容不是合法的 JSON' });
  }
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: '請求內容不是合法的 JSON' });
  }
  console.error(err);
  res.status(500).json({ message: '伺服器發生錯誤' });
});

app.listen(PORT, () => {
  console.log(`我的書單伺服器啟動：http://localhost:${PORT}`);
});
