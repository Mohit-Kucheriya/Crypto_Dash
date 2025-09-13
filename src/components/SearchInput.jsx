export default function SearchInput({ inputSearch, setInputSearch }) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Search coins or symbols"
        value={inputSearch}
        onChange={(e) => setInputSearch(e.target.value)}
      />
    </div>
  );
}
