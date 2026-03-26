const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const zipPath = path.join(__dirname, 'douyin-hot-trend.zip');
const outDir = path.join(__dirname, 'douyin-extracted');

// 读取 zip 文件
const zipBuffer = fs.readFileSync(zipPath);
const header = zipBuffer.slice(0, 4);

// 检查是否是 zip magic number (PK\x03\x04)
if (header[0] !== 0x50 || header[1] !== 0x4b || header[2] !== 0x03 || header[3] !== 0x04) {
  console.error('Not a valid zip file');
  process.exit(1);
}

console.log('Valid zip detected, extracting...');

// 使用 yauzl 或者 adm-zip？这里用简单的复制方式
// 先复制文件到技能目录
const skillDest = path.join(process.env.LOCALAPPDATA, 'pnpm', 'global', '5', '.pnpm', 'openclaw@2026.3.8_@napi-rs+_8c307baec4b0a68ee45fa1624ab57262', 'node_modules', 'openclaw', 'skills', 'douyin-hot-trend.zip');
fs.copyFileSync(zipPath, skillDest);
console.log('Copied to:', skillDest);

// 尝试调用 PowerShell 解压
const { exec } = require('child_process');
const destDir = path.dirname(skillDest);
exec(`powershell -Command "Rename-Item -Path '${skillDest}' -NewName 'douyin-hot-trend.skill'; Expand-Archive -Path '${skillDest.replace('.zip', '.skill')}' -DestinationPath '${destDir}' -Force"`, (err, stdout, stderr) => {
  if (err) {
    console.error('Expand failed:', err);
    // 如果失败，提示手动解压
    console.log('Please manually rename .zip to .skill and extract to skills directory');
    process.exit(1);
  }
  console.log(stdout);
  console.log('Extraction complete!');
  process.exit(0);
});
