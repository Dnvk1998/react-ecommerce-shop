import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const product = products.find(
    (p) => String(p.id) === String(productId)
  );

  if (!product) {
    return (
      <div className="text-center p-10 text-slate-500">Product not found.</div>
    );
  }

  const liked = isInWishlist(product.id);

  return (
    <section className="max-w-5xl mx-auto p-6 space-y-6">
      <Link to="/products" className="text-sm text-slate-600 underline">
        ← Back
      </Link>

      <div className="bg-white p-6 rounded-xl shadow border grid md:grid-cols-2 gap-6">
        <img
          src={product.image}
          alt={product.name}
          className="rounded-xl shadow-md w-full"
        />

        <div className="space-y-3">
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="text-slate-600">{product.category}</p>
          <p className="text-xl font-semibold">₹{product.price}</p>
          <p className="text-slate-600 text-sm">{product.description}</p>

          <div className="flex gap-3 mt-4">
            <button
              onClick={() => addToCart(product)}
              className="px-4 py-2 bg-slate-900 text-white rounded-lg"
            >
              Add to Cart
            </button>

            <button
              onClick={() => toggleWishlist(product)}
              className="px-4 py-2 border rounded-lg"
            >
              {liked ? "♥ Remove Wishlist" : "♡ Add Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
