"use client";
import React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import {
  IconMail,
  IconBrandWechat,
  IconBrandGithub,
  IconBrandBilibili,
  IconArticle,
  IconSend,
} from "@tabler/icons-react";

const contactLinks = [
  {
    icon: <IconMail className="w-6 h-6" />,
    label: "邮箱",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: <IconBrandWechat className="w-6 h-6" />,
    label: "微信",
    value: siteConfig.wechat,
    href: "#",
    color: "from-green-500 to-green-600",
  },
  {
    icon: <IconBrandGithub className="w-6 h-6" />,
    label: "GitHub",
    value: "liyupi",
    href: siteConfig.github,
    color: "from-gray-500 to-gray-700",
  },
  {
    icon: <IconBrandBilibili className="w-6 h-6" />,
    label: "B站",
    value: "程序员鱼皮",
    href: siteConfig.bilibili,
    color: "from-pink-500 to-blue-500",
  },
  {
    icon: <IconArticle className="w-6 h-6" />,
    label: "掘金",
    value: "程序员鱼皮",
    href: siteConfig.juejin,
    color: "from-blue-500 to-blue-700",
  },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          联系我
        </h2>
        <p className="text-neutral-400 max-w-2xl mx-auto">
          欢迎通过以下方式联系我，一起交流技术、探讨合作
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            {contactLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 rounded-2xl bg-neutral-900/30 border border-white/5 hover:border-blue-500/20 hover:bg-neutral-800/30 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  {link.icon}
                </div>
                <div>
                  <div className="text-sm text-neutral-400">{link.label}</div>
                  <div className="text-white font-medium group-hover:text-blue-400 transition-colors">
                    {link.value}
                  </div>
                </div>
              </a>
            ))}
          </motion.div>

          {/* WeChat QR placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center justify-center"
          >
            <div className="relative p-1 rounded-2xl">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-green-600/20 rounded-2xl blur-xl" />
              <div className="relative bg-neutral-900 rounded-2xl border border-white/10 p-8 text-center">
                <div className="w-48 h-48 mx-auto mb-4 bg-neutral-800 rounded-xl flex items-center justify-center border border-white/5">
                  <div className="text-center">
                    <IconBrandWechat className="w-16 h-16 text-green-500/50 mx-auto mb-2" />
                    <span className="text-xs text-neutral-500">微信二维码</span>
                    <br />
                    <span className="text-xs text-neutral-600">（占位）</span>
                  </div>
                </div>
                <p className="text-sm text-neutral-400">
                  扫码添加微信好友
                </p>
                <p className="text-xs text-neutral-500 mt-1">
                  备注来源，方便通过
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
