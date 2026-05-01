"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconArrowUp, IconHeart } from "@tabler/icons-react";

export const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-sm text-neutral-400">
              &copy; {new Date().getFullYear()} 程序员鱼皮. All rights reserved.
            </p>
            <p className="text-xs text-neutral-600 mt-1">
              Made with{" "}
              <IconHeart className="w-3 h-3 inline text-red-500" />{" "}
              using Next.js & Tailwind CSS
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
              隐私政策
            </a>
            <a href="#" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
              使用条款
            </a>
            <a href="#" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
              站点地图
            </a>
          </div>

          {/* ICP */}
          <div className="text-center md:text-right">
            <a
              href="https://beian.miit.gov.cn/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors"
            >
              京ICP备XXXXXXXX号-1
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-blue-500/80 hover:bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/25 backdrop-blur-sm border border-blue-400/20 transition-colors duration-300"
          >
            <IconArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};
