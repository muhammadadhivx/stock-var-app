import axios from "axios";

const BASE_URL = "http://localhost:8000/api";

export const fetchReturns = async (symbol: string) => {
    try {
        const response = await axios.get(`${BASE_URL}/returns/${symbol}`);
        return response.data;
    } catch (err) {
        console.error("Error fetching returns:", err);
        throw err;
    }
};

export const fetchVars = async (symbol: string, level?: number) => {
    try {
        const url = level ? `${BASE_URL}/var/${symbol}?level=${level}` : `${BASE_URL}/var/${symbol}`;
        const response = await axios.get(url);
        return response.data;
    } catch (err) {
        console.error("Error fetching VaR:", err);
        throw err;
    }
};
