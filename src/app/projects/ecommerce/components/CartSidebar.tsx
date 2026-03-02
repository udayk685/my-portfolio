"use client";

import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiPlus, HiMinus, HiTrash } from "react-icons/hi";
import Link from "next/link";
import { useCart } from "../CartContext";

export default function CartSidebar() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-[#111] border-l border-[#2a2a2a] z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
              <h2 className="text-lg font-bold text-white">
                Cart{" "}
                <span className="text-sm text-[#a1a1a1] font-normal">
                  ({totalItems} items)
                </span>
              </h2>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-red-400 hover:text-red-300 transition-colors"
                  >
                    Clear all
                  </button>
                )}
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-[#1e1e1e] text-[#a1a1a1] hover:text-white transition-colors"
                >
                  <HiX size={20} />
                </button>
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <span className="text-6xl mb-4">🛒</span>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-sm text-[#a1a1a1] mb-6">
                    Explore our products and add something you love!
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-6 py-2 rounded-full bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex gap-4 p-4 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a]"
                      >
                        {/* Product emoji */}
                        <div className="w-16 h-16 rounded-xl bg-[#222] flex items-center justify-center text-3xl shrink-0">
                          {item.product.image}
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-white truncate">
                            {item.product.name}
                          </h4>
                          {(item.selectedColor || item.selectedSize) && (
                            <p className="text-xs text-[#a1a1a1] mt-0.5">
                              {item.selectedColor}
                              {item.selectedColor && item.selectedSize
                                ? " · "
                                : ""}
                              {item.selectedSize}
                            </p>
                          )}
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1.5 bg-[#111] rounded-lg border border-[#2a2a2a]">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity - 1
                                  )
                                }
                                className="p-1 hover:bg-[#1e1e1e] rounded-l-lg text-[#a1a1a1] hover:text-white transition-colors"
                              >
                                <HiMinus size={14} />
                              </button>
                              <span className="text-sm text-white w-6 text-center font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity + 1
                                  )
                                }
                                className="p-1 hover:bg-[#1e1e1e] rounded-r-lg text-[#a1a1a1] hover:text-white transition-colors"
                              >
                                <HiPlus size={14} />
                              </button>
                            </div>
                            <span className="text-sm font-semibold text-white">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-1 self-start text-[#a1a1a1] hover:text-red-400 transition-colors"
                        >
                          <HiTrash size={16} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-4 border-t border-[#2a2a2a] space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#a1a1a1]">Subtotal</span>
                    <span className="text-white font-medium">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#a1a1a1]">Shipping</span>
                    <span className="text-green-400 font-medium">Free</span>
                  </div>
                  <div className="flex items-center justify-between text-base pt-2 border-t border-[#2a2a2a]">
                    <span className="text-white font-semibold">Total</span>
                    <span className="text-white font-bold text-lg">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/projects/ecommerce/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="block w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-center font-semibold hover:opacity-90 transition-opacity"
                >
                  Proceed to Checkout
                </Link>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="block w-full py-2.5 rounded-xl border border-[#2a2a2a] text-[#a1a1a1] text-sm hover:text-white hover:border-[#444] transition-all text-center"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
