"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiShoppingCart, HiSearch, HiMenuAlt3, HiX } from "react-icons/hi";
import { useCart } from "../CartContext";

export default function StoreNavbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/projects/ecommerce" },
    { name: "Electronics", href: "/projects/ecommerce?category=Electronics" },
    { name: "Clothing", href: "/projects/ecommerce?category=Clothing" },
    { name: "Accessories", href: "/projects/ecommerce?category=Accessories" },
    { name: "Home & Living", href: "/projects/ecommerce?category=Home+%26+Living" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#1e1e1e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/projects/ecommerce"
            className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent"
          >
            NovaStore
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="px-3 py-2 text-sm text-[#a1a1a1] hover:text-white transition-colors rounded-lg hover:bg-[#1e1e1e]"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <motion.div
              className="relative"
              animate={{ width: searchOpen ? 200 : 40 }}
            >
              {searchOpen ? (
                <div className="flex items-center bg-[#1e1e1e] rounded-full px-3 py-1.5">
                  <HiSearch className="text-[#a1a1a1] shrink-0" size={18} />
                  <input
                    autoFocus
                    placeholder="Search products..."
                    className="bg-transparent text-sm text-white pl-2 w-full outline-none"
                    onBlur={() => setSearchOpen(false)}
                  />
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 text-[#a1a1a1] hover:text-white transition-colors"
                >
                  <HiSearch size={20} />
                </button>
              )}
            </motion.div>

            {/* Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-[#a1a1a1] hover:text-white transition-colors"
            >
              <HiShoppingCart size={22} />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-indigo-500 text-white text-xs flex items-center justify-center font-bold"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>

            {/* Portfolio Link */}
            <Link
              href="/"
              className="hidden sm:block text-xs px-3 py-1.5 rounded-full border border-[#2a2a2a] text-[#a1a1a1] hover:text-white hover:border-indigo-500/50 transition-all"
            >
              Portfolio
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-[#a1a1a1]"
            >
              {mobileOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4 border-t border-[#1e1e1e] mt-2 pt-3"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 text-sm text-[#a1a1a1] hover:text-white hover:bg-[#1e1e1e] rounded-lg"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </div>
    </nav>
  );
}
