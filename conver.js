const fs = require("fs");
const path = require("path");
const archiver = require("archiver");

const mhtmlFiles = [
    "Practice Test 2.mhtml",
    "Practice Test 3.mhtml",
    "Practice Test 4.mhtml",
    "Practice Test 5.mhtml",
    "Practice Test 6.mhtml"
];

const baseDir = __dirname;
const outputDir = path.join(baseDir, "html_outputs");

// Tạo thư mục output
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

const convertedFiles = [];

mhtmlFiles.forEach(fileName => {
    const filePath = path.join(baseDir, fileName);
    if (!fs.existsSync(filePath)) {
        console.log(`❌ Không tìm thấy ${fileName}`);
        return;
    }

    const data = fs.readFileSync(filePath, "utf-8");

    // Regex tách phần HTML
    const match = data.match(/Content-Type: text\/html[\s\S]*?(<html[\s\S]*<\/html>)/i);
    if (match) {
        const htmlContent = match[1];
        const outputName = fileName.replace(".mhtml", ".html").replace(/ /g, "_");
        const outputPath = path.join(outputDir, outputName);
        fs.writeFileSync(outputPath, htmlContent, "utf-8");
        convertedFiles.push(outputPath);
        console.log(`✅ ${fileName} → ${outputName}`);
    } else {
        console.log(`⚠️ Không tìm thấy HTML trong ${fileName}`);
    }
});

// Nén thành ZIP
if (convertedFiles.length > 0) {
    const zipPath = path.join(baseDir, "converted_html_files.zip");
    const output = fs.createWriteStream(zipPath);
    const archive = archiver("zip", { zlib: { level: 9 } });

    output.on("close", () => {
        console.log(`\n📦 Đã tạo file ZIP: ${zipPath} (${archive.pointer()} bytes)`);
    });

    archive.pipe(output);
    archive.directory(outputDir, false);
    archive.finalize();
} else {
    console.log("\n❌ Không có file nào được convert");
}
