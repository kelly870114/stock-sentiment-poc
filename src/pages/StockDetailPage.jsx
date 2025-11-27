import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import SentimentStats from '../components/SentimentStats';
import NewsList from '../components/NewsList';
import { getStockByCode, getNewsByStockCode } from '../utils/dataHelpers';
import './StockDetailPage.css';

function StockDetailPage() {
  const { stockCode } = useParams();
  const navigate = useNavigate();
  const { stocks, news, loading } = useData();

  if (loading) {
    return <div className="loading">載入中...</div>;
  }

  const stock = getStockByCode(stocks, stockCode);

  if (!stock) {
    return (
      <div className="error-page">
        <div className="error-content">
          <h2>找不到股票</h2>
          <p>股票代碼 {stockCode} 不存在</p>
          <button className="back-button" onClick={() => navigate('/')}>
            返回首頁
          </button>
        </div>
      </div>
    );
  }

  const stockNews = getNewsByStockCode(news, stockCode);

  return (
    <div className="stock-detail-page">
      <div className="container">
        <button className="back-link" onClick={() => navigate('/')}>
          ← 返回首頁
        </button>

        <div className="stock-header">
          <h1 className="stock-title">
            {stock.code} {stock.name}
          </h1>
        </div>

        <SentimentStats
          positive={stock.positiveCount}
          neutral={stock.neutralCount}
          negative={stock.negativeCount}
          total={stock.positiveCount + stock.neutralCount + stock.negativeCount}
        />

        <section className="related-news-section">
          <h2 className="section-title">相關新聞</h2>
          <NewsList news={stockNews} showStockCode={false} />
        </section>
      </div>
    </div>
  );
}

export default StockDetailPage;
