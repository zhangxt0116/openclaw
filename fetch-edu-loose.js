const https = require('https');

const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
];

function getRandomUserAgent() {
  return USER_AGENTS[0];
}

function fetchDouyinHotBoard() {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'www.douyin.com',
      path: '/aweme/v1/hot/search/list/',
      method: 'GET',
      headers: {
        'User-Agent': getRandomUserAgent(),
        'Accept': 'application/json',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
        'Referer': 'https://www.douyin.com/'
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve(jsonData);
        } catch (error) {
          reject(new Error(`JSON 解析失败: ${error.message}`));
        }
      });
    });

    req.on('error', reject);
    req.setTimeout(10000, () => {
      req.destroy();
      reject(new Error('请求超时'));
    });
    req.end();
  });
}

// 更宽松的教育相关关键词
const LOOSE_KEYWORDS = [
  '上学', '放学', '上课', '下课', '考试', '成绩', '作业', '寒假', '暑假',
  '开学', '毕业', '择校', '学区房', '家教', '辅导', '补课', '自习',
  '补习', '培训', '兴趣班', '特长', '奥数', '英语', '数学', '语文',
  '物理', '化学', '生物', '历史', '地理', '政治', '体育', '美术', '音乐'
];

function matchLooseKeywords(title) {
  const lowerTitle = title.toLowerCase();
  return LOOSE_KEYWORDS.some(keyword => lowerTitle.includes(keyword));
}

async function main() {
  try {
    console.log('正在获取抖音热榜（全量 50 条）...\n');
    const data = await fetchDouyinHotBoard();
    const allTopics = data.data?.word_list || [];

    // 使用宽松关键词筛选
    const educationTopics = allTopics.filter(item => {
      return matchLooseKeywords(item.word || '');
    });

    // 按热度排序（已经是顺序，取前20）
    const topEdu = educationTopics.slice(0, 20).map((item, index) => ({
      rank: index + 1,
      title: item.word || '无标题',
      popularity: item.hot_value || 0,
      link: item.url || `https://www.douyin.com/search/${encodeURIComponent(item.word || '')}`,
      label: item.label || null,
      type: item.type || '未知'
    }));

    console.log('📚 抖音热搜 - 教育相关（宽松关键词） TOP 20');
    console.log('=' .repeat(70));
    console.log();

    if (topEdu.length === 0) {
      console.log('当前热榜中仍没有明显与教育相关的话题。\n');
      console.log('可能原因：');
      console.log('· 抖音用户群体以娱乐、生活为主');
      console.log('· 教育话题通常不在热搜前列');
      console.log('· 今天是周末/假期，无考试、开学等节点');
      console.log('\n显示全部 50 条热榜供参考：\n');
      allTopics.forEach((item, i) => {
        console.log(`${(i+1).toString().padStart(2, ' ')}. ${item.word}`);
      });
    } else {
      topEdu.forEach(item => {
        console.log(`${item.rank.toString().padStart(2, ' ')}. ${item.title}`);
        console.log(`    🔥 热度: ${item.popularity.toLocaleString()}`);
        if (item.label) console.log(`    🏷️ 标签: ${item.label}`);
        console.log(`    🔗 链接: ${item.link}\n`);
      });
    }

    console.log('=' .repeat(70));
    console.log(`总热榜数: ${allTopics.length} 条`);
    console.log(`教育相关: ${educationTopics.length} 条`);
  } catch (error) {
    console.error(`❌ 获取失败: ${error.message}`);
    process.exit(1);
  }
}

main();
