import React, { useEffect, useState } from 'react';

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:1337/api/products") // ផ្លាស់ប្តូរទៅ URL របស់អ្នក
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.data); // because your JSON has structure: { data: [ ... ] }
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      {products.map((product) => (
        <div key={product.id} className="bg-white rounded shadow p-4">
          <h2 className="text-xl font-bold text-blue-600">{product.Title}</h2>
          <p className="text-sm text-gray-600">{product.Description || "No description"}</p>
          <p className="text-green-700 font-semibold mt-1">${product.Price}</p>
          <p className="text-xs text-gray-500">Stock: {product.Stock}</p>
          <p className="text-xs text-gray-400">Category: {product.Category}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
