import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { products } from "../data/products";

export default function HomePage() {
  // pick first 3 as featured
  const featured = products.slice(0, 3);

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="grid gap-8 md:grid-cols-2 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900"
          >
            Premium electronics for your{" "}
            <span className="text-slate-900 underline decoration-slate-300">
              everyday
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="mt-4 text-sm md:text-base text-slate-600 leading-relaxed"
          >
            Discover a curated collection of headphones, watches and gaming
            gear. This project is built with React, React Router, Context API,
            and Tailwind-style CSS – perfect to showcase on your resume.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <Link
              to="/products"
              className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition"
            >
              Start shopping
            </Link>
            <Link
              to="/dashboard"
              className="px-4 py-2.5 rounded-full border border-slate-300 text-sm text-slate-800 bg-white hover:bg-slate-50 transition"
            >
              View dashboard
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.18 }}
            className="mt-6 text-xs text-slate-500 space-y-1"
          >
            <p>Built with: React • React Router • Context API • Vite.</p>
            <p>Features: cart, wishlist, protected routes, filters, checkout.</p>
          </motion.div>
        </div>

        {/* Simple “hero card” with image collage feel */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-white rounded-3xl shadow-sm border border-slate-200 p-4 md:p-6 flex flex-col gap-4"
        >
          <div className="grid grid-cols-2 gap-3">
            {featured.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl overflow-hidden bg-slate-100"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-32 object-cover"
                />
              </div>
            ))}
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Demo e-commerce
            </p>
            <p className="text-sm text-slate-600">
              Includes product listing, filters, wishlist, cart and a fake
              checkout flow using React Context.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Featured products row */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Featured products
          </h2>
          <Link
            to="/products"
            className="text-xs font-medium text-slate-700 hover:text-slate-900"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {featured.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden"
            >
              <Link to={`/products/${product.id}`}>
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
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
