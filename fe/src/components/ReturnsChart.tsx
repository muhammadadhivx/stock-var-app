import React from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, PointElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Title, Tooltip, Legend);

interface Props {
  dates: string[];
  returns: number[];
}

const ReturnsChart: React.FC<Props> = ({ dates, returns }) => {
  const data = {
    labels: dates,
    datasets: [
      {
        label: "Daily Returns",
        data: returns,
        borderColor: "blue",
        backgroundColor: "lightblue",
      },
    ],
  };

  return <Line data={data} />;
};

export default ReturnsChart;
