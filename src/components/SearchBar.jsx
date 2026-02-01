function SearchBar({ setSearchTerm }) {
  return (
    <input
      type="text"
      placeholder="Search projects..."
      className="search"
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}

export default SearchBar;
