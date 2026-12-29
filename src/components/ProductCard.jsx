
function ProductCard({ product }) {
  return (
    <article className="product-card">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <strong>{product.price} DH</strong>
      <button type="button">View details</button>
      <p>Product available in our catalog.</p>
    </article>
  );
}

export default ProductCard;
