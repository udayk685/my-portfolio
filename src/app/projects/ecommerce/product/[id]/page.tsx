"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  HiStar,
  HiShoppingCart,
  HiHeart,
  HiChevronLeft,
  HiCheck,
  HiShieldCheck,
  HiTruck,
  HiRefresh,
} from "react-icons/hi";
import { products } from "../../data";
import { useCart } from "../../CartContext";
import ProductCard from "../../components/ProductCard";

export default function ProductDetail() {
  const params = useParams();
  const product = products.find((p) => p.id === params.id);
  const { addToCart } = useCart();

  const [selectedColor, setSelectedColor] = useState(
    product?.colors?.[0] || ""
  );
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <span className="text-6xl mb-4">😕</span>
        <h2 className="text-xl font-bold text-white">Product not found</h2>
        <Link
          href="/projects/ecommerce"
          className="mt-4 text-indigo-400 hover:text-indigo-300 text-sm"
        >
          ← Back to store
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-[#a1a1a1] mb-8">
        <Link
          href="/projects/ecommerce"
          className="hover:text-white transition-colors flex items-center gap-1"
        >
          <HiChevronLeft size={16} />
          Store
        </Link>
        <span>/</span>
        <span className="text-[#666]">{product.category}</span>
        <span>/</span>
        <span className="text-white">{product.name}</span>
      </nav>

      {/* Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left - Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl bg-gradient-to-br from-[#1a1a1a] to-[#111] flex items-center justify-center border border-[#1e1e1e] overflow-hidden">
            <motion.span
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-[150px] md:text-[200px]"
            >
              {product.image}
            </motion.span>
          </div>

          {product.badge && (
            <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-indigo-500 text-white text-sm font-medium">
              {product.badge}
            </div>
          )}

          {/* Thumbnail strip (visual effect) */}
          <div className="flex gap-3 mt-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`flex-1 aspect-square rounded-xl border flex items-center justify-center text-3xl ${
                  i === 0
                    ? "border-indigo-500 bg-[#1a1a2e]"
                    : "border-[#1e1e1e] bg-[#141414]"
                }`}
              >
                {product.image}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right - Details */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div>
            <span className="text-xs text-indigo-400 font-medium uppercase tracking-wider">
              {product.category}
            </span>
            <h1 className="mt-2 text-2xl md:text-3xl font-bold text-white">
              {product.name}
            </h1>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <HiStar
                  key={i}
                  size={18}
                  className={
                    i < Math.floor(product.rating)
                      ? "text-amber-400"
                      : "text-[#333]"
                  }
                />
              ))}
            </div>
            <span className="text-sm text-white font-medium">
              {product.rating}
            </span>
            <span className="text-sm text-[#a1a1a1]">
              ({product.reviews.toLocaleString()} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-white">
              ${product.price}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-[#666] line-through">
                  ${product.originalPrice}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 text-sm font-medium">
                  Save $
                  {(product.originalPrice - product.price).toFixed(2)}
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-[#a1a1a1] leading-relaxed">
            {product.longDescription}
          </p>

          {/* Colors */}
          {product.colors && (
            <div>
              <label className="text-sm font-medium text-white mb-3 block">
                Color:{" "}
                <span className="text-[#a1a1a1] font-normal">
                  {selectedColor}
                </span>
              </label>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-xl text-sm transition-all ${
                      selectedColor === color
                        ? "bg-indigo-500/20 border-indigo-500 text-white border"
                        : "bg-[#1a1a1a] border border-[#2a2a2a] text-[#a1a1a1] hover:border-[#444]"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes && (
            <div>
              <label className="text-sm font-medium text-white mb-3 block">
                Size:{" "}
                <span className="text-[#a1a1a1] font-normal">
                  {selectedSize}
                </span>
              </label>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-14 h-10 rounded-xl text-sm font-medium transition-all ${
                      selectedSize === size
                        ? "bg-indigo-500/20 border-indigo-500 text-white border"
                        : "bg-[#1a1a1a] border border-[#2a2a2a] text-[#a1a1a1] hover:border-[#444]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Add to Cart */}
          <div className="flex items-center gap-4 pt-2">
            <div className="flex items-center border border-[#2a2a2a] rounded-xl overflow-hidden bg-[#1a1a1a]">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-3 text-[#a1a1a1] hover:text-white hover:bg-[#222] transition-colors"
              >
                −
              </button>
              <span className="px-4 py-3 text-white font-medium min-w-[48px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-3 text-[#a1a1a1] hover:text-white hover:bg-[#222] transition-colors"
              >
                +
              </button>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className={`flex-1 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                addedToCart
                  ? "bg-green-500 text-white"
                  : "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white hover:opacity-90"
              }`}
            >
              {addedToCart ? (
                <>
                  <HiCheck size={20} /> Added to Cart
                </>
              ) : (
                <>
                  <HiShoppingCart size={20} /> Add to Cart
                </>
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3.5 rounded-xl border border-[#2a2a2a] text-[#a1a1a1] hover:text-red-400 hover:border-red-500/30 transition-all"
            >
              <HiHeart size={20} />
            </motion.button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 pt-4">
            {[
              { icon: HiTruck, text: "Free Shipping" },
              { icon: HiRefresh, text: "30-Day Returns" },
              { icon: HiShieldCheck, text: "2-Year Warranty" },
            ].map((badge) => (
              <div
                key={badge.text}
                className="flex items-center gap-2 p-3 rounded-xl bg-[#141414] border border-[#1e1e1e]"
              >
                <badge.icon className="text-indigo-400 shrink-0" size={18} />
                <span className="text-xs text-[#a1a1a1]">{badge.text}</span>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="pt-4">
            <h3 className="text-sm font-semibold text-white mb-3">
              Key Features
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {product.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <HiCheck className="text-green-400 shrink-0" size={16} />
                  <span className="text-sm text-[#a1a1a1]">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-20">
          <h2 className="text-xl font-bold text-white mb-8">
            You Might Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
