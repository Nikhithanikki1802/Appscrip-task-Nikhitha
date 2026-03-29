import React from "react";

const Header = ({ setSearch }) => {
  return (
    <header style={{ padding: "10px", textAlign: "center" }}>
      <h1>My Store</h1>

      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "200px" }}
      />
    </header>
  );
};

export default Header;