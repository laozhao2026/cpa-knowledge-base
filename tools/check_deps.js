// 检查依赖
const fs = require('fs');
try {
  const docx = require('docx');
  console.log("docx module available");
} catch(e) {
  console.log("Installing docx...");
  require('child_process').execSync('npm install -g docx 2>/dev/null || npm install docx', {stdio:'inherit'});
}
console.log("Ready");
