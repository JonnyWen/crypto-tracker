import { useEffect, useState } from "react";
import { fetchCrypto } from "../api/coinGecko";
import { CryptoCard } from "../components/CryptoCard";

export const Home = () => {
    const [cryptoList, setCryptoList] = useState([]);
    const [filteredList, setFilteredList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [viewMode, setViewMode] = useState("grid");
    const [sortBy, setSortBy] = useState("market_cap_rank");
    const [searchQuery, setSearchQuery] = useState("");
    
    // allows init fetch
    useEffect(() => {
        const interval = setInterval(() => {
            fetchCryptoData();
        }, 30000);
    
        return () => clearInterval(interval);
    }, []);
    
    // allows run whenever sortBy / cryptoList states changes value (dependencies)
    useEffect(() => {
        filterAndSort();
    }, [sortBy, cryptoList, searchQuery]);

    const fetchCryptoData = async () => {
        try {
            const data = await fetchCrypto();
            setCryptoList(data); 
        } catch (err) {
            console.error("Error fetching crypto: ", err);
        } finally { // no matter try is success or failure
            setIsLoading(false);
        }
    };

    const filterAndSort = () => {
        let filtered = cryptoList.filter(
            (crypto) => 
                crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase())
        );
        filtered.sort((a, b) => { // a compare b < 0 ? [a, b] : [b, a]
            switch (sortBy) {
                case "name":
                    return a.name.localeCompare(b.name);
                case "price":
                    return a.current_price - b.current_price;
                case "price_descend":
                    return b.current_price - a.current_price;
                case "change":
                    return a.price_change_percentage_24h - b.price_change_percentage_24h;
                case "market":
                    return a.market_cap - b.market_cap;
                default:
                    return a.market_cap_rank - b.market_cap_rank;
            }
        });

        setFilteredList(filtered)
    }

    return (
        <div className="app">
            <header className="header">
                <div className="header-content">
                    <div className="logo-section">
                        <h1>🚀 CryptoTracker</h1>
                        <p>Real-time cryptocurrency prices and market data</p>
                    </div>
                    <div classNmae="search-section">
                        <input 
                            type="text" 
                            placeholder="Search cryptos..." 
                            className="search-input" 
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </header>
            <div className="controls">
                <div className="filter-group">
                    <label>Sort by:</label>
                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="market_cap_rank">Rank</option>
                        <option value="name">Name</option>
                        <option value="price">Price (Low to High)</option>
                        <option value="price_descend">Price (High to Low)</option>
                        <option value="change">24h Change</option>
                        <option value="market_cap">Market Cap</option>
                    </select>
                </div>
                <div className="view-toggle">
                    <button className={viewMode === "grid" ? "active" : ""} 
                            onClick={() => setViewMode("grid")}>
                                Grid
                    </button>
                    <button className={viewMode === "list" ? "active" : ""} 
                            onClick={() => setViewMode("list")}>
                                List
                    </button>
                </div>
            </div>

            {isLoading ? (
                <div className="loading">
                    <div className="spinner" />
                    <p>Loading crypto data...</p>
                </div> 
            ) : (
                <div className={`crypto-container ${viewMode}`}> 
                    {filteredList.map((crypto, key) => (
                        <CryptoCard crypto={crypto} key={key}/>
                    ))}
                </div>
            )}

            <footer className="footer">
                <p>Data provided by CoinGecko API</p>
            </footer>
        </div>
    );
};