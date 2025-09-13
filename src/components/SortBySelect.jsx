export default function SortBySelect({ sortBy, setSortBy }) {
  return (
    <div className="controls">
      <label htmlFor="sortBy">Sort By:</label>
      <select
        id="sortBy"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="market_cap_desc">Market Cap (🔺High TO Low🔻)</option>
        <option value="market_cap_asc">Market Cap (🔻Low TO High🔺)</option>
        <option value="price_desc">Price (🔺High TO Low🔻)</option>
        <option value="price_asc">Price (🔻Low TO High🔺)</option>
        <option value="change_desc">24h Change (🔺High TO Low🔻)</option>
        <option value="change_asc">24h Change (🔻Low TO High🔺)</option>
      </select>
    </div>
  );
}
