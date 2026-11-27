import { useEffect, useState } from "react";
import { getAllProducts } from "../services/productApi";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

function Products({ searchTerm = "" }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        setProducts(data.products || []);
      } catch (err) {
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const filteredProducts = products.filter((product) =>
  product.name
    .toLowerCase()
    .includes((searchTerm || "").trim().toLowerCase())
);

  return (
    <section className="products-section">
      <div className="section-heading">
        <h2>Our Products</h2>
        <p>Fresh picks for your everyday needs.</p>
      </div>

      {filteredProducts.length === 0 ? (
        <p>No matching products found.</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product._id}>
              <div className="product-image">🛒</div>

              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <div className="product-bottom">
                  <strong>₹{product.price}</strong>

                  <button
                    className="add-cart-btn"
                    onClick={() => addToCart(product)}
                    disabled={product.stock <= 0}
                  >
                    <ShoppingCart size={17} />
                    {product.stock <= 0 ? "Out of Stock" : "Add"}
                  </button>
                </div>

                <small>Stock: {product.stock}</small>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Products;    