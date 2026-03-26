const AdmZip = require('adm-zip');
const path = require('path');

const zipPath = path.join(process.env.LOCALAPPDATA, 'pnpm', 'global', '5', '.pnpm', 'openclaw@2026.3.8_@napi-rs+_8c307baec4b0a68ee45fa1624ab57262', 'node_modules', 'openclaw', 'skills', 'douyin-hot-trend.skill');
const outDir = path.join(process.env.LOCALAPPDATA, 'pnpm', 'global', '5', '.pnpm', 'openclaw@2026.3.8_@napi-rs+_8c307baec4b0a68ee45fa1624ab57262', 'node_modules', 'openclaw', 'skills', 'douyin-hot-trend');

try {
  const zip = new AdmZip(zipPath);
  zip.extractAllTo(outDir, true);
  console.log('Extracted to:', outDir);
} catch (e) {
  console.error('Extraction failed:', e);
  process.exit(1);
}
