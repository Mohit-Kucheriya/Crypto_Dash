import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";

import Home from "./pages/Home";
import About from "./pages/About";
import CoinDetails from "./pages/CoinDetails";
import Error from "./components/Error";
import NavBar from "./components/NavBar";
import NotFound from "./pages/NotFound";

const API_COINS = import.meta.env.VITE_COINS_API_URL;

export default function App() {
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [limit, setLimit] = useState(10);
  const [inputSearch, setInputSearch] = useState("");
  const [sortBy, setSortBy] = useState("market_cap_desc");

  useEffect(
    function () {
      async function fetchCoinsData() {
        try {
          const res = await fetch(
            `${API_COINS}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`,
          );
          if (!res.ok) throw new Error("Failed to fetch coins data");
          const data = await res.json();
          setCoins(data);
        } catch (err) {
          setError(err.message);
        } finally {
          setIsLoading(false);
        }
      }

      fetchCoinsData();
    },
    [limit],
  );

  return (
    <>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              coins={coins}
              isLoading={isLoading}
              error={error}
              limit={limit}
              setLimit={setLimit}
              inputSearch={inputSearch}
              setInputSearch={setInputSearch}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/coin/:id" element={<CoinDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
