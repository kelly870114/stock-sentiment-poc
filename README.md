# 台灣股票輿情分析平台

一個使用 React.js 開發的台灣股票輿情分析平台，展示台灣上市公司的新聞輿情分析結果。

## 功能特色

### 首頁
- **股票輿情排行榜**：並排顯示最正面 Top 10 和最負面 Top 10 股票
- **近期新聞總覽**：顯示最新 20 則跨所有股票的新聞
- **情緒標籤**：使用顏色標籤顯示情緒（綠色=正面、黃色=中等、紅色=負面）
- **快速導航**：點擊股票代碼或排行榜項目可進入詳情頁

### 股票詳情頁
- **情緒統計**：顯示該股票的正面/中等/負面新聞數量和百分比
- **相關新聞列表**：顯示該股票的所有相關新聞，按日期排序
- **返回導航**：提供返回首頁的按鈕

### 響應式設計
- 桌面版：排行榜並排顯示
- 行動版：排行榜垂直排列
- 所有裝置上都能良好顯示和操作

## 技術架構

- **前端框架**：React.js 18.x
- **路由管理**：React Router v6
- **狀態管理**：React Context API
- **建置工具**：Vite
- **樣式方案**：CSS Modules

## 模擬資料規格

- **股票數量**：20 家台灣上市公司（台積電、鴻海、聯發科等）
- **新聞數量**：每支股票 5-8 則新聞
- **情緒分布**：約 40% 正面、30% 中等、30% 負面
- **日期範圍**：過去 30 天內
- **新聞來源**：經濟日報、工商時報、聯合新聞網、鉅亨網、MoneyDJ 理財網

## 快速開始

### 安裝依賴

```bash
npm install
```

### 啟動開發伺服器

```bash
npm run dev
```

應用程式將在 http://localhost:5173/ 啟動

### 建置生產版本

```bash
npm run build
```

### 預覽生產版本

```bash
npm run preview
```

## 專案結構

```
src/
├── components/          # React 元件
│   ├── Navigation.jsx   # 導航列
│   ├── RankingBoard.jsx # 排行榜
│   ├── NewsList.jsx     # 新聞列表
│   ├── NewsItem.jsx     # 單一新聞項目
│   ├── SentimentBadge.jsx # 情緒標籤
│   └── SentimentStats.jsx # 情緒統計
├── pages/              # 頁面元件
│   ├── HomePage.jsx    # 首頁
│   ├── StockDetailPage.jsx # 股票詳情頁
│   └── NotFoundPage.jsx # 404 頁面
├── context/            # Context 狀態管理
│   └── DataContext.jsx # 資料 Context
├── utils/              # 工具函式
│   ├── mockData.js     # 模擬資料生成
│   └── dataHelpers.js  # 資料處理工具
├── App.jsx             # 主應用程式元件
└── main.jsx            # 應用程式入口
```

## 驗證資料

執行以下命令驗證模擬資料是否符合規格：

```bash
node verify-data.js
```

## 瀏覽器支援

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)

## 授權

MIT License
