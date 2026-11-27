import { ShoppingBasket, Mail, Phone } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-brand">
          <div className="footer-logo">
            <ShoppingBasket size={28} />
            <h2>GroceryGo</h2>
          </div>

          <p>
            Fresh groceries, quality products and everyday
            essentials delivered to your doorstep.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/cart">My Cart</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>
            <Mail size={16} /> support@grocerygo.com
          </p>
          <p>
            <Phone size={16} /> +91 9876543210
          </p>
          <p>Follow GroceryGo on Instagram</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 GroceryGo. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;