import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function DashboardPage() {
  const { user } = useAuth();
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("lastOrder");
    if (stored) {
      setLastOrder(JSON.parse(stored));
    }
  }, []);

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold">
          Welcome back, {user?.username || "Guest"}
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          This is your demo dashboard. Here you can quickly jump to pages and
          see your last order summary.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Quick actions */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 space-y-3">
          <h3 className="font-semibold text-sm">Quick actions</h3>
          <div className="flex flex-wrap gap-2 text-sm">
            <Link
              to="/products"
              className="px-3 py-1 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition"
            >
              Browse products
            </Link>
            <Link
              to="/cart"
              className="px-3 py-1 rounded-lg border border-slate-300 hover:bg-slate-50 transition"
            >
              View cart
            </Link>
            <Link
              to="/wishlist"
              className="px-3 py-1 rounded-lg border border-slate-300 hover:bg-slate-50 transition"
            >
              Wishlist
            </Link>
          </div>
        </div>

        {/* Last order */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 space-y-2">
          <h3 className="font-semibold text-sm">Last order</h3>
          {lastOrder ? (
            <>
              <p className="text-sm">
                Total:{" "}
                <span className="font-semibold">₹{lastOrder.total}</span>
              </p>
              <p className="text-xs text-slate-500">
                Placed at:{" "}
                {new Date(lastOrder.placedAt).toLocaleString()}
              </p>
              <p className="text-xs text-slate-500">
                Items: {lastOrder.items.length}
              </p>
            </>
          ) : (
            <p className="text-sm text-slate-500">
              You haven&apos;t placed any orders in this demo yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
