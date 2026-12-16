import React from "react";

const ProductList = React.memo(function ProductList({ products }) {
  console.log("ProductList rendered");

  return (
    <div>
      <h2>Product List</h2>

      {products.map((product) => (
        <p key={product.id}>
          {product.name} - ₹{product.price}
        </p>
      ))}
    </div>
  );
});

export default ProductList