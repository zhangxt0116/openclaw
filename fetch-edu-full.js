const https = require('https');

const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
];

function fetchDouyinHotBoard() {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'www.douyin.com',
      path: '/aweme/v1/hot/search/list/',
      method: 'GET',
      headers: {
        'User-Agent': USER_AGENTS[0],
        'Accept': 'application/json',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
        'Referer': 'https://www.douyin.com/'
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
      });
    });
    req.on('error', reject);
    req.setTimeout(10000, () => { req.destroy(); reject(new Error('超时')); });
    req.end();
  });
}

// 教育及相关关键词（包括家长、学生、教师等）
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
  '学费', '住宿费', '书本费', '教育基金', '校园贷', '助学贷款',
  // 扩展
  '家长', '家长会', '班主任', '校长', '院长', '系主任', '导师',
  '自习', '补课', '兴趣班', '特长班', '奥数', '英语角', '读书',
  '图书馆', '实验室', '教学楼', '宿舍楼', '食堂', '校服', '书包',
  '铅笔', '钢笔', '橡皮', '尺子', '圆规', '三角板'
];

function matchEducation(title) {
  const lower = title.toLowerCase();
  return EDUCATION_KEYWORDS.some(k => lower.includes(k));
}

async function main() {
  try {
    console.log('正在获取抖音热榜...\n');
    const data = await fetchDouyinHotBoard();
    const all = data.data?.word_list || [];

    const edu = all.filter(item => matchEducation(item.word || ''));
    const top20 = edu.slice(0, 20).map((item, i) => ({
      rank: i + 1,
      title: item.word,
      popularity: item.hot_value,
      link: item.url || `https://www.douyin.com/search/${encodeURIComponent(item.word)}`,
      label: item.label,
      type: item.type
    }));

    console.log('📚 抖音热搜 - 教育相关 TOP 20');
    console.log('=' .repeat(70));
    console.log();

    if (top20.length === 0) {
      console.log('未找到教育相关话题。\n');
      console.log('前50条热榜供参考：\n');
      all.forEach((item, i) => console.log(`${(i+1).toString().padStart(2,' ')}. ${item.word}`));
    } else {
      top20.forEach(item => {
        console.log(`${item.rank.toString().padStart(2, ' ')}. ${item.title}`);
        console.log(`    🔥 热度: ${item.popularity.toLocaleString()}`);
        if (item.label) console.log(`    🏷️ 标签: ${item.label}`);
        console.log(`    🔗 链接: ${item.link}\n`);
      });
    }

    console.log('=' .repeat(70));
    console.log(`总热榜: ${all.length} 条`);
    console.log(`教育相关: ${edu.length} 条`);
  } catch (e) {
    console.error('❌', e.message);
    process.exit(1);
  }
}

main();
