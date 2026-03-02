"use client";

import { CartProvider } from "./CartContext";
import StoreNavbar from "./components/StoreNavbar";
import CartSidebar from "./components/CartSidebar";

export default function EcommerceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#0a0a0a]">
        <StoreNavbar />
        <CartSidebar />
        <main className="pt-16">{children}</main>
        {/* Store Footer */}
        <footer className="border-t border-[#2a2a2a] bg-[#0e0e0e] mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-lg font-bold bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
                  NovaStore
                </h3>
                <p className="mt-2 text-sm text-[#a1a1a1]">
                  Premium products, curated for modern living.
                </p>
              </div>
              {[
                {
                  title: "Shop",
                  links: ["All Products", "Electronics", "Clothing", "Home"],
                },
                {
                  title: "Support",
                  links: ["Help Center", "Shipping", "Returns", "Contact"],
                },
                {
                  title: "Company",
                  links: ["About", "Careers", "Press", "Blog"],
                },
              ].map((col) => (
                <div key={col.title}>
                  <h4 className="text-sm font-semibold text-[#ededed] mb-3">
                    {col.title}
                  </h4>
                  <ul className="space-y-2">
                    {col.links.map((link) => (
                      <li key={link}>
                        <span className="text-sm text-[#a1a1a1] hover:text-white cursor-pointer transition-colors">
                          {link}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-[#2a2a2a] flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-[#a1a1a1]">
                © 2026 NovaStore. This is a demo e-commerce project by{" "}
                <a href="/" className="text-indigo-400 hover:text-indigo-300">
                  Uday
                </a>
                .
              </p>
              <a
                href="/"
                className="text-xs px-4 py-1.5 rounded-full border border-[#2a2a2a] text-[#a1a1a1] hover:text-white hover:border-indigo-500/50 transition-all"
              >
                ← Back to Portfolio
              </a>
            </div>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}
