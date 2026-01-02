import { useParams } from "react-router";

export const CoinDetail = () => {
    const { id } = useParams; // read dynamic values from url
    
    return <div>This is the coin page: {id} </div>;
};