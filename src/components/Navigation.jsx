import { useNavigate } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  const navigate = useNavigate();

  return (
    <nav className="navigation">
      <div className="nav-container">
        <h1 className="nav-title" onClick={() => navigate('/')}>
          台灣股票輿情分析平台
        </h1>
      </div>
    </nav>
  );
}

export default Navigation;
