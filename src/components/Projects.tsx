"use client";

import { SectionHeading, AnimatedCard } from "./ui/SectionHeading";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";
import { useState } from "react";

interface Project {
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  image: string;
  gradient: string;
  liveUrl: string;
  githubUrl: string;
  category: string;
}

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with real-time inventory management",
    longDescription:
      "A complete e-commerce platform built with Next.js and Node.js featuring real-time inventory tracking, Stripe payment integration, admin dashboard, and responsive design. Implements SSR for SEO optimization and ISR for dynamic product pages.",
    tags: ["Next.js", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
    image: "",
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    liveUrl: "/projects/ecommerce",
    githubUrl: "https://github.com/udayk685/my-portfolio",
    category: "fullstack",
  },
  {
    title: "Adobe AEM Headless CMS",
    description: "Enterprise content management with headless delivery",
    longDescription:
      "An enterprise-grade headless CMS solution using Adobe AEM as the content backend with a React frontend. Features content fragments, GraphQL APIs, experience fragments, and multi-channel delivery capabilities.",
    tags: ["AEM", "React", "GraphQL", "Java", "OSGi"],
    image: "",
    gradient: "from-red-500 via-orange-500 to-yellow-500",
    liveUrl: "#",
    githubUrl: "#",
    category: "adobe",
  },
  {
    title: "Real-Time Analytics Dashboard",
    description: "Interactive analytics platform with Adobe Analytics integration",
    longDescription:
      "A powerful analytics dashboard integrating Adobe Analytics and AEP data. Features real-time data visualization, custom segments, predictive insights, and automated reporting with beautiful chart components.",
    tags: ["React", "Adobe Analytics", "AEP", "D3.js", "Node.js"],
    image: "",
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    liveUrl: "#",
    githubUrl: "#",
    category: "adobe",
  },
  {
    title: "Task Management App",
    description: "Collaborative project management with real-time updates",
    longDescription:
      "A feature-rich task management application with drag-and-drop boards, real-time collaboration via WebSockets, user roles & permissions, Gantt charts, and sprint planning capabilities.",
    tags: ["Vue.js", "Express.js", "PostgreSQL", "Socket.io", "Docker"],
    image: "",
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    liveUrl: "#",
    githubUrl: "#",
    category: "fullstack",
  },
  {
    title: "Personalization Engine",
    description: "Adobe Target & AJO powered personalization platform",
    longDescription:
      "An advanced personalization engine using Adobe Target for A/B testing and AJO for journey orchestration. Delivers tailored content experiences based on user behavior, segments, and real-time signals.",
    tags: ["Adobe Target", "AJO", "Adobe Launch", "JavaScript", "React"],
    image: "",
    gradient: "from-amber-500 via-orange-500 to-red-500",
    liveUrl: "#",
    githubUrl: "#",
    category: "adobe",
  },
  {
    title: "Portfolio & Blog Platform",
    description: "Modern JAMstack portfolio with MDX blog support",
    longDescription:
      "A blazing-fast portfolio and blog platform built with Next.js App Router, MDX for blog content, Framer Motion animations, dark theme, and optimized for Core Web Vitals. Features dynamic OG images and RSS feed.",
    tags: ["Next.js", "TypeScript", "MDX", "Tailwind CSS", "Vercel"],
    image: "",
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    liveUrl: "#",
    githubUrl: "#",
    category: "fullstack",
  },
];

const categories = [
  { key: "all", label: "All Projects" },
  { key: "fullstack", label: "Full Stack" },
  { key: "adobe", label: "Adobe Stack" },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[150px]" />

      <div className="section-container relative z-10">
        <SectionHeading title="Featured Projects" subtitle="My Work" />

        {/* Category Filter */}
        <div className="flex justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.key
                  ? "bg-gradient-to-r from-primary to-secondary text-white"
                  : "bg-surface border border-border text-muted hover:text-foreground hover:border-primary/30"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((project, i) => (
            <AnimatedCard key={project.title} delay={i * 0.1}>
              <div className="group h-full rounded-2xl bg-surface border border-border hover:border-primary/30 overflow-hidden project-card">
                {/* Project Image / Gradient */}
                <div
                  className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <span className="relative text-white text-4xl font-bold opacity-30 group-hover:opacity-50 transition-opacity">
                    {project.title
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>

                  {/* Hover overlay with links */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                    >
                      <FaExternalLinkAlt size={16} />
                    </motion.a>
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                    >
                      <FaGithub size={16} />
                    </motion.a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs rounded-full bg-surface-light text-muted border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
