import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import SentimentBadge from './SentimentBadge';
import { formatDate } from '../utils/dataHelpers';
import './NewsItem.css';

const NewsItem = memo(function NewsItem({ stockCode, stockName, title, date, source, sentiment, showStockCode = true }) {
  const navigate = useNavigate();

  const handleStockClick = (e) => {
    e.preventDefault();
    navigate(`/stock/${stockCode}`);
  };

  return (
    <div className="news-item">
      <div className="news-header">
        {showStockCode && (
          <button 
            className="stock-code-link" 
            onClick={handleStockClick}
            aria-label={`查看 ${stockName} 詳情`}
          >
            {stockCode} {stockName}
          </button>
        )}
        <SentimentBadge sentiment={sentiment} />
      </div>
      <h3 className="news-title">{title}</h3>
      <div className="news-meta">
        <span className="news-date">{formatDate(date)}</span>
        <span className="news-source">{source}</span>
      </div>
    </div>
  );
});

export default NewsItem;
