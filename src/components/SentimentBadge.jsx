import { memo } from 'react';
import './SentimentBadge.css';

const SentimentBadge = memo(function SentimentBadge({ sentiment }) {
  const getSentimentText = () => {
    switch (sentiment) {
      case 'positive':
        return '正面';
      case 'neutral':
        return '中等';
      case 'negative':
        return '負面';
      default:
        return '未知';
    }
  };

  return (
    <span 
      className={`sentiment-badge sentiment-${sentiment}`}
      aria-label={`情緒: ${getSentimentText()}`}
    >
      {getSentimentText()}
    </span>
  );
});

export default SentimentBadge;
