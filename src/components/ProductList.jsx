

import React from "react";

const ProductList = ({ products, addToCart }) => {
  return (
    <div className="product-list">
      {products.length === 0 ? (
        <p className="no-products">No products found!</p>
      ) : (
        products.map((product) => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>
            <p>Category: {product.category}</p>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))
      )}
    </div>
  );
};

export default ProductList;


