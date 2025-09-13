import { useState, useEffect } from "react";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Legend,
  Tooltip,
  TimeScale,
} from "chart.js";

import "chartjs-adapter-date-fns";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Legend,
  Tooltip,
  TimeScale,
);

const API_COIN_CHART = import.meta.env.VITE_COIN_API_URL;

export default function CoinChart({ coinId }) {
  const [coinChartData, setCoinChartData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(
    function () {
      async function fetchPrices() {
        try {
          const res = await fetch(
            `${API_COIN_CHART}/${coinId}/market_chart?vs_currency=usd&days=7`,
          );
          const data = await res.json();

          const prices = data.prices.map((price) => ({
            x: price[0],
            y: price[1],
          }));

          setCoinChartData({
            datasets: [
              {
                label: "Price (USD)",
                data: prices,
                fill: true,
                borderColor: "#007bff",
                backgroundColor: "rgba(0, 123, 255, 0.1)",
                pointRadius: 0,
                tension: 0.3,
              },
            ],
          });

          setIsLoading(false);
        } catch (err) {
          console.log(err.message);
        } finally {
          setIsLoading(false);
        }
      }

      fetchPrices();
    },
    [coinId],
  );

  if (isLoading) return <p>Loading chart...</p>;
  return (
    <div style={{ marginTop: "30px" }}>
      <Line
        data={coinChartData}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: { mode: "index", intersect: false },
          },
          scales: {
            x: {
              type: "time",
              time: {
                unit: "day",
              },
              ticks: {
                autoSkip: true,
                maxTicksLimit: 7,
              },
            },
            y: {
              ticks: {
                callback: (value) => `$${value.toLocaleString()}`,
              },
            },
          },
        }}
      />
    </div>
  );
}
