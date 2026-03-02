"use client";

import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";

const socialLinks = [
  { icon: FaGithub, href: "https://github.com/uday", label: "GitHub" },
  { icon: FaLinkedinIn, href: "https://www.linkedin.com/in/valaboju-uday/", label: "LinkedIn" },
  { icon: FaTwitter, href: "https://twitter.com/uday", label: "Twitter" },
  { icon: FaEnvelope, href: "mailto:uday@example.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <div>
            <a href="#home" className="text-2xl font-bold gradient-text">
              {"<Uday />"}
            </a>
            <p className="mt-2 text-sm text-muted">
              Full Stack Developer & Adobe Specialist
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex justify-center space-x-6">
            {["About", "Skills", "Projects", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-muted hover:text-foreground transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex justify-end space-x-3">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 rounded-full bg-surface-light hover:bg-primary/20 text-muted hover:text-primary transition-colors"
                aria-label={social.label}
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Uday. Built with{" "}
            <span className="gradient-text font-medium">Next.js</span> &{" "}
            <span className="gradient-text font-medium">Tailwind CSS</span>.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
