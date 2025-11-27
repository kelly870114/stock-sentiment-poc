// 驗證模擬資料生成
import { generateMockData, MOCK_STOCKS, NEWS_SOURCES } from './src/utils/mockData.js';

console.log('=== 驗證台灣股票輿情分析平台資料 ===\n');

const { stocks, news } = generateMockData();

// 驗證股票數量
console.log(`✓ 股票數量: ${stocks.length} (需求: 至少 20 家)`);
console.log(`  股票列表: ${stocks.map(s => `${s.code} ${s.name}`).slice(0, 5).join(', ')}...`);

// 驗證新聞數量
console.log(`\n✓ 總新聞數量: ${news.length}`);

// 驗證每支股票的新聞數量
const newsPerStock = {};
news.forEach(item => {
  newsPerStock[item.stockCode] = (newsPerStock[item.stockCode] || 0) + 1;
});

const minNewsCount = Math.min(...Object.values(newsPerStock));
const maxNewsCount = Math.max(...Object.values(newsPerStock));
console.log(`  每支股票新聞數量: ${minNewsCount} - ${maxNewsCount} 則 (需求: 至少 5 則)`);

// 驗證情緒分布
const sentimentCounts = {
  positive: 0,
  neutral: 0,
  negative: 0
};

news.forEach(item => {
  sentimentCounts[item.sentiment]++;
});

const total = news.length;
const positivePercent = ((sentimentCounts.positive / total) * 100).toFixed(1);
const neutralPercent = ((sentimentCounts.neutral / total) * 100).toFixed(1);
const negativePercent = ((sentimentCounts.negative / total) * 100).toFixed(1);

console.log(`\n✓ 情緒分布:`);
console.log(`  正面: ${sentimentCounts.positive} (${positivePercent}%) - 目標: 40%`);
console.log(`  中等: ${sentimentCounts.neutral} (${neutralPercent}%) - 目標: 30%`);
console.log(`  負面: ${sentimentCounts.negative} (${negativePercent}%) - 目標: 30%`);

// 驗證日期範圍
const now = new Date();
const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
const allDatesValid = news.every(item => item.date >= thirtyDaysAgo && item.date <= now);
console.log(`\n✓ 新聞日期範圍: ${allDatesValid ? '所有新聞都在過去 30 天內' : '有新聞超出範圍'}`);

// 驗證新聞來源
const usedSources = [...new Set(news.map(item => item.source))];
console.log(`\n✓ 新聞來源數量: ${usedSources.length} (需求: 至少 5 個)`);
console.log(`  來源列表: ${usedSources.join(', ')}`);

// 驗證股票情緒分數
const topPositive = [...stocks].sort((a, b) => b.sentimentScore - a.sentimentScore).slice(0, 3);
const topNegative = [...stocks].sort((a, b) => a.sentimentScore - b.sentimentScore).slice(0, 3);

console.log(`\n✓ 最正面股票 Top 3:`);
topPositive.forEach((stock, i) => {
  console.log(`  ${i + 1}. ${stock.code} ${stock.name} (分數: ${stock.sentimentScore.toFixed(2)})`);
});

console.log(`\n✓ 最負面股票 Top 3:`);
topNegative.forEach((stock, i) => {
  console.log(`  ${i + 1}. ${stock.code} ${stock.name} (分數: ${stock.sentimentScore.toFixed(2)})`);
});

console.log('\n=== 驗證完成 ===');
