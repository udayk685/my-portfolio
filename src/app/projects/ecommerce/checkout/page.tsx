"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  HiChevronLeft,
  HiLockClosed,
  HiCheck,
  HiCreditCard,
} from "react-icons/hi";
import { useCart } from "../CartContext";

type Step = "shipping" | "payment" | "confirmation";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart, totalItems } = useCart();
  const [step, setStep] = useState<Step>("shipping");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [shipping, setShipping] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
  });

  const [payment, setPayment] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    cardName: "",
  });

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 15 }}
          className="w-24 h-24 mx-auto rounded-full bg-green-500/20 flex items-center justify-center mb-6"
        >
          <HiCheck className="text-green-400" size={48} />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold text-white mb-3"
        >
          Order Confirmed! 🎉
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-[#a1a1a1] mb-2"
        >
          Thank you for your purchase. Your order #
          {Math.random().toString(36).substr(2, 9).toUpperCase()} has been
          placed.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-sm text-[#666] mb-8"
        >
          (This is a demo — no actual order was placed)
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Link
            href="/projects/ecommerce"
            className="px-6 py-3 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="px-6 py-3 rounded-xl border border-[#2a2a2a] text-[#a1a1a1] hover:text-white hover:border-[#444] transition-all"
          >
            Back to Portfolio
          </Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <span className="text-6xl block mb-4">🛒</span>
        <h2 className="text-xl font-bold text-white mb-3">Cart is empty</h2>
        <p className="text-[#a1a1a1] mb-6">
          Add some products before checking out.
        </p>
        <Link
          href="/projects/ecommerce"
          className="px-6 py-2.5 rounded-full bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const steps: { key: Step; label: string }[] = [
    { key: "shipping", label: "Shipping" },
    { key: "payment", label: "Payment" },
    { key: "confirmation", label: "Review" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back */}
      <Link
        href="/projects/ecommerce"
        className="inline-flex items-center gap-1 text-sm text-[#a1a1a1] hover:text-white transition-colors mb-8"
      >
        <HiChevronLeft size={16} />
        Back to Store
      </Link>

      <h1 className="text-2xl font-bold text-white mb-8">Checkout</h1>

      {/* Progress Steps */}
      <div className="flex items-center gap-2 mb-10">
        {steps.map((s, i) => (
          <div key={s.key} className="flex items-center gap-2 flex-1">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                step === s.key
                  ? "bg-indigo-500 text-white"
                  : steps.indexOf(steps.find((x) => x.key === step)!) > i
                  ? "bg-green-500/20 text-green-400"
                  : "bg-[#1a1a1a] text-[#a1a1a1] border border-[#2a2a2a]"
              }`}
              onClick={() => {
                const currentIdx = steps.findIndex((x) => x.key === step);
                if (i <= currentIdx) setStep(s.key);
              }}
            >
              {steps.indexOf(steps.find((x) => x.key === step)!) > i ? (
                <HiCheck size={16} />
              ) : (
                <span>{i + 1}</span>
              )}
              <span className="hidden sm:inline">{s.label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-1 h-px bg-[#2a2a2a]" />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left - Form */}
        <div className="lg:col-span-2">
          {step === "shipping" && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-6 rounded-2xl bg-[#141414] border border-[#1e1e1e]"
            >
              <h2 className="text-lg font-semibold text-white mb-6">
                Shipping Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "First Name", key: "firstName", type: "text" },
                  { label: "Last Name", key: "lastName", type: "text" },
                  { label: "Email", key: "email", type: "email", full: true },
                  { label: "Address", key: "address", type: "text", full: true },
                  { label: "City", key: "city", type: "text" },
                  { label: "State", key: "state", type: "text" },
                  { label: "ZIP Code", key: "zip", type: "text" },
                  { label: "Country", key: "country", type: "text" },
                ].map((field) => (
                  <div
                    key={field.key}
                    className={field.full ? "sm:col-span-2" : ""}
                  >
                    <label className="block text-sm text-[#a1a1a1] mb-1.5">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      value={shipping[field.key as keyof typeof shipping]}
                      onChange={(e) =>
                        setShipping({
                          ...shipping,
                          [field.key]: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm placeholder-[#444] focus:outline-none focus:border-indigo-500/50 transition-colors"
                      placeholder={field.label}
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() => setStep("payment")}
                className="mt-6 w-full py-3 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-colors"
              >
                Continue to Payment
              </button>
            </motion.div>
          )}

          {step === "payment" && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-6 rounded-2xl bg-[#141414] border border-[#1e1e1e]"
            >
              <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <HiCreditCard /> Payment Details
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-[#a1a1a1] mb-1.5">
                    Name on Card
                  </label>
                  <input
                    type="text"
                    value={payment.cardName}
                    onChange={(e) =>
                      setPayment({ ...payment, cardName: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm placeholder-[#444] focus:outline-none focus:border-indigo-500/50 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#a1a1a1] mb-1.5">
                    Card Number
                  </label>
                  <input
                    type="text"
                    value={payment.cardNumber}
                    onChange={(e) =>
                      setPayment({ ...payment, cardNumber: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm placeholder-[#444] focus:outline-none focus:border-indigo-500/50 transition-colors"
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-[#a1a1a1] mb-1.5">
                      Expiry
                    </label>
                    <input
                      type="text"
                      value={payment.expiry}
                      onChange={(e) =>
                        setPayment({ ...payment, expiry: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm placeholder-[#444] focus:outline-none focus:border-indigo-500/50 transition-colors"
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#a1a1a1] mb-1.5">
                      CVV
                    </label>
                    <input
                      type="text"
                      value={payment.cvv}
                      onChange={(e) =>
                        setPayment({ ...payment, cvv: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm placeholder-[#444] focus:outline-none focus:border-indigo-500/50 transition-colors"
                      placeholder="123"
                      maxLength={4}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 p-3 rounded-xl bg-green-500/5 border border-green-500/20">
                <HiLockClosed className="text-green-400" size={16} />
                <span className="text-xs text-green-400">
                  Your payment info is secure (demo only — no real charges)
                </span>
              </div>
              <button
                onClick={() => setStep("confirmation")}
                className="mt-6 w-full py-3 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-colors"
              >
                Review Order
              </button>
            </motion.div>
          )}

          {step === "confirmation" && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {/* Shipping Summary */}
              <div className="p-6 rounded-2xl bg-[#141414] border border-[#1e1e1e]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-white">
                    Shipping Details
                  </h3>
                  <button
                    onClick={() => setStep("shipping")}
                    className="text-xs text-indigo-400 hover:text-indigo-300"
                  >
                    Edit
                  </button>
                </div>
                <p className="text-sm text-[#a1a1a1]">
                  {shipping.firstName} {shipping.lastName}
                </p>
                <p className="text-sm text-[#a1a1a1]">{shipping.address}</p>
                <p className="text-sm text-[#a1a1a1]">
                  {shipping.city}, {shipping.state} {shipping.zip}
                </p>
                <p className="text-sm text-[#a1a1a1]">{shipping.email}</p>
              </div>

              {/* Payment Summary */}
              <div className="p-6 rounded-2xl bg-[#141414] border border-[#1e1e1e]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-white">
                    Payment Method
                  </h3>
                  <button
                    onClick={() => setStep("payment")}
                    className="text-xs text-indigo-400 hover:text-indigo-300"
                  >
                    Edit
                  </button>
                </div>
                <p className="text-sm text-[#a1a1a1] flex items-center gap-2">
                  <HiCreditCard />
                  •••• •••• ••••{" "}
                  {payment.cardNumber.slice(-4) || "4242"}
                </p>
              </div>

              {/* Items */}
              <div className="p-6 rounded-2xl bg-[#141414] border border-[#1e1e1e]">
                <h3 className="text-sm font-semibold text-white mb-4">
                  Order Items ({totalItems})
                </h3>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-3"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-xl">
                        {item.product.image}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white truncate">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-[#a1a1a1]">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm text-white font-medium">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <HiLockClosed size={18} />
                Place Order — ${totalPrice.toFixed(2)}
              </button>
            </motion.div>
          )}
        </div>

        {/* Right - Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 p-6 rounded-2xl bg-[#141414] border border-[#1e1e1e]">
            <h3 className="text-lg font-semibold text-white mb-4">
              Order Summary
            </h3>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center gap-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] flex items-center justify-center text-2xl shrink-0">
                    {item.product.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#a1a1a1]">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm text-white font-medium shrink-0">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#2a2a2a] pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#a1a1a1]">Subtotal</span>
                <span className="text-white">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#a1a1a1]">Shipping</span>
                <span className="text-green-400">Free</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#a1a1a1]">Tax</span>
                <span className="text-white">
                  ${(totalPrice * 0.08).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-base pt-2 border-t border-[#2a2a2a]">
                <span className="text-white font-semibold">Total</span>
                <span className="text-white font-bold">
                  ${(totalPrice * 1.08).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Promo code */}
            <div className="mt-4 flex gap-2">
              <input
                placeholder="Promo code"
                className="flex-1 px-3 py-2 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm placeholder-[#444] focus:outline-none focus:border-indigo-500/50"
              />
              <button className="px-4 py-2 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] text-sm text-[#a1a1a1] hover:text-white hover:border-[#444] transition-all">
                Apply
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
