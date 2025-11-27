import NewsItem from './NewsItem';
import './NewsList.css';

function NewsList({ news, limit, showStockCode = true }) {
  const displayNews = limit ? news.slice(0, limit) : news;

  return (
    <div className="news-list">
      {displayNews.map(item => (
        <NewsItem
          key={item.id}
          stockCode={item.stockCode}
          stockName={item.stockName}
          title={item.title}
          date={item.date}
          source={item.source}
          sentiment={item.sentiment}
          showStockCode={showStockCode}
        />
      ))}
    </div>
  );
}

export default NewsList;
