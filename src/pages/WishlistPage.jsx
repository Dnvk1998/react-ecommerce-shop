import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast(`${product.name} added to cart`, "success");
  };

  const handleRemove = (product) => {
    removeFromWishlist(product.id);
    showToast(`${product.name} removed from wishlist`, "info");
  };

  if (wishlist.length === 0) {
    return (
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Wishlist</h2>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <p className="text-sm text-slate-700">
            Your wishlist is empty. Save products you like and come back later.
          </p>
          <Link
            to="/products"
            className="mt-3 inline-block text-sm font-medium text-slate-900"
          >
            Browse products →
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Wishlist</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {wishlist.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl-shadow-sm border border-slate-200 overflow-hidden flex flex-col"
          >
            <Link to={`/products/${product.id}`} className="flex-1">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-cover"
              />
              <div className="px-4 py-3">
                <h3 className="text-sm font-medium text-slate-900">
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

            <div className="px-4 pb-3 flex gap-2">
              <button
                type="button"
                onClick={() => handleAddToCart(product)}
                className="flex-1 text-xs sm:text-sm px-3 py-2 rounded-lg bg-slate-900 text-slate-50 font-medium hover:bg-slate-800 transition"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => handleRemove(product)}
                className="w-28 text-xs border border-slate-300 rounded-lg px-3 py-2 hover:bg-slate-50 transition"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
