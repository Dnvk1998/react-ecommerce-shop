import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("none");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  // simulate API loading delay
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredAndSortedProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter((p) =>
        p.name.toLowerCase().includes(term)
      );
    }

    if (sortBy === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, sortBy, searchTerm]);

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast(`${product.name} added to cart`, "success");
  };

  const handleToggleWishlist = (product) => {
    const already = isInWishlist(product.id);
    toggleWishlist(product);
    showToast(
      already
        ? `${product.name} removed from wishlist`
        : `${product.name} added to wishlist`,
      "info"
    );
  };

  // ⏳ skeleton while loading
  if (loading) {
    return (
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Products</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 animate-pulse space-y-3"
            >
              <div className="w-full h-40 bg-slate-200 rounded-md" />
              <div className="h-4 bg-slate-200 rounded w-3/4" />
              <div className="h-3 bg-slate-200 rounded w-1/2" />
              <div className="h-8 bg-slate-200 rounded w-full" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Products</h2>

      {/* Controls */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1 text-xs sm:text-sm rounded-full border transition ${
                  active
                    ? "bg-slate-900 text-slate-50 border-slate-900"
                    : "bg-white text-slate-800 border-slate-300 hover:border-slate-500"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Search + Sort */}
        <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-slate-300 rounded-md px-3 py-1 text-xs sm:text-sm bg-white w-full sm:w-52"
          />

          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="text-slate-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-slate-300 rounded-md px-2 py-1 text-xs sm:text-sm bg-white"
            >
              <option value="none">Default</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredAndSortedProducts.map((product) => {
          const liked = isInWishlist(product.id);

          return (
            <motion.div
              key={product.id}
              className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-lg transition-transform"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              {/* Top: link to details */}
              <Link to={`/products/${product.id}`} className="flex-1">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="px-4 py-3 bg-white">
                  <h3 className="text-sm md:text-base font-medium text-slate-900">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {product.category}
                  </p>
                  <p className="text-sm font-semibold mt-1 text-slate-900">
                    ₹{product.price}
                  </p>
                </div>
              </Link>

              {/* Bottom: actions */}
              <div className="px-4 pb-3 flex gap-2 bg-white">
                <button
                  type="button"
                  onClick={() => handleAddToCart(product)}
                  className="flex-1 text-xs sm:text-sm px-3 py-2 rounded-lg bg-slate-900 text-slate-50 font-medium hover:bg-slate-800 transition"
                >
                  Add to Cart
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleWishlist(product)}
                  className="w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-50 text-lg"
                >
                  {liked ? "♥" : "♡"}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
