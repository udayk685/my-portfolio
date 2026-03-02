"use client";

import { SectionHeading, AnimatedCard } from "./ui/SectionHeading";
import { motion } from "framer-motion";
import { useState, FormEvent } from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { HiPaperAirplane } from "react-icons/hi";

const contactInfo = [
  {
    icon: FaEnvelope,
    label: "Email",
    value: "uday@example.com",
    href: "mailto:uday@example.com",
  },
  {
    icon: FaMapMarkerAlt,
    label: "Location",
    value: "India",
    href: "#",
  },
];

const socialLinks = [
  { icon: FaGithub, href: "https://github.com/uday", label: "GitHub" },
  { icon: FaLinkedinIn, href: "https://www.linkedin.com/in/valaboju-uday/", label: "LinkedIn" },
  { icon: FaTwitter, href: "https://twitter.com/uday", label: "Twitter" },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Simulate form submission - replace with actual API call
    setTimeout(() => {
      setStatus("sent");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="relative">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[150px]" />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-primary/5 rounded-full blur-[120px]" />

      <div className="section-container relative z-10">
        <SectionHeading
          title="Get In Touch"
          subtitle="Let's Work Together"
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left - Contact Info */}
          <AnimatedCard className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Let&apos;s build something amazing together
                </h3>
                <p className="text-muted leading-relaxed">
                  I&apos;m always open to new opportunities, collaborations, and
                  interesting projects. Whether you need a full-stack web
                  application or an Adobe Experience Cloud implementation, feel
                  free to reach out!
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <a
                    key={info.label}
                    href={info.href}
                    className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-border hover:border-primary/30 transition-all group"
                  >
                    <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <info.icon size={20} />
                    </div>
                    <div>
                      <div className="text-xs text-muted">{info.label}</div>
                      <div className="text-sm font-medium text-foreground">
                        {info.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social */}
              <div>
                <p className="text-sm text-muted mb-3">Find me on</p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 rounded-full bg-surface-light border border-border hover:border-primary/50 text-muted hover:text-primary transition-all"
                      aria-label={social.label}
                    >
                      <social.icon size={18} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedCard>

          {/* Right - Contact Form */}
          <AnimatedCard delay={0.2} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl bg-surface border border-border"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-muted mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 rounded-xl bg-surface-light border border-border text-foreground placeholder-muted/50 focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 rounded-xl bg-surface-light border border-border text-foreground placeholder-muted/50 focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm text-muted mb-2">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 rounded-xl bg-surface-light border border-border text-foreground placeholder-muted/50 focus:outline-none focus:border-primary/50 transition-colors"
                  placeholder="Project discussion"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm text-muted mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-surface-light border border-border text-foreground placeholder-muted/50 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
                  status === "sent"
                    ? "bg-green-500 text-white"
                    : "bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90"
                }`}
              >
                {status === "idle" && (
                  <>
                    Send Message <HiPaperAirplane className="rotate-90" />
                  </>
                )}
                {status === "sending" && (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Sending...
                  </span>
                )}
                {status === "sent" && "✓ Message Sent!"}
                {status === "error" && "Something went wrong. Try again."}
              </motion.button>
            </form>
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
}
