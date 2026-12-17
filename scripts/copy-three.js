const fs = require("fs");
const path = require("path");

const source = path.join(__dirname, "..", "node_modules", "three", "build", "three.min.js");
const destination = path.join(__dirname, "..", "www", "js", "three.min.js");

if (!fs.existsSync(source)) {
  console.error("Three.js dosyası bulunamadı:", source);
  process.exit(1);
}

fs.mkdirSync(path.dirname(destination), { recursive: true });
fs.copyFileSync(source, destination);
console.log("Three.js yerel dosyaya kopyalandı:", destination);
