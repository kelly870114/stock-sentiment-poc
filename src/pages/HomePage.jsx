import { useMemo } from 'react';
import { useData } from '../context/DataContext';
import RankingBoard from '../components/RankingBoard';
import NewsList from '../components/NewsList';
import { getTopPositiveStocks, getTopNegativeStocks, getLatestNews } from '../utils/dataHelpers';
import './HomePage.css';

function HomePage() {
  const { stocks, news, loading } = useData();

  const topPositive = useMemo(() => getTopPositiveStocks(stocks, 10), [stocks]);
  const topNegative = useMemo(() => getTopNegativeStocks(stocks, 10), [stocks]);
  const latestNews = useMemo(() => getLatestNews(news, 20), [news]);

  if (loading) {
    return <div className="loading">載入中...</div>;
  }

  return (
    <div className="home-page">
      <div className="container">
        <section className="rankings-section">
          <RankingBoard 
            title="最正面 Top 10" 
            stocks={topPositive} 
            type="positive" 
          />
          <RankingBoard 
            title="最負面 Top 10" 
            stocks={topNegative} 
            type="negative" 
          />
        </section>

        <section className="news-section">
          <h2 className="section-title">近期新聞總覽</h2>
          <NewsList news={latestNews} limit={20} showStockCode={true} />
        </section>
      </div>
    </div>
  );
}

export default HomePage;
