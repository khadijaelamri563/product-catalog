
import ProductCard from "./ProductCard";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      description: "Ordinateur portable",
      price: 5000,
    },
    {
      id: 2,
      name: "Smartphone",
      description: "Telephone moderne",
      price: 3000,
    },
    {
      id: 3,
      name: "Headphones",
      description: "Casque audio",
      price: 500,
    },
    {
      id: 4,
      name: "Keyboard",
      description: "Clavier sans fil",
      price: 250,
    },
  ];

  return (
    <section id="products">
      <h2>Our Product Catalog</h2>

      <div className="products-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
