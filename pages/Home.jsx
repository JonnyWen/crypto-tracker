import { useEffect, useState } from "react";
import { fetchCrypto } from "../api/coinGecko";
import { CryptoCard } from "../components/CryptoCard";

export const Home = () => {
    const [cryptoList, setCryptoList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchCryptoData();
    }, []);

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

    return (
        <div className="app">
            {isLoading ? (
                <div className="loading">
                    <div className="spinner" />
                    <p>Loading crypto data...</p>
                </div> 
            ) : (
                <div className="crypto-container">
                    {cryptoList.map((crypto, key) => (
                        <CryptoCard crypto={crypto}/>
                    ))}
                </div>
            )} 
        </div>
    );
};