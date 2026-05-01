"use client";
import React from "react";
import { motion } from "framer-motion";
import { articles, type Article } from "@/data/site";
import {
  IconArticle,
  IconPlayerPlay,
  IconCalendar,
  IconTag,
  IconArrowRight,
} from "@tabler/icons-react";

const ArticleCard = ({ article, index }: { article: Article; index: number }) => {
  return (
    <motion.a
      href={article.link}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ x: 5 }}
      className="group flex flex-col sm:flex-row items-start gap-4 p-5 rounded-2xl bg-neutral-900/30 border border-white/5 hover:border-blue-500/20 hover:bg-neutral-800/30 transition-all duration-300 cursor-pointer"
    >
      {/* Icon */}
      <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
        article.type === "video"
          ? "bg-red-500/10 text-red-400"
          : "bg-blue-500/10 text-blue-400"
      }`}>
        {article.type === "video" ? (
          <IconPlayerPlay className="w-5 h-5" />
        ) : (
          <IconArticle className="w-5 h-5" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-2">
          <span
            className={`px-2 py-0.5 text-xs rounded-full ${
              article.type === "video"
                ? "bg-red-500/10 text-red-400 border border-red-500/20"
                : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
            }`}
          >
            {article.type === "video" ? "视频" : "文章"}
          </span>
          <div className="flex items-center gap-1 text-xs text-neutral-500">
            <IconCalendar className="w-3 h-3" />
            <span>{article.date}</span>
          </div>
        </div>

        <h3 className="text-base font-semibold text-white group-hover:text-blue-400 transition-colors duration-300 mb-1.5 truncate">
          {article.title}
        </h3>

        <p className="text-sm text-neutral-500 line-clamp-2 mb-3">
          {article.summary}
        </p>

        <div className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1 px-2 py-0.5 text-xs text-neutral-400 bg-white/5 rounded-full"
            >
              <IconTag className="w-3 h-3" />
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Arrow */}
      <div className="flex-shrink-0 self-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <IconArrowRight className="w-5 h-5 text-blue-400" />
      </div>
    </motion.a>
  );
};

export const Articles = () => {
  return (
    <section id="articles" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          文章 & 视频
        </h2>
        <p className="text-neutral-400 max-w-2xl mx-auto">
          技术分享、经验总结和学习笔记，希望能帮助到更多开发者
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto space-y-4">
        {articles.map((article, index) => (
          <ArticleCard key={article.id} article={article} index={index} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center mt-10"
      >
        <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:border-blue-500/50 hover:text-white hover:bg-white/10 transition-all duration-300">
          查看更多文章
          <IconArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </section>
  );
};
