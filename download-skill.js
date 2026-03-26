const https = require('https');
const fs = require('fs');
const path = require('path');

const file = fs.createWriteStream(path.join(__dirname, 'douyin-hot-trend.skill'));

https.get('https://clawhub.ai/api/v1/skills/franklu0819-lang/douyin-hot-trend/download', {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': '*/*'
  }
}, (res) => {
  if (res.statusCode !== 200) {
    console.error('Failed:', res.statusCode);
    file.close();
    fs.unlinkSync(file.path);
    process.exit(1);
  }
  res.pipe(file);
  file.on('finish', () => {
    file.close();
    console.log('Download complete');
  });
}).on('error', (err) => {
  console.error('Error:', err);
  file.close();
  fs.unlinkSync(file.path);
  process.exit(1);
});
