import React, { useState, useEffect } from "react";
import ReturnsChart from "./components/ReturnsChart";
import VarTable from "./components/VarTable";
import { fetchReturns as apiFetchReturns, fetchVars as apiFetchVars } from "./api/api";

const API_URL = process.env.REACT_APP_API_URL || "http://backend:8000";

const App: React.FC = () => {
  const [symbol, setSymbol] = useState("AAPL");
  const [level, setLevel] = useState(95);
  const [returns, setReturns] = useState<number[]>([]);
  const [dates, setDates] = useState<string[]>([]);
  const [vars, setVars] = useState<any>({});

  useEffect(() => {
    const getReturns = async () => {
      try {
        const data = await apiFetchReturns(symbol);
        setReturns(data.returns);
        setDates(data.dates);
      } catch (err) {
        console.error(err);
      }
    };

    const getVars = async () => {
      try {
        const data = await apiFetchVars(symbol, level);
        setVars(data.vars);
      } catch (err) {
        console.error(err);
      }
    };

    getReturns();
    getVars();
  }, [symbol, level]);

  return (
    <div style={{ padding: 20 }}>
      <h1>Stock VaR Analysis</h1>
      <div>
        <label>Stock: </label>
        <select value={symbol} onChange={(e) => setSymbol(e.target.value)}>
          <option value="AAPL">AAPL</option>
          <option value="GOOGL">GOOGL</option>
        </select>

        <label style={{ marginLeft: 20 }}>Confidence Level: </label>
        <select value={level} onChange={(e) => setLevel(Number(e.target.value))}>
          <option value={95}>95%</option>
          <option value={99}>99%</option>
        </select>
      </div>

      <ReturnsChart dates={dates} returns={returns} />
      <VarTable vars={vars} />
      <div style={{ marginTop: 20, whiteSpace: "pre-line" }}>
        {generateAnalysis(returns, vars, symbol)}
      </div>
    </div>
  );
};

const generateAnalysis = (returns: number[], vars: any, symbol: string) => {
  if (!returns.length || !vars) return "";

  const avgReturn = (returns.reduce((a, b) => a + b, 0) / returns.length) * 100;
  const histVar95 = vars["95"]?.historical_var * 100;
  const paramVar95 = vars["95"]?.parametric_var * 100;

  let text = `Analysis for ${symbol}:\n`;
  text += `Average daily return: ${avgReturn.toFixed(2)}%\n`;
  text += `95% Historical VaR: ${histVar95.toFixed(2)}%, Parametric VaR: ${paramVar95.toFixed(2)}%\n`;

  if (histVar95 > paramVar95) {
    text += "The stock has higher historical risk than the parametric estimate.";
  } else {
    text += "The parametric model predicts higher risk than historical data.";
  }

  return text;
};


export default App;
