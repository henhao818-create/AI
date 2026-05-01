"use client";
import React from "react";
import { FloatingNavbar } from "@/components/ui/floating-navbar";
import {
  IconHome,
  IconUser,
  IconCode,
  IconBriefcase,
  IconArticle,
  IconMail,
} from "@tabler/icons-react";

const navItems = [
  { name: "首页", link: "#home", icon: <IconHome className="h-4 w-4" /> },
  { name: "关于", link: "#about", icon: <IconUser className="h-4 w-4" /> },
  { name: "技术栈", link: "#tech", icon: <IconCode className="h-4 w-4" /> },
  { name: "作品集", link: "#projects", icon: <IconBriefcase className="h-4 w-4" /> },
  { name: "文章", link: "#articles", icon: <IconArticle className="h-4 w-4" /> },
  { name: "联系", link: "#contact", icon: <IconMail className="h-4 w-4" /> },
];

export const Navbar = () => {
  return <FloatingNavbar navItems={navItems} />;
};
