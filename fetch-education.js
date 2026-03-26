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

// 教育相关关键词（中文）
const EDUCATION_KEYWORDS = [
  '教育', '学校', '大学', '中学', '小学', '幼儿园', '老师', '教师', '学生',
  '学习', '考试', '高考', '中考', '考研', '留学', '教育政策', '教育公平',
  '教育减负', '在线教育', '网课', '教学', '课堂', '校园', '学位', '选修',
  '必修', '课程', '教材', '素质教育', '应试教育', '教育改革', '上学',
  '教培', '培训', '辅导', '作业', '双减', '课后', '托管', '营养餐',
  '食堂', '宿舍', '校车', '教育部门', '教育部', '教育厅', '教育局',
  '教师资格', '教案', '板书', '粉笔', '讲台', '毕业', '论文', '导师',
  '教授', '博士', '硕士', '本科', '大专', '中专', '职高', '技校',
  '开学', '放假', '暑假', '寒假', '学期', '学年', '奖学金', '助学金',
  '学费', '住宿费', '书本费', '教育基金', '校园贷', '助学贷款'
];

function matchEducationKeywords(title) {
  const lowerTitle = title.toLowerCase();
  return EDUCATION_KEYWORDS.some(keyword => lowerTitle.includes(keyword));
}

async function main() {
  try {
    console.log('正在获取抖音热榜...\n');
    const data = await fetchDouyinHotBoard();
    const allTopics = data.data?.word_list || [];

    // 筛选教育相关
    const educationTopics = allTopics.filter(item => {
      return matchEducationKeywords(item.word || '');
    });

    // 取前20条（按热度已排序）
    const top20 = educationTopics.slice(0, 20).map((item, index) => ({
      rank: index + 1,
      title: item.word || '无标题',
      popularity: item.hot_value || 0,
      link: item.url || `https://www.douyin.com/search/${encodeURIComponent(item.word || '')}`,
      cover: item.cover || null,
      label: item.label || null,
      type: item.type || '未知'
    }));

    console.log('📚 抖音热搜 - 教育相关 TOP 20');
    console.log('=' .repeat(70));
    console.log();

    if (top20.length === 0) {
      console.log('未找到与教育相关的热搜话题。');
      console.log('\n当前热榜前20条标题：');
      allTopics.slice(0, 20).forEach((item, i) => {
        console.log(`${i+1}. ${item.word}`);
      });
    } else {
      top20.forEach(item => {
        console.log(`${item.rank.toString().padStart(2, ' ')}. ${item.title}`);
        console.log(`    🔥 热度: ${item.popularity.toLocaleString()}`);
        if (item.label) console.log(`    🏷️ 标签: ${item.label}`);
        console.log(`    🔗 链接: ${item.link}\n`);
      });
    }

    // 输出统计
    console.log('=' .repeat(70));
    console.log(`总热榜数: ${allTopics.length} 条`);
    console.log(`教育相关: ${top20.length} 条`);
    console.log(`占比: ${((top20.length / allTopics.length) * 100).toFixed(1)}%`);
  } catch (error) {
    console.error(`❌ 获取失败: ${error.message}`);
    process.exit(1);
  }
}

main();
