"use client";
import React from "react";
import { motion } from "framer-motion";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { siteConfig } from "@/data/site";
import {
  IconUser,
  IconStar,
  IconTrendingUp,
  IconHeart,
  IconCode,
  IconRocket,
} from "@tabler/icons-react";

const SkeletonOne = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 overflow-hidden">
    <div className="p-4 w-full">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-lg">
          🐟
        </div>
        <div>
          <div className="text-sm font-bold text-white">程序员鱼皮</div>
          <div className="text-xs text-neutral-400">全栈开发者 / 技术博主</div>
        </div>
      </div>
      {siteConfig.bio.map((line, i) => (
        <p key={i} className="text-xs text-neutral-400 mb-1 leading-relaxed">{line}</p>
      ))}
    </div>
  </div>
);

const SkeletonTwo = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 overflow-hidden">
    <div className="grid grid-cols-2 gap-3 p-4 w-full">
      {siteConfig.highlights.map((item) => (
        <div key={item.label} className="text-center">
          <div className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
            {item.value}
          </div>
          <div className="text-xs text-neutral-400 mt-1">{item.label}</div>
        </div>
      ))}
    </div>
  </div>
);

const SkeletonThree = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 overflow-hidden">
    <div className="p-4 w-full">
      <div className="text-xs text-neutral-400 mb-3">工作经历</div>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
            <IconCode className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <div className="text-sm text-white">腾讯 · 后端开发</div>
            <div className="text-xs text-neutral-500">2020 - 2022</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
            <IconRocket className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <div className="text-sm text-white">编程导航 · 创始人</div>
            <div className="text-xs text-neutral-500">2022 - 至今</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const items = [
  {
    title: "个人简介",
    description: "热爱编程，乐于分享，致力于让编程学习变得更简单有趣。",
    header: <SkeletonOne />,
    icon: <IconUser className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-2",
  },
  {
    title: "数据成就",
    description: "全网超过 200 万粉丝，帮助 10 万+ 学员成长。",
    header: <SkeletonTwo />,
    icon: <IconStar className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-1",
  },
  {
    title: "职业经历",
    description: "从前端到后端，从大厂到创业，不断探索技术边界。",
    header: <SkeletonThree />,
    icon: <IconTrendingUp className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-1",
  },
  {
    title: "技术热情",
    description: "每天坚持学习新技术，保持对编程的热爱和好奇心。",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 items-center justify-center">
        <IconHeart className="w-12 h-12 text-red-500/30" />
      </div>
    ),
    icon: <IconHeart className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-1",
  },
  {
    title: "开源贡献",
    description: "50+ 开源项目，累计获得数万 Star，积极回馈社区。",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 items-center justify-center">
        <IconCode className="w-12 h-12 text-cyan-500/30" />
      </div>
    ),
    icon: <IconCode className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-1",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          关于我
        </h2>
        <p className="text-neutral-400 max-w-2xl mx-auto">
          一个热爱编程和分享的全栈开发者，希望通过技术让世界变得更美好
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <BentoGrid className="max-w-5xl mx-auto">
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.description}
              header={item.header}
              icon={item.icon}
              className={item.className}
            />
          ))}
        </BentoGrid>
      </motion.div>
    </section>
  );
};
