import React, { useState } from "react";

const ProductList = () => {
  const products = [
    { name: "Notebook", price: 5, category: "Stationery" },
    { name: "Pen", price: 2, category: "Stationery" },
    { name: "Laptop", price: 800, category: "Electronics" },
    { name: "Headphones", price: 120, category: "Electronics" },
    { name: "Backpack", price: 45, category: "Bags" },
    { name: "Tote Bag", price: 25, category: "Bags" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Stationery", "Bags", "Electronics"];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <h2>Product List with Category Filter</h2>

      {/* Category Filter Dropdown */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={{ marginBottom: "20px", padding: "8px" }}
      >
        {categories.map((category, index) => (
          <option key={index} value={category}>
            {category}
          </option>
        ))}
      </select>

      {/* Product Display */}
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
        {filteredProducts.map((product, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "10px",
              margin: "10px",
              width: "150px",
            }}
          >
            <h4>{product.name}</h4>
            <p>Price: ${product.price}</p>
            <p>Category: {product.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
