"use client";

import { SectionHeading, AnimatedCard } from "./ui/SectionHeading";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string[];
  tags: string[];
  color: string;
}

const experiences: ExperienceItem[] = [
  {
    title: "Senior Full Stack Developer",
    company: "Freelance / Contract",
    period: "Present",
    description: [
      "Delivering end-to-end web solutions for clients across industries",
      "Building scalable applications with React, Next.js, and Node.js",
      "Implementing Adobe Experience Cloud solutions for enterprise clients",
      "Contributing to open source projects and developer community",
    ],
    tags: ["React", "Next.js", "Node.js", "AEM", "Adobe Analytics"],
    color: "#6366f1",
  },
  {
    title: "Adobe Experience Cloud Developer",
    company: "Enterprise Projects",
    period: "2023 - Present",
    description: [
      "Developed custom AEM components and templates for large-scale websites",
      "Integrated Adobe Analytics, Target, and Launch for personalization",
      "Built customer journey orchestrations using Adobe Journey Optimizer",
      "Managed real-time customer profiles with Adobe Experience Platform",
    ],
    tags: ["AEM", "AEP", "AJO", "Target", "Launch", "Analytics"],
    color: "#f59e0b",
  },
  {
    title: "Full Stack Developer",
    company: "Web Development Projects",
    period: "2022 - 2023",
    description: [
      "Built responsive web applications using React and Vue.js",
      "Developed RESTful APIs and microservices with Node.js and Express",
      "Implemented database solutions with MongoDB and PostgreSQL",
      "Deployed applications using Docker and CI/CD pipelines",
    ],
    tags: ["Vue.js", "Express.js", "Java", "PostgreSQL", "Docker"],
    color: "#06b6d4",
  },
];

const services = [
  {
    title: "Web Application Development",
    description:
      "Custom web apps built with modern frameworks. From SPAs to full-stack applications with seamless user experiences.",
    icon: "🚀",
  },
  {
    title: "Adobe Solutions Implementation",
    description:
      "End-to-end Adobe Experience Cloud setup including AEM, AEP, AJO, Target, Analytics, and Launch integration.",
    icon: "🎯",
  },
  {
    title: "API Development & Integration",
    description:
      "RESTful and GraphQL API design, third-party integrations, and microservice architecture for scalable backends.",
    icon: "⚡",
  },
  {
    title: "Performance Optimization",
    description:
      "Core Web Vitals optimization, code splitting, lazy loading, and caching strategies for blazing-fast experiences.",
    icon: "📊",
  },
];

function TimelineItem({
  experience,
  index,
}: {
  experience: ExperienceItem;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative flex gap-6"
    >
      {/* Timeline line */}
      <div className="flex flex-col items-center">
        <div
          className="w-4 h-4 rounded-full border-2 shrink-0 mt-1"
          style={{ borderColor: experience.color, backgroundColor: `${experience.color}33` }}
        />
        {index < experiences.length - 1 && (
          <div className="w-0.5 h-full bg-border mt-2" />
        )}
      </div>

      {/* Content */}
      <div className="pb-12">
        <span
          className="text-xs font-mono px-3 py-1 rounded-full"
          style={{
            backgroundColor: `${experience.color}15`,
            color: experience.color,
          }}
        >
          {experience.period}
        </span>
        <h3 className="mt-3 text-lg font-bold text-foreground">
          {experience.title}
        </h3>
        <p className="text-sm text-primary font-medium">{experience.company}</p>
        <ul className="mt-3 space-y-2">
          {experience.description.map((desc, i) => (
            <li key={i} className="text-sm text-muted flex gap-2">
              <span className="text-primary mt-1 shrink-0">▹</span>
              {desc}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          {experience.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs rounded-full bg-surface-light text-muted border border-border"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative">
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[150px] -translate-x-1/2" />

      <div className="section-container relative z-10">
        <SectionHeading title="Experience & Services" subtitle="What I Offer" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Timeline */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-8 flex items-center gap-2">
              <span className="h-6 w-1 rounded-full bg-gradient-to-b from-primary to-secondary" />
              Journey
            </h3>
            <div className="space-y-0">
              {experiences.map((exp, i) => (
                <TimelineItem key={exp.title} experience={exp} index={i} />
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-8 flex items-center gap-2">
              <span className="h-6 w-1 rounded-full bg-gradient-to-b from-accent to-orange-400" />
              Services
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map((service, i) => (
                <AnimatedCard key={service.title} delay={i * 0.1}>
                  <div className="h-full p-5 rounded-xl bg-surface border border-border hover:border-primary/30 transition-all skill-card">
                    <span className="text-3xl">{service.icon}</span>
                    <h4 className="mt-3 font-semibold text-foreground text-sm">
                      {service.title}
                    </h4>
                    <p className="mt-2 text-xs text-muted leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
