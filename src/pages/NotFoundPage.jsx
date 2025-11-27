import { useNavigate } from 'react-router-dom';
import './NotFoundPage.css';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <h1 className="not-found-title">404</h1>
        <h2>找不到頁面</h2>
        <p>抱歉，您訪問的頁面不存在。</p>
        <button className="home-button" onClick={() => navigate('/')}>
          返回首頁
        </button>
      </div>
    </div>
  );
}

export default NotFoundPage;
