
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h1>Product Catalog</h1>

      <nav aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#products">Products</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
