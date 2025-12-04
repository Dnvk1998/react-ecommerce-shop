import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useCart();
  const { showToast } = useToast();

  const subtotal = cartTotal;
  const gst = Math.round(subtotal * 0.18); // 18% GST
  const grandTotal = subtotal + gst;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const order = {
      total: grandTotal,
      items: cartItems,
      placedAt: new Date().toISOString(),
    };

    localStorage.setItem("lastOrder", JSON.stringify(order));
    clearCart();
    showToast("Order placed successfully!", "success");
    navigate("/order-success", { state: { total: grandTotal } });
  };

  if (cartItems.length === 0) {
    return (
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Checkout</h2>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <p>Your cart is empty. Add some items before checkout.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Checkout</h2>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Left: form */}
        <form
          onSubmit={handlePlaceOrder}
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 space-y-3"
        >
          <p className="text-sm font-medium text-slate-800">
            Shipping details
          </p>

          <div>
            <label className="block text-sm font-medium mb-1">
              Full name
            </label>
            <input
              type="text"
              required
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
              placeholder="Kalyan Varma"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Address
            </label>
            <textarea
              required
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
              rows={3}
              placeholder="House no, street, area"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">
                City
              </label>
              <input
                type="text"
                required
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                placeholder="Hyderabad"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Pincode
              </label>
              <input
                type="text"
                required
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                placeholder="500001"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Payment method
            </label>
            <select
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
              defaultValue="cod"
            >
              <option value="cod">Cash on delivery (demo)</option>
              <option value="card" disabled>
                Credit / Debit card (disabled in demo)
              </option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition"
          >
            Place Order
          </button>
        </form>

        {/* Right: summary */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 space-y-3 text-sm">
          <p className="font-medium text-slate-800">Order summary</p>

          <div className="space-y-1">
            <p>Items in cart: {cartItems.length}</p>
            <p>Subtotal: ₹{subtotal}</p>
            <p>GST (18%): ₹{gst}</p>
            <p className="font-semibold text-base mt-2">
              Payable amount: ₹{grandTotal}
            </p>
          </div>

          <div className="mt-2 border-t border-slate-200 pt-3 text-xs text-slate-500 leading-relaxed">
            <p>
              This is a demo checkout flow built with React and Context API.
              No real payment is processed – perfect for portfolio and
              interviews.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
