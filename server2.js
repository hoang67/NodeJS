const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Thư mục chứa các file HTML đã convert
const htmlDir = path.join(__dirname, "html_outputs");

// Serve static files
app.use(express.static(htmlDir));

// Trang index hiển thị danh sách file
app.get("/", (req, res) => {
    const fs = require("fs");
    const files = fs.readdirSync(htmlDir).filter(f => f.endsWith(".html"));

    let html = "<h1>Danh sách file HTML</h1><ul>";
    files.forEach(file => {
        html += `<li><a href="${file}" target="_blank">${file}</a></li>`;
    });
    html += "</ul>";

    res.send(html);
});

app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại: http://localhost:${PORT}`);
});