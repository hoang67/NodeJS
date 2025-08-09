const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Thư mục chứa 6 file HTML
const htmlDir = path.join(__dirname, 'data'); // đổi 'data' thành thư mục chứa file của bạn

// Cho phép truy cập trực tiếp các file HTML qua trình duyệt
app.use(express.static(htmlDir));

// Trang chủ liệt kê danh sách file
app.get('/', (req, res) => {
  const fs = require('fs');
  const files = fs.readdirSync(htmlDir).filter(f => f.endsWith('.html'));

  let list = '<h1>Danh sách file HTML</h1><ul>';
  files.forEach(file => {
    list += `<li><a href="${encodeURIComponent(file)}" target="_blank">${file}</a></li>`;
  });
  list += '</ul>';

  res.send(list);
});

// Khởi chạy server
app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});
