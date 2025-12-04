import { Link, NavLink, Outlet } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";

export default function MainLayout() {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();
  const { wishlist } = useWishlist();

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const navLinkClass = ({ isActive }) =>
    `text-sm md:text-base hover:text-slate-100 transition ${
      isActive ? "font-semibold text-white" : "text-slate-200"
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      {/* HEADER */}
      <header className="bg-slate-900 text-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-bold text-lg tracking-tight">React Shop</span>
          </Link>

          <nav className="flex items-center gap-4">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/products" className={navLinkClass}>
              Products
            </NavLink>
            <NavLink to="/cart" className={navLinkClass}>
              Cart{cartCount > 0 && <span> ({cartCount})</span>}
            </NavLink>
            <NavLink to="/wishlist" className={navLinkClass}>
              Wishlist{wishlistCount > 0 && <span> ({wishlistCount})</span>}
            </NavLink>
            {user && (
              <NavLink to="/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>
            )}

            {/* Auth section */}
            {user ? (
              <div className="flex items-center gap-3 ml-2">
                <span className="text-xs sm:text-sm text-slate-200">
                  Hello, <span className="font-semibold">{user.username}</span>
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className="px-3 py-1 rounded-full text-xs bg-slate-100 text-slate-900 hover:bg-white"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="ml-2 px-3 py-1 rounded-full text-xs bg-white text-slate-900 hover:bg-slate-100"
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-6xl mx-auto px-4 py-6 w-full">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="mt-8 border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-4 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} React Shop. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
