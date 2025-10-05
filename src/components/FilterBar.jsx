import React from "react";

const FilterBar = ({ setFilter }) => {
  const handleCategoryChange = (e) => {
    setFilter((prev) => ({ ...prev, category: e.target.value }));
  };

  const handlePriceChange = (e) => {
    setFilter((prev) => ({ ...prev, price: e.target.value }));
  };

  return (
    <div className="filter-bar">
      <select onChange={handleCategoryChange}>
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Books">Books</option>
        <option value="Accessories">Accessories</option>
      </select>

      <select onChange={handlePriceChange}>
        <option value="All">All Prices</option>
        <option value="Low">Below ₹2000</option>
        <option value="Mid">₹2000 - ₹5000</option>
        <option value="High">Above ₹5000</option>
      </select>
    </div>
  );
};

export default FilterBar;
