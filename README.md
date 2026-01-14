# 📈 Cryptocurrency Price Tracker

A responsive cryptocurrency dashboard built with React that displays real-time and historical market data using the CoinGecko API, with interactive charts for trend analysis.

---

## ✨ Features

- View real-time cryptocurrency prices, rankings, and market capitalization  
- Search and sort across hundreds of cryptocurrencies  
- Visualize **historical price trends** with interactive charts  
- Toggle between grid and list views  
- Automatic data refresh without page reloads  

---

## 🧠 How It Works

1. The frontend fetches live and historical market data from the **CoinGecko REST API**
2. React state drives sorting, filtering, and search behavior
3. **Recharts** is used to visualize price history over selectable time ranges
4. UI updates dynamically as new data is fetched

---

## 🏗️ Tech Stack

- **React**
- **JavaScript**
- **CSS**
- **CoinGecko REST API**
- **Recharts**

---

## 📁 Project Structure
crypto-tracker/
├── src/
│ ├── components/
│ ├── pages/
│ └── App.js
├── public/
└── package.json


---

## 🚀 Getting Started

### Prerequisites
- Node.js
- npm

### Installation & Run

git clone https://github.com/your-username/crypto-tracker.git
cd crypto-tracker
npm install
npm start

## 📊 Data Visualization

- Interactive line charts for historical price data

- Responsive charts that adapt to screen size

- Smooth transitions and hover tooltips via Recharts

##  📌 Future Improvements

- Time-range selection (1D / 7D / 1M / 1Y)

- Dark/light theme toggle

- Favorite coins watchlist

- Backend caching for reduced API calls

- AI daily crypto market overview
