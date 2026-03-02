"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { products, categories } from "./data";
import ProductCard from "./components/ProductCard";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function StoreContent() {
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category") || "All";
  const [activeCategory, setActiveCategory] = useState(paramCategory);
  const [sortBy, setSortBy] = useState("featured");

  const filtered = useMemo(() => {
    let list =
      activeCategory === "All"
        ? products
        : products.filter((p) => p.category === activeCategory);

    switch (sortBy) {
      case "price-low":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return list;
  }, [activeCategory, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mt-8 rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 p-8 md:p-12"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Ccircle%20cx%3D%2220%22%20cy%3D%2220%22%20r%3D%221%22%20fill%3D%22rgba(255%2C255%2C255%2C0.1)%22%2F%3E%3C%2Fsvg%3E')] opacity-50" />
        <div className="relative z-10 max-w-lg">
          <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-medium backdrop-blur-sm mb-4">
            ✨ New Collection 2026
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
            Discover Premium Products
          </h1>
          <p className="text-white/80 text-lg mb-6">
            Curated collection of modern essentials for your lifestyle.
          </p>
          <button
            onClick={() => setActiveCategory("All")}
            className="px-6 py-2.5 rounded-full bg-white text-indigo-600 font-medium text-sm hover:bg-white/90 transition-colors"
          >
            Shop Now →
          </button>
        </div>
        <div className="hidden md:flex absolute right-12 top-1/2 -translate-y-1/2 text-[120px] opacity-50">
          🛍️
        </div>
      </motion.div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-10 mb-8">
        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-indigo-500 text-white"
                  : "bg-[#1a1a1a] text-[#a1a1a1] border border-[#2a2a2a] hover:text-white hover:border-[#444]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 rounded-xl bg-[#1a1a1a] text-sm text-[#a1a1a1] border border-[#2a2a2a] outline-none cursor-pointer hover:border-[#444] transition-colors"
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Results count */}
      <p className="text-sm text-[#a1a1a1] mb-6">
        Showing{" "}
        <span className="text-white font-medium">{filtered.length}</span>{" "}
        products
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <span className="text-5xl mb-4 block">🔍</span>
          <h3 className="text-lg font-semibold text-white">No products found</h3>
          <p className="text-[#a1a1a1] mt-2">
            Try a different category or clear filters.
          </p>
        </div>
      )}

      {/* Features Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
        {[
          { icon: "🚚", title: "Free Shipping", desc: "On orders over $50" },
          { icon: "🔄", title: "Easy Returns", desc: "30-day return policy" },
          { icon: "🔒", title: "Secure Payment", desc: "256-bit SSL encrypted" },
          { icon: "💬", title: "24/7 Support", desc: "Always here to help" },
        ].map((feature) => (
          <div
            key={feature.title}
            className="flex items-center gap-3 p-4 rounded-xl bg-[#141414] border border-[#1e1e1e]"
          >
            <span className="text-2xl">{feature.icon}</span>
            <div>
              <h4 className="text-sm font-medium text-white">{feature.title}</h4>
              <p className="text-xs text-[#a1a1a1]">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EcommercePage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin h-8 w-8 border-2 border-indigo-500 border-t-transparent rounded-full" />
        </div>
      }
    >
      <StoreContent />
    </Suspense>
  );
}
