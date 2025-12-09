import React from "react";

function SearchBar({ searchText, onSearchChange, onSort }) {
  return (
    <div style={styles.container}>
      <input
        type="text"
        placeholder="Search by employee name..."
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
        style={styles.input}
      />
      <button onClick={onSort} style={styles.button}>
        Sort A → Z
      </button>
    </div>
  );
}

const styles = {
  container: {
    marginBottom: "16px",
    display: "flex",
    gap: "8px",
  },
  input: {
    flex: 1,
    padding: "8px 12px",
    fontSize: "14px",
  },
  button: {
    padding: "8px 12px",
    cursor: "pointer",
  },
};

export default SearchBar;
