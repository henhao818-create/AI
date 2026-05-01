"use client";
import React from "react";
import { motion } from "framer-motion";
import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { siteConfig } from "@/data/site";
import {
  IconBrandGithub,
  IconBrandBilibili,
  IconBrandWechat,
  IconArticle,
} from "@tabler/icons-react";

const socialLinks = [
  { name: "GitHub", icon: <IconBrandGithub className="h-5 w-5" />, href: siteConfig.github },
  { name: "B站", icon: <IconBrandBilibili className="h-5 w-5" />, href: siteConfig.bilibili },
  { name: "掘金", icon: <IconArticle className="h-5 w-5" />, href: siteConfig.juejin },
  { name: "微信", icon: <IconBrandWechat className="h-5 w-5" />, href: "#" },
];

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Spotlights */}
      <Spotlight className="top-[-20%] left-[10%]" fill="blue" />
      <Spotlight className="top-[10%] right-[10%]" fill="purple" />
      <Spotlight className="bottom-[10%] left-[50%]" fill="cyan" />

      {/* Background grid */}
      <div className="absolute inset-0 dark:bg-black-100 bg-white">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto">
        {/* Avatar */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-full blur opacity-75 animate-pulse" />
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-5xl md:text-6xl font-bold border-4 border-black">
              🐟
            </div>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4"
        >
          {siteConfig.name}
        </motion.h1>

        {/* Slogan */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mb-6"
        >
          <TextGenerateEffect
            words={siteConfig.slogan}
            className="text-xl md:text-2xl lg:text-3xl bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400"
          />
        </motion.div>

        {/* Bio */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-neutral-400 text-base md:text-lg max-w-2xl mb-8 leading-relaxed"
        >
          {siteConfig.description}
        </motion.p>

        {/* Role tags */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {siteConfig.roles.map((role) => (
            <span
              key={role}
              className="px-4 py-1.5 text-sm rounded-full border border-white/10 bg-white/5 text-neutral-300 hover:border-blue-500/50 hover:text-blue-400 transition-all duration-300"
            >
              {role}
            </span>
          ))}
        </motion.div>

        {/* Social buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:border-blue-500/50 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              {social.icon}
              <span className="text-sm">{social.name}</span>
            </a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-white/50" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
