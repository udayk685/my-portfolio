"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HiShoppingCart, HiStar } from "react-icons/hi";
import { Product } from "../data";
import { useCart } from "../CartContext";

export default function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative rounded-2xl bg-[#141414] border border-[#1e1e1e] overflow-hidden hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/5"
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-500/90 text-white backdrop-blur-sm">
          {product.badge}
        </div>
      )}

      {/* Discount */}
      {product.originalPrice && (
        <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/90 text-white backdrop-blur-sm">
          -
          {Math.round(
            ((product.originalPrice - product.price) / product.originalPrice) *
              100
          )}
          %
        </div>
      )}

      {/* Image / Emoji area */}
      <Link href={`/projects/ecommerce/product/${product.id}`}>
        <div className="relative h-52 bg-gradient-to-br from-[#1a1a1a] to-[#111] flex items-center justify-center group-hover:from-[#1e1e2e] group-hover:to-[#151520] transition-colors duration-500">
          <span className="text-7xl transition-transform duration-500 group-hover:scale-110">
            {product.image}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        <span className="text-xs text-indigo-400 font-medium uppercase tracking-wider">
          {product.category}
        </span>

        {/* Name */}
        <Link href={`/projects/ecommerce/product/${product.id}`}>
          <h3 className="mt-1.5 text-base font-semibold text-[#ededed] group-hover:text-white line-clamp-1 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="mt-1.5 text-sm text-[#a1a1a1] line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <HiStar
                key={i}
                size={14}
                className={
                  i < Math.floor(product.rating)
                    ? "text-amber-400"
                    : "text-[#333]"
                }
              />
            ))}
          </div>
          <span className="text-xs text-[#a1a1a1]">
            {product.rating} ({product.reviews.toLocaleString()})
          </span>
        </div>

        {/* Price & Cart */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-white">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-[#666] line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              addToCart(product, 1, product.colors?.[0], product.sizes?.[0])
            }
            className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all duration-200"
          >
            <HiShoppingCart size={18} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
