import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import PageSection from "../components/PageSection";

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
  } = useCart();

  const subtotal = cartTotal;
  const gst = Math.round(subtotal * 0.18); // 18% GST
  const grandTotal = subtotal + gst;

  if (cartItems.length === 0) {
    return (
      <PageSection>
        <h2 className="text-xl font-semibold">Your Cart</h2>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <p>Your cart is empty.</p>
          <Link
            to="/products"
            className="text-slate-900 font-medium mt-2 inline-block"
          >
            Go to products
          </Link>
        </div>
      </PageSection>
    );
  }

  return (
    <PageSection>
      <h2 className="text-xl font-semibold">Your Cart</h2>

      {/* Cart items */}
      <div className="space-y-3">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex items-center gap-4"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-md"
            />

            <div className="flex-1">
              <h3 className="font-medium">{item.name}</h3>
              <p className="text-sm text-slate-600">₹{item.price}</p>

              {/* Quantity controls */}
              <div className="mt-2 flex items-center gap-2 text-sm">
                <button
                  type="button"
                  onClick={() =>
                    updateQuantity(item.id, item.quantity - 1)
                  }
                  className="w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-50"
                >
                  -
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    updateQuantity(item.id, item.quantity + 1)
                  }
                  className="w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-50"
                >
                  +
                </button>
              </div>
            </div>

            <div className="text-right">
              <p className="font-semibold">
                ₹{item.price * item.quantity}
              </p>
              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                className="text-xs mt-2 border border-red-500 text-red-500 px-3 py-1 rounded-md hover:bg-red-50 transition"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1 text-sm">
          <div>Subtotal: ₹{subtotal}</div>
          <div>GST (10%): ₹{gst}</div>
          <div className="font-semibold text-base">
            Grand total: ₹{grandTotal}
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            to="/checkout"
            className="px-4 py-2 rounded-lg bg-slate-900 text-slate-50 text-sm font-medium hover:bg-slate-800 transition"
          >
            Go to Checkout
          </Link>
          <button
            type="button"
            onClick={clearCart}
            className="px-4 py-2 rounded-lg border border-slate-300 text-sm hover:bg-slate-50 transition"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </PageSection>
  );
}
