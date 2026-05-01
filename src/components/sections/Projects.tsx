"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card3D } from "@/components/ui/3d-card";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { projects, type Project } from "@/data/site";
import {
  IconBrandGithub,
  IconExternalLink,
} from "@tabler/icons-react";

const categories = [
  { key: "all", label: "全部" },
  { key: "opensource", label: "开源" },
  { key: "commercial", label: "商业" },
  { key: "tutorial", label: "教程" },
] as const;

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Card3D containerClassName="w-full" className="w-full h-full">
      <BackgroundGradient
        containerClassName="w-full h-full"
        className="rounded-[22px] p-6 bg-black h-full flex flex-col"
      >
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
              {project.title}
            </h3>
            <div className="flex gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-all"
                >
                  <IconBrandGithub className="w-4 h-4" />
                </a>
              )}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-all"
              >
                <IconExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-neutral-400 leading-relaxed mb-4">
            {project.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </BackgroundGradient>
    </Card3D>
  );
};

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<Project["category"]>("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          项目作品集
        </h2>
        <p className="text-neutral-400 max-w-2xl mx-auto">
          精选的个人项目和开源作品，涵盖全栈开发、AI 应用和教育领域
        </p>
      </motion.div>

      {/* Category filter */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="flex flex-wrap justify-center gap-3 mb-10"
      >
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeCategory === cat.key
                ? "bg-blue-500 text-white shadow-lg shadow-blue-500/25"
                : "bg-white/5 text-neutral-400 hover:bg-white/10 hover:text-white border border-white/10"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </motion.div>

      {/* Project grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
      >
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
