import { useNavigate } from 'react-router-dom';
import './RankingBoard.css';

function RankingBoard({ title, stocks, type }) {
  const navigate = useNavigate();

  const handleStockClick = (stockCode) => {
    navigate(`/stock/${stockCode}`);
  };

  return (
    <div className={`ranking-board ranking-${type}`}>
      <h2 className="ranking-title">{title}</h2>
      <div className="ranking-list">
        {stocks.map((stock, index) => (
          <div 
            key={stock.code} 
            className="ranking-item"
            onClick={() => handleStockClick(stock.code)}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => {
              if (e.key === 'Enter') handleStockClick(stock.code);
            }}
            aria-label={`第 ${index + 1} 名: ${stock.name} (${stock.code})`}
          >
            <div className="ranking-rank">{index + 1}</div>
            <div className="ranking-info">
              <div className="ranking-stock">
                <span className="ranking-code">{stock.code}</span>
                <span className="ranking-name">{stock.name}</span>
              </div>
              <div className="ranking-score">
                情緒分數: {stock.sentimentScore.toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RankingBoard;
