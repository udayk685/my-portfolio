"use client";

import { SectionHeading, AnimatedCard } from "./ui/SectionHeading";
import {
  FaReact,
  FaVuejs,
  FaNodeJs,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaDocker,
  FaDatabase,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiExpress,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiGraphql,
  SiAdobe,
} from "react-icons/si";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Skill {
  name: string;
  icon: React.ElementType;
  level: number;
  color: string;
}

interface SkillCategory {
  title: string;
  subtitle: string;
  gradient: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    subtitle: "UI & Client-Side",
    gradient: "from-primary to-primary-light",
    skills: [
      { name: "React", icon: FaReact, level: 95, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, level: 90, color: "#ffffff" },
      { name: "Vue.js", icon: FaVuejs, level: 85, color: "#4FC08D" },
      { name: "TypeScript", icon: SiTypescript, level: 90, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, level: 95, color: "#F7DF1E" },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: 90, color: "#06B6D4" },
      { name: "HTML5", icon: FaHtml5, level: 95, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, level: 90, color: "#1572B6" },
    ],
  },
  {
    title: "Backend",
    subtitle: "Server & APIs",
    gradient: "from-secondary to-cyan-300",
    skills: [
      { name: "Node.js", icon: FaNodeJs, level: 90, color: "#339933" },
      { name: "Express.js", icon: SiExpress, level: 88, color: "#ffffff" },
      { name: "Java", icon: FaJava, level: 85, color: "#ED8B00" },
      { name: "GraphQL", icon: SiGraphql, level: 80, color: "#E10098" },
      { name: "MongoDB", icon: SiMongodb, level: 85, color: "#47A248" },
      { name: "PostgreSQL", icon: SiPostgresql, level: 80, color: "#4169E1" },
      { name: "Git", icon: FaGitAlt, level: 90, color: "#F05032" },
      { name: "Docker", icon: FaDocker, level: 75, color: "#2496ED" },
    ],
  },
  {
    title: "Adobe Stack",
    subtitle: "Experience Cloud",
    gradient: "from-accent to-orange-400",
    skills: [
      { name: "Adobe AEM", icon: SiAdobe, level: 90, color: "#FF0000" },
      {
        name: "Adobe AEP",
        icon: SiAdobe,
        level: 85,
        color: "#FF0000",
      },
      {
        name: "Adobe AJO",
        icon: SiAdobe,
        level: 85,
        color: "#FF0000",
      },
      {
        name: "Adobe Launch",
        icon: SiAdobe,
        level: 88,
        color: "#FF0000",
      },
      {
        name: "Adobe Target",
        icon: SiAdobe,
        level: 85,
        color: "#FF0000",
      },
      {
        name: "Adobe Analytics",
        icon: SiAdobe,
        level: 90,
        color: "#FF0000",
      },
      { name: "REST APIs", icon: FaDatabase, level: 90, color: "#6366F1" },
      { name: "OSGi / Sling", icon: FaJava, level: 82, color: "#ED8B00" },
    ],
  },
];

function SkillBar({ skill, delay }: { skill: Skill; delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="group">
      <div className="flex items-center gap-3 mb-2">
        <skill.icon size={18} style={{ color: skill.color }} />
        <span className="text-sm text-foreground font-medium">{skill.name}</span>
        <span className="ml-auto text-xs text-muted">{skill.level}%</span>
      </div>
      <div className="h-1.5 bg-surface-light rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative">
      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-secondary/5 rounded-full blur-[120px]" />

      <div className="section-container relative z-10">
        <SectionHeading
          title="Skills & Technologies"
          subtitle="What I Work With"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIdx) => (
            <AnimatedCard key={category.title} delay={catIdx * 0.1}>
              <div className="h-full p-6 rounded-2xl bg-surface border border-border hover:border-primary/20 transition-all skill-card">
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`h-10 w-1 rounded-full bg-gradient-to-b ${category.gradient}`}
                  />
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      {category.title}
                    </h3>
                    <p className="text-xs text-muted">{category.subtitle}</p>
                  </div>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIdx) => (
                    <SkillBar
                      key={skill.name}
                      skill={skill}
                      delay={catIdx * 0.1 + skillIdx * 0.05}
                    />
                  ))}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
