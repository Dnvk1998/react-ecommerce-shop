import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";

import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import RequireAuth from "./components/RequireAuth";

// Lazy loaded pages for performance
const WishlistPage = lazy(() => import("./pages/WishlistPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* Public pages */}
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:productId" element={<ProductDetailsPage />} />
          <Route path="cart" element={<CartPage />} />

          <Route
            path="wishlist"
            element={
              <Suspense
                fallback={
                  <div className="flex justify-center py-16 text-sm text-slate-500">
                    Loading wishlist…
                  </div>
                }
              >
                <WishlistPage />
              </Suspense>
            }
          />

          {/* Protected pages */}
          <Route
            path="dashboard"
            element={
              <RequireAuth>
                <Suspense
                  fallback={
                    <div className="flex justify-center py-16 text-sm text-slate-500">
                      Loading dashboard…
                    </div>
                  }
                >
                  <DashboardPage />
                </Suspense>
              </RequireAuth>
            }
          />

          <Route
            path="checkout"
            element={
              <RequireAuth>
                <CheckoutPage />
              </RequireAuth>
            }
          />

          <Route
            path="order-success"
            element={
              <RequireAuth>
                <OrderSuccessPage />
              </RequireAuth>
            }
          />

          <Route path="login" element={<LoginPage />} />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
