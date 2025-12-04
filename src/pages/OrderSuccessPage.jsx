import { Link, useLocation } from "react-router-dom";

export default function OrderSuccessPage() {
  const location = useLocation();
  const total = location.state?.total ?? null;

  return (
    <section className="flex justify-center">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 w-full max-w-md text-center space-y-3">
        <h2 className="text-xl font-semibold">Order Successful 🎉</h2>
        <p className="text-sm text-slate-600">
          Thank you for your purchase! Your order has been placed successfully.
        </p>

        {total !== null && (
          <p className="font-semibold">Order total: ₹{total}</p>
        )}

        <p className="text-xs text-slate-500">
          In a real app, this page would show order ID, payment status and
          delivery details.
        </p>

        <div className="pt-2 flex gap-2 justify-center">
          <Link
            to="/products"
            className="px-4 py-2 rounded-lg bg-slate-900 text-slate-50 text-sm font-medium hover:bg-slate-800 transition"
          >
            Continue Shopping
          </Link>
          <Link
            to="/"
            className="px-4 py-2 rounded-lg border border-slate-300 text-sm hover:bg-slate-50 transition"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
