import { createContext, useContext, useState, useEffect } from 'react';
import { generateMockData } from '../utils/mockData';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [stocks, setStocks] = useState([]);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // 初始化模擬資料
    const { stocks: mockStocks, news: mockNews } = generateMockData();
    setStocks(mockStocks);
    setNews(mockNews);
    setLoading(false);
  }, []);
  
  return (
    <DataContext.Provider value={{ stocks, news, loading }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
