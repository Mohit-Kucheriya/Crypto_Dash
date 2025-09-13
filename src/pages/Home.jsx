import Loader from "../components/Loader";
import Error from "../components/Error";
import CoinCard from "../components/CoinCard";
import LimitSelect from "../components/LimitSelect";
import SearchInput from "../components/SearchInput";
import SortBySelect from "../components/SortBySelect";

export default function Home({
  coins,
  isLoading,
  error,
  limit,
  setLimit,
  inputSearch,
  setInputSearch,
  sortBy,
  setSortBy,
}) {
  const filteredSearchCoins = coins
    .filter((coin) => {
      return (
        coin.name.toLowerCase().includes(inputSearch.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(inputSearch.toLowerCase())
      );
    })
    .slice()
    .sort((a, b) => {
      switch (sortBy) {
        case "market_cap_desc":
          return b.market_cap - a.market_cap;
        case "market_cap_asc":
          return a.market_cap - b.market_cap;
        case "price_desc":
          return b.current_price - a.current_price;
        case "price_asc":
          return a.current_price - b.current_price;
        case "change_desc":
          return b.price_change_percentage_24h - a.price_change_percentage_24h;
        case "change_asc":
          return a.price_change_percentage_24h - b.price_change_percentage_24h;
        default:
          throw new Error("Invalid sortBy value");
      }
    });

  return (
    <div>
      <h1>🚀 Crypto Dash</h1>

      <div className="top-controls">
        <SearchInput
          inputSearch={inputSearch}
          setInputSearch={setInputSearch}
        />
        <LimitSelect limit={limit} setLimit={setLimit} />
        <SortBySelect sortBy={sortBy} setSortBy={setSortBy} />
      </div>

      <div>
        {isLoading && <Loader color="#fff" size={30} />}

        {error && <Error error={error} />}

        {!isLoading && !error && (
          <main className="grid">
            {filteredSearchCoins.length > 0 ? (
              filteredSearchCoins.map((coin) => (
                <CoinCard key={coin?.id} coin={coin} />
              ))
            ) : (
              <p>No coins found</p>
            )}
          </main>
        )}
      </div>
    </div>
  );
}
