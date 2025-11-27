/**
 * 資料處理工具函式
 */

/**
 * 取得最正面的 Top N 股票
 * @param {Array<Stock>} stocks - 股票陣列
 * @param {number} limit - 數量限制
 * @returns {Array<Stock>} 排序後的股票陣列
 */
export function getTopPositiveStocks(stocks, limit = 10) {
  return [...stocks]
    .sort((a, b) => b.sentimentScore - a.sentimentScore)
    .slice(0, limit);
}

/**
 * 取得最負面的 Top N 股票
 * @param {Array<Stock>} stocks - 股票陣列
 * @param {number} limit - 數量限制
 * @returns {Array<Stock>} 排序後的股票陣列
 */
export function getTopNegativeStocks(stocks, limit = 10) {
  return [...stocks]
    .sort((a, b) => a.sentimentScore - b.sentimentScore)
    .slice(0, limit);
}

/**
 * 取得最新的 N 則新聞
 * @param {Array<NewsItem>} news - 新聞陣列
 * @param {number} limit - 數量限制
 * @returns {Array<NewsItem>} 排序後的新聞陣列
 */
export function getLatestNews(news, limit = 20) {
  return [...news]
    .sort((a, b) => b.date - a.date)
    .slice(0, limit);
}

/**
 * 根據股票代碼篩選新聞
 * @param {Array<NewsItem>} news - 新聞陣列
 * @param {string} stockCode - 股票代碼
 * @returns {Array<NewsItem>} 篩選後的新聞陣列
 */
export function getNewsByStockCode(news, stockCode) {
  return news
    .filter(item => item.stockCode === stockCode)
    .sort((a, b) => b.date - a.date);
}

/**
 * 根據股票代碼查找股票
 * @param {Array<Stock>} stocks - 股票陣列
 * @param {string} stockCode - 股票代碼
 * @returns {Stock|undefined} 股票資料
 */
export function getStockByCode(stocks, stockCode) {
  return stocks.find(stock => stock.code === stockCode);
}

/**
 * 格式化日期
 * @param {Date} date - 日期物件
 * @returns {string} 格式化後的日期字串
 */
export function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 計算百分比
 * @param {number} value - 數值
 * @param {number} total - 總數
 * @returns {string} 百分比字串
 */
export function calculatePercentage(value, total) {
  if (total === 0) return '0%';
  return `${Math.round((value / total) * 100)}%`;
}
