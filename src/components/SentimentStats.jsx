import { calculatePercentage } from '../utils/dataHelpers';
import './SentimentStats.css';

function SentimentStats({ positive, neutral, negative, total }) {
  return (
    <div className="sentiment-stats">
      <h3 className="stats-title">情緒統計</h3>
      <div className="stats-grid">
        <div className="stat-item stat-positive">
          <div className="stat-label">正面</div>
          <div className="stat-value">{positive}</div>
          <div className="stat-percentage">{calculatePercentage(positive, total)}</div>
        </div>
        <div className="stat-item stat-neutral">
          <div className="stat-label">中等</div>
          <div className="stat-value">{neutral}</div>
          <div className="stat-percentage">{calculatePercentage(neutral, total)}</div>
        </div>
        <div className="stat-item stat-negative">
          <div className="stat-label">負面</div>
          <div className="stat-value">{negative}</div>
          <div className="stat-percentage">{calculatePercentage(negative, total)}</div>
        </div>
      </div>
      <div className="stats-total">
        總新聞數: {total}
      </div>
    </div>
  );
}

export default SentimentStats;
