"use client";
import React from "react";
import { motion } from "framer-motion";
import { techStack } from "@/data/site";

const TechIcon = ({ name, icon }: { name: string; icon: string }) => {
  const colors: Record<string, string> = {
    java: "from-orange-500 to-red-500",
    go: "from-cyan-400 to-blue-500",
    python: "from-yellow-400 to-blue-500",
    typescript: "from-blue-500 to-blue-700",
    react: "from-cyan-400 to-blue-500",
    nextjs: "from-gray-700 to-gray-900",
    vue: "from-green-400 to-green-600",
    spring: "from-green-500 to-green-700",
    mysql: "from-blue-500 to-blue-700",
    redis: "from-red-500 to-red-700",
    mongodb: "from-green-500 to-green-700",
    elasticsearch: "from-yellow-500 to-yellow-700",
    docker: "from-blue-400 to-blue-600",
    kubernetes: "from-blue-500 to-purple-600",
    aws: "from-orange-400 to-orange-600",
    linux: "from-yellow-500 to-gray-700",
    git: "from-orange-500 to-red-600",
    nginx: "from-green-500 to-green-700",
  };

  const emoji: Record<string, string> = {
    java: "☕",
    go: "🔵",
    python: "🐍",
    typescript: "📘",
    react: "⚛️",
    nextjs: "▲",
    vue: "💚",
    spring: "🌱",
    mysql: "🐬",
    redis: "🔴",
    mongodb: "🍃",
    elasticsearch: "🔍",
    docker: "🐳",
    kubernetes: "☸️",
    aws: "☁️",
    linux: "🐧",
    git: "📦",
    nginx: "🌐",
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative"
    >
      <div className="relative flex flex-col items-center gap-3 p-6 rounded-2xl bg-neutral-900/50 border border-white/5 hover:border-blue-500/30 transition-all duration-300 hover:bg-neutral-800/50">
        <div
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colors[icon] || "from-blue-500 to-purple-500"} flex items-center justify-center text-2xl shadow-lg group-hover:shadow-blue-500/20 transition-shadow duration-300`}
        >
          {emoji[icon] || "⚡"}
        </div>
        <span className="text-sm text-neutral-300 group-hover:text-white transition-colors duration-300 font-medium">
          {name}
        </span>
      </div>
    </motion.div>
  );
};

export const TechStack = () => {
  const categories = [...new Set(techStack.map((t) => t.category))];

  return (
    <section id="tech" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          技术栈
        </h2>
        <p className="text-neutral-400 max-w-2xl mx-auto">
          多年积累的技术能力，覆盖前后端、数据库、DevOps 等多个领域
        </p>
      </motion.div>

      <div className="max-w-5xl mx-auto space-y-10">
        {categories.map((category, catIdx) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: catIdx * 0.1 }}
          >
            <h3 className="text-lg font-semibold text-neutral-300 mb-4 pl-2 border-l-2 border-blue-500">
              {category}
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {techStack
                .filter((t) => t.category === category)
                .map((tech) => (
                  <TechIcon key={tech.name} name={tech.name} icon={tech.icon} />
                ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
