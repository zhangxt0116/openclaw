const { exec } = require('child_process');
const path = require('path');

const zipPath = path.join(process.env.LOCALAPPDATA, 'pnpm', 'global', '5', '.pnpm', 'openclaw@2026.3.8_@napi-rs+_8c307baec4b0a68ee45fa1624ab57262', 'node_modules', 'openclaw', 'skills', 'douyin-hot-trend.zip');

// 使用 PowerShell 列出 zip 内容
const cmd = `powershell -Command "Add-Type -AssemblyName System.IO.Compression.FileSystem; $zip = [System.IO.Compression.ZipFile]::OpenRead('${zipPath.replace(/\\/g, '\\\\')}'); $zip.Entries | ForEach-Object { $_.FullName }; $zip.Dispose()"`;

exec(cmd, (err, stdout, stderr) => {
  if (err) {
    console.error('Error:', err);
    console.log('Trying alternative method...');
    // 尝试用 7-Zip 如果存在
    exec(`7z l "${zipPath}"`, (e, out) => {
      if (e) console.error('7z failed:', e);
      else console.log(out);
      process.exit(0);
    });
    return;
  }
  console.log('ZIP contents:');
  console.log(stdout);
});
