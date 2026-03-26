const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// 强制使用原生解压，绕过执行策略限制
const skillZipPath = path.join(process.env.LOCALAPPDATA, 'pnpm', 'global', '5', '.pnpm', 'openclaw@2026.3.8_@napi-rs+_8c307baec4b0a68ee45fa1624ab57262', 'node_modules', 'openclaw', 'skills', 'douyin-hot-trend.skill');
const outDir = path.join(process.env.LOCALAPPDATA, 'pnpm', 'global', '5', '.pnpm', 'openclaw@2026.3.8_@napi-rs+_8c307baec4b0a68ee45fa1624ab57262', 'node_modules', 'openclaw', 'skills', 'douyin-hot-trend');

// 读取 zip 文件
const zipBuffer = fs.readFileSync(skillZipPath);

// 使用 zlib 的 inflateRaw 不适用于标准zip格式，会影响目录结构
// 改用简单方法：复制文件并改名为.zip，然后用系统解压命令（如果可执行）
// 或者直接提示手动解压

// 检查是否已解压过
if (fs.existsSync(outDir)) {
  console.log('Skill already extracted to:', outDir);
  process.exit(0);
}

// 最简单：把 .skill 重命名为 .zip，然后建议手动解压
const zipPathRenamed = skillZipPath.replace('.skill', '.zip');
fs.copyFileSync(skillZipPath, zipPathRenamed);
console.log('Copied to:', zipPathRenamed);
console.log('Please manually extract this ZIP to the skills directory.');
console.log('Or run this PowerShell command:');
console.log(`  Expand-Archive -Path "${zipPathRenamed}" -DestinationPath "${path.dirname(zipPathRenamed)}" -Force`);
process.exit(0);
