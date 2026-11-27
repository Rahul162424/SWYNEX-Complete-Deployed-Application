import { Link } from "react-router-dom";
import { ShoppingBasket, ShoppingCart, Search } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar({ searchTerm, onSearchChange }) {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <ShoppingBasket size={30} />
        <h2>GroceryGo</h2>
      </Link>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for groceries..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        <button type="button">
          <Search size={20} />
        </button>
      </div>

      <div className="nav-actions">
        <Link to="/cart" className="cart-btn">
          <ShoppingCart size={22} />
          <span>Cart ({cartCount})</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;