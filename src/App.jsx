
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "./features/cart/cartSlice";

import {
  Search, ShoppingBag, Menu, X, Plus, Minus,
  Trash2, ArrowRight, Star, Heart, ShoppingCart,
  SlidersHorizontal, Truck, ShieldCheck, RefreshCw
} from "lucide-react";

import "./App.css";

const categories = ["All", "men's clothing", "women's clothing", "jewelery", "electronics"];

function App() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
          throw new Error("Unable to load products.");
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, category, search]);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="store">
      <div className="announcement">
        FREE SHIPPING ON ORDERS OVER $100
      </div>

      <header className="navbar">
        <button className="mobile-menu" aria-label="Menu">
          <Menu size={22} />
        </button>

        <a href="#" className="logo">
          NOVA<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#shop">Shop</a>
          <a href="#shop">Collections</a>
          <a href="#benefits">About</a>
        </nav>

        <div className="nav-actions">
          <div className="search-box">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                document.getElementById("shop")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            />
          </div>

          <button
            className="cart-button"
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
          >
            <ShoppingBag size={21} />
            <span>Cart</span>
            <b>{cartCount}</b>
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="hero-label">THE NEW SEASON COLLECTION</span>
            <h1>
              Find your
              <br />
              <em>everyday</em> style.
            </h1>
            <p>
              Thoughtfully selected essentials for modern living.
              Discover pieces that make every day better.
            </p>
            <a href="#shop" className="hero-button">
              Explore Collection <ArrowRight size={18} />
            </a>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1100"
              alt="Modern fashion store"
            />
            <div className="hero-image-tag">
              <span>CURATED FOR YOU</span>
              <strong>New arrivals · 2026</strong>
            </div>
          </div>
        </section>

        <section className="benefits" id="benefits">
          <div>
            <Truck />
            <span>Free Shipping</span>
            <small>On orders over $100</small>
          </div>
          <div>
            <ShieldCheck />
            <span>Secure Payment</span>
            <small>Protected checkout</small>
          </div>
          <div>
            <RefreshCw />
            <span>Easy Returns</span>
            <small>Within 30 days</small>
          </div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR COLLECTION</span>
              <h2>Shop the essentials.</h2>
              <p>Discover something you'll love.</p>
            </div>

            <div className="product-count">
              {filteredProducts.length} PRODUCTS
            </div>
          </div>

          <div className="filter-row">
            <div className="category-list">
              {categories.map((item) => (
                <button
                  key={item}
                  className={category === item ? "category active" : "category"}
                  onClick={() => setCategory(item)}
                >
                  {item === "All"
                    ? "All Products"
                    : item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
            <div className="filter-label">
              <SlidersHorizontal size={16} />
              <span>Filter Collection</span>
            </div>
          </div>

          {loading && (
            <div className="message">
              <div className="loader"></div>
              <p>Discovering products...</p>
            </div>
          )}

          {error && (
            <div className="message error-message">
              <p>{error}</p>
              <button onClick={() => window.location.reload()}>
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && filteredProducts.length === 0 && (
            <div className="message">
              <p>No products found. Try another search.</p>
            </div>
          )}

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="product-image"
                    loading="lazy"
                  />

                  <button
                    className={
                      favorites.includes(product.id)
                        ? "favorite-button favorited"
                        : "favorite-button"
                    }
                    onClick={() => toggleFavorite(product.id)}
                    aria-label="Toggle favorite"
                  >
                    <Heart
                      size={18}
                      fill={
                        favorites.includes(product.id)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                  <button
                    className="quick-add"
                    onClick={() => dispatch(addToCart(product))}
                  >
                    <Plus size={16} /> Add to Cart
                  </button>
                </div>

                <div className="product-info">
                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3 onClick={() => setSelectedProduct(product)}>
                    {product.title}
                  </h3>

                  <div className="product-bottom">
                    <strong>${product.price.toFixed(2)}</strong>
                    <span className="rating">
                      <Star size={13} fill="currentColor" />
                      {product.rating?.rate ?? "—"}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#" className="logo">NOVA<span>.</span></a>
        <p>Designed for everyday living. © 2026 NOVA Store.</p>
      </footer>

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div>
                <h2>Your Cart</h2>
                <p>{cartCount} items in your bag</p>
              </div>
              <button onClick={() => setCartOpen(false)} aria-label="Close cart">
                <X />
              </button>
            </div>

            <div className="cart-items">
              {cartItems.length === 0 ? (
                <div className="empty-cart">
                  <ShoppingCart size={42} />
                  <h3>Your cart is empty</h3>
                  <p>Looks like you haven't added anything yet.</p>
                  <button onClick={() => setCartOpen(false)}>
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.title} />

                    <div className="cart-item-info">
                      <h4>{item.title}</h4>
                      <strong>${item.price.toFixed(2)}</strong>

                      <div className="quantity-control">
                        <button
                          onClick={() => dispatch(decreaseQuantity(item.id))}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => dispatch(increaseQuantity(item.id))}
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>

                    <button
                      className="remove-button"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      aria-label="Remove item"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="cart-footer">
                <div className="subtotal">
                  <span>Subtotal</span>
                  <strong>${cartTotal.toFixed(2)}</strong>
                </div>
                <p>Shipping and taxes calculated at checkout.</p>
                <button
                  className="checkout-button"
                  onClick={() =>
                    alert("Demo checkout! No real payment will be processed.")
                  }
                >
                  Proceed to Checkout <ArrowRight size={17} />
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {selectedProduct && (
        <div
          className="overlay product-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
            >
              <X />
            </button>

            <img src={selectedProduct.image} alt={selectedProduct.title} />

            <div className="modal-info">
              <span className="product-category">
                {selectedProduct.category}
              </span>
              <h2>{selectedProduct.title}</h2>
              <div className="modal-rating">
                <Star size={16} fill="currentColor" />
                {selectedProduct.rating?.rate} / 5
                <span>({selectedProduct.rating?.count} reviews)</span>
              </div>
              <strong className="modal-price">
                ${selectedProduct.price.toFixed(2)}
              </strong>
              <p>{selectedProduct.description}</p>
              <button
                className="checkout-button"
                onClick={() => {
                  dispatch(addToCart(selectedProduct));
                  setSelectedProduct(null);
                  setCartOpen(true);
                }}
              >
                <ShoppingBag size={17} /> Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
