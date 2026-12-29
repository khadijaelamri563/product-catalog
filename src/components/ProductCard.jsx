function ProductCard({ product }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <strong>{product.price} DH</strong>
    </div>
  );
}

export default ProductCard;