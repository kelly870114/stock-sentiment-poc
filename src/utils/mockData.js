/**
 * 台灣股票輿情分析平台 - 模擬資料生成工具
 */

// 20 家台灣上市公司資料
export const MOCK_STOCKS = [
  { code: '2330', name: '台積電' },
  { code: '2317', name: '鴻海' },
  { code: '2454', name: '聯發科' },
  { code: '2308', name: '台達電' },
  { code: '2882', name: '國泰金' },
  { code: '2412', name: '中華電' },
  { code: '2881', name: '富邦金' },
  { code: '2886', name: '兆豐金' },
  { code: '2891', name: '中信金' },
  { code: '2303', name: '聯電' },
  { code: '2002', name: '中鋼' },
  { code: '1301', name: '台塑' },
  { code: '1303', name: '南亞' },
  { code: '2382', name: '廣達' },
  { code: '2357', name: '華碩' },
  { code: '3008', name: '大立光' },
  { code: '2327', name: '國巨' },
  { code: '2395', name: '研華' },
  { code: '6505', name: '台塑化' },
  { code: '2912', name: '統一超' }
];

// 新聞來源
export const NEWS_SOURCES = [
  '經濟日報',
  '工商時報',
  '聯合新聞網',
  '鉅亨網',
  'MoneyDJ 理財網'
];

// 情緒類型
export const SENTIMENT_TYPES = {
  POSITIVE: 'positive',
  NEUTRAL: 'neutral',
  NEGATIVE: 'negative'
};

/**
 * Stock 資料模型
 * @typedef {Object} Stock
 * @property {string} code - 股票代碼
 * @property {string} name - 股票名稱
 * @property {number} sentimentScore - 綜合情緒分數 (-1 到 1)
 * @property {number} positiveCount - 正面新聞數量
 * @property {number} neutralCount - 中等新聞數量
 * @property {number} negativeCount - 負面新聞數量
 */

/**
 * NewsItem 資料模型
 * @typedef {Object} NewsItem
 * @property {string} id - 唯一識別碼
 * @property {string} stockCode - 關聯的股票代碼
 * @property {string} stockName - 關聯的股票名稱
 * @property {string} title - 新聞標題
 * @property {Date} date - 發布日期
 * @property {string} source - 新聞來源
 * @property {string} sentiment - 情緒分類: 'positive' | 'neutral' | 'negative'
 */

/**
 * 根據情緒分布隨機選擇情緒類型
 * @returns {string} 情緒類型
 */
function getSentimentByDistribution() {
  const rand = Math.random();
  if (rand < 0.4) return SENTIMENT_TYPES.POSITIVE;  // 40%
  if (rand < 0.7) return SENTIMENT_TYPES.NEUTRAL;   // 30%
  return SENTIMENT_TYPES.NEGATIVE;                   // 30%
}

/**
 * 生成新聞標題
 * @param {string} stockName - 股票名稱
 * @param {string} sentiment - 情緒類型
 * @returns {string} 新聞標題
 */
function generateNewsTitle(stockName, sentiment) {
  const positiveTemplates = [
    `${stockName}營收創新高，法人看好後市`,
    `${stockName}獲外資青睞，股價強勢上漲`,
    `${stockName}新產品發表，市場反應熱烈`,
    `${stockName}財報亮眼，EPS超越預期`,
    `${stockName}擴大投資，產能持續提升`,
    `${stockName}技術突破，獲國際大廠認證`,
    `${stockName}訂單滿載，全年展望樂觀`,
    `${stockName}股利政策優渥，吸引長期投資人`
  ];

  const neutralTemplates = [
    `${stockName}召開法說會，說明營運策略`,
    `${stockName}公布月營收，符合市場預期`,
    `${stockName}董事會通過資本支出計畫`,
    `${stockName}參加國際展覽，展示新技術`,
    `${stockName}人事異動，新任總經理上任`,
    `${stockName}股東會通過年度財報`,
    `${stockName}發布產業趨勢觀察報告`,
    `${stockName}宣布組織調整計畫`
  ];

  const negativeTemplates = [
    `${stockName}面臨市場競爭，毛利率下滑`,
    `${stockName}受原物料上漲影響，成本壓力增`,
    `${stockName}客戶砍單，營收不如預期`,
    `${stockName}遭外資降評，股價承壓`,
    `${stockName}產能利用率下降，獲利衰退`,
    `${stockName}法人圈擔憂產業景氣轉弱`,
    `${stockName}面臨技術瓶頸，研發進度延遲`,
    `${stockName}庫存水位偏高，去化壓力大`
  ];

  let templates;
  if (sentiment === SENTIMENT_TYPES.POSITIVE) {
    templates = positiveTemplates;
  } else if (sentiment === SENTIMENT_TYPES.NEUTRAL) {
    templates = neutralTemplates;
  } else {
    templates = negativeTemplates;
  }

  return templates[Math.floor(Math.random() * templates.length)];
}

/**
 * 生成模擬新聞資料
 * @param {Array} stocks - 股票陣列
 * @returns {Array<NewsItem>} 新聞陣列
 */
export function generateMockNews(stocks) {
  const news = [];
  
  stocks.forEach(stock => {
    // 每支股票生成 5-8 則新聞
    const newsCount = 5 + Math.floor(Math.random() * 4);
    
    for (let i = 0; i < newsCount; i++) {
      const sentiment = getSentimentByDistribution();
      const daysAgo = Math.floor(Math.random() * 30);
      const date = new Date();
      date.setDate(date.getDate() - daysAgo);
      
      news.push({
        id: `${stock.code}-${i}-${Date.now()}`,
        stockCode: stock.code,
        stockName: stock.name,
        title: generateNewsTitle(stock.name, sentiment),
        date: date,
        source: NEWS_SOURCES[Math.floor(Math.random() * NEWS_SOURCES.length)],
        sentiment: sentiment
      });
    }
  });
  
  // 按日期由新到舊排序
  return news.sort((a, b) => b.date - a.date);
}

/**
 * 計算股票的情緒分數和統計資料
 * @param {Object} stock - 股票基本資料
 * @param {Array<NewsItem>} allNews - 所有新聞陣列
 * @returns {Stock} 包含情緒統計的完整股票資料
 */
export function calculateSentimentStats(stock, allNews) {
  const stockNews = allNews.filter(n => n.stockCode === stock.code);
  
  let positiveCount = 0;
  let neutralCount = 0;
  let negativeCount = 0;
  
  stockNews.forEach(item => {
    if (item.sentiment === SENTIMENT_TYPES.POSITIVE) positiveCount++;
    else if (item.sentiment === SENTIMENT_TYPES.NEUTRAL) neutralCount++;
    else if (item.sentiment === SENTIMENT_TYPES.NEGATIVE) negativeCount++;
  });
  
  // 計算綜合情緒分數 (-1 到 1)
  const totalNews = stockNews.length;
  const sentimentScore = totalNews > 0 
    ? (positiveCount - negativeCount) / totalNews 
    : 0;
  
  return {
    ...stock,
    sentimentScore,
    positiveCount,
    neutralCount,
    negativeCount
  };
}

/**
 * 生成完整的模擬資料（股票 + 新聞）
 * @returns {Object} { stocks: Array<Stock>, news: Array<NewsItem> }
 */
export function generateMockData() {
  const news = generateMockNews(MOCK_STOCKS);
  const stocks = MOCK_STOCKS.map(stock => calculateSentimentStats(stock, news));
  
  return { stocks, news };
}
