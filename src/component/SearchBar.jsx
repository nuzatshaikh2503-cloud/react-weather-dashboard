import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    if (city.trim() !== "") {
      onSearch(city);
      setCity("");
    }
  };

  return (
    <div style={{ marginTop: "10px" }}>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter City Or Country"
        style={{ padding: "8px", width: "200px", marginRight: "5px" }}
      />
      <button onClick={handleSearch} style={{ padding: "8px" }}>
        Search
      </button>
    </div>
  );
};

export default SearchBar;