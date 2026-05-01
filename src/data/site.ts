export const siteConfig = {
  name: "程序员鱼皮",
  title: "程序员鱼皮 | 全栈开发者 & 技术博主",
  description: "热爱编程，乐于分享。专注全栈开发、编程教育和技术内容创作。",
  slogan: "用技术改变世界，用代码创造价值",
  avatar: "/avatar.png",
  email: "fish@coder.com",
  github: "https://github.com/liyupi",
  bilibili: "https://space.bilibili.com/165659",
  juejin: "https://juejin.cn/user/3trWQ38MrHI4Lk",
  wechat: "coder_fish",
  bio: [
    "大家好，我是鱼皮，一个热爱编程的全栈开发者。",
    "曾就职于腾讯，担任后端开发工程师。后离职创业，创办编程导航知识星球，帮助数万程序员成长。",
    "目前专注于技术内容创作，在全网拥有超过 200 万粉丝，致力于让编程学习变得更简单有趣。",
  ],
  highlights: [
    { label: "全网粉丝", value: "200万+" },
    { label: "开源项目", value: "50+" },
    { label: "原创文章", value: "300+" },
    { label: "帮助学员", value: "10万+" },
  ],
  roles: ["全栈开发者", "技术博主", "开源作者", "编程教育者"],
};

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: "all" | "opensource" | "commercial" | "tutorial";
  link: string;
  github?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "鱼皮编程导航",
    description: "一站式编程学习平台，提供系统化的编程教程、项目实战和求职指导，帮助数万学员成功上岸。",
    tags: ["Java", "React", "微服务"],
    category: "commercial",
    link: "https://yupi.icu",
  },
  {
    id: "2",
    title: "API 开放平台",
    description: "基于 Spring Boot + Dubbo 的分布式 API 开放平台，支持接口管理、在线调用和 SDK 生成。",
    tags: ["Java", "Spring Boot", "Dubbo"],
    category: "opensource",
    link: "https://github.com/liyupi",
    github: "https://github.com/liyupi",
  },
  {
    id: "3",
    title: "用户中心系统",
    description: "企业级用户管理系统，包含注册登录、权限管理、数据统计等功能模块，适合学习和二次开发。",
    tags: ["React", "Ant Design", "TypeScript"],
    category: "tutorial",
    link: "https://github.com/liyupi",
    github: "https://github.com/liyupi",
  },
  {
    id: "4",
    title: "鱼聪明 AI 助手",
    description: "基于大语言模型的 AI 对话助手，支持多种 AI 模型切换、上下文记忆和自定义角色。",
    tags: ["Next.js", "AI", "ChatGPT"],
    category: "commercial",
    link: "https://yucoding.com",
  },
  {
    id: "5",
    title: "智能 BI 系统",
    description: "基于 AI 的智能数据分析和 BI 平台，支持自然语言查询、自动生成图表和数据报告。",
    tags: ["Java", "React", "AI", "ECharts"],
    category: "opensource",
    link: "https://github.com/liyupi",
    github: "https://github.com/liyupi",
  },
  {
    id: "6",
    title: "全栈项目实战教程",
    description: "从零到一的全栈项目开发教程，涵盖需求分析、架构设计、前后端开发、部署上线全流程。",
    tags: ["全栈", "教程", "实战"],
    category: "tutorial",
    link: "https://yupi.icu",
  },
  {
    id: "7",
    title: "OJ 判题系统",
    description: "在线代码评测系统，支持多语言代码执行、题目管理、竞赛模式和排行榜功能。",
    tags: ["Java", "Docker", "React"],
    category: "opensource",
    link: "https://github.com/liyupi",
    github: "https://github.com/liyupi",
  },
  {
    id: "8",
    title: "聚合搜索平台",
    description: "多数据源聚合搜索平台，整合文章、图片、视频等多种资源，提供统一的搜索体验。",
    tags: ["Java", "Elasticsearch", "React"],
    category: "tutorial",
    link: "https://github.com/liyupi",
    github: "https://github.com/liyupi",
  },
];

export interface Article {
  id: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  link: string;
  type: "article" | "video";
}

export const articles: Article[] = [
  {
    id: "1",
    title: "2024 年最值得学习的编程语言排行",
    summary: "结合市场需求、学习曲线和发展前景，全面分析当下最值得投入学习的编程语言，帮助你做出正确的技术选型。",
    date: "2024-12-15",
    tags: ["编程语言", "职业规划"],
    link: "#",
    type: "article",
  },
  {
    id: "2",
    title: "从零到一，我是如何成为全栈开发者的",
    summary: "分享我从初学者到全栈开发者的完整学习路径，包括踩过的坑、用过的资源和总结的方法论。",
    date: "2024-11-20",
    tags: ["经验分享", "全栈"],
    link: "#",
    type: "article",
  },
  {
    id: "3",
    title: "手把手教你搭建企业级微服务架构",
    summary: "基于 Spring Cloud 的微服务架构实战教程，从架构设计到具体实现，带你完成一个完整的微服务项目。",
    date: "2024-10-28",
    tags: ["微服务", "Spring Cloud", "教程"],
    link: "#",
    type: "video",
  },
  {
    id: "4",
    title: "AI 时代，程序员该如何转型？",
    summary: "面对 AI 浪潮，程序员需要掌握哪些新技能？本文从实际案例出发，分析 AI 对开发者的影响和应对策略。",
    date: "2024-10-05",
    tags: ["AI", "职业发展"],
    link: "#",
    type: "article",
  },
  {
    id: "5",
    title: "Next.js 14 全栈开发实战",
    summary: "使用 Next.js 14 的 App Router、Server Components 等新特性，从零构建一个现代化的全栈 Web 应用。",
    date: "2024-09-15",
    tags: ["Next.js", "React", "全栈"],
    link: "#",
    type: "video",
  },
  {
    id: "6",
    title: "程序员面试宝典：算法与系统设计",
    summary: "总结大厂面试中高频出现的算法题和系统设计题，附带详细解题思路和代码实现。",
    date: "2024-08-22",
    tags: ["面试", "算法", "系统设计"],
    link: "#",
    type: "article",
  },
  {
    id: "7",
    title: "开源项目如何从 0 做到 1000 Star",
    summary: "分享我运营开源项目的经验，包括项目定位、文档编写、社区运营和推广策略。",
    date: "2024-07-30",
    tags: ["开源", "经验分享"],
    link: "#",
    type: "article",
  },
  {
    id: "8",
    title: "Docker + K8s 部署实战教程",
    summary: "从 Docker 容器化到 Kubernetes 集群部署，完整演示应用的容器化部署全流程。",
    date: "2024-07-10",
    tags: ["Docker", "Kubernetes", "DevOps"],
    link: "#",
    type: "video",
  },
];

export interface TechItem {
  name: string;
  icon: string;
  category: string;
}

export const techStack: TechItem[] = [
  { name: "Java", icon: "java", category: "后端" },
  { name: "Go", icon: "go", category: "后端" },
  { name: "Python", icon: "python", category: "后端" },
  { name: "TypeScript", icon: "typescript", category: "前端" },
  { name: "React", icon: "react", category: "前端" },
  { name: "Next.js", icon: "nextjs", category: "前端" },
  { name: "Vue", icon: "vue", category: "前端" },
  { name: "Spring Boot", icon: "spring", category: "框架" },
  { name: "MySQL", icon: "mysql", category: "数据库" },
  { name: "Redis", icon: "redis", category: "数据库" },
  { name: "MongoDB", icon: "mongodb", category: "数据库" },
  { name: "Elasticsearch", icon: "elasticsearch", category: "数据库" },
  { name: "Docker", icon: "docker", category: "DevOps" },
  { name: "Kubernetes", icon: "kubernetes", category: "DevOps" },
  { name: "AWS", icon: "aws", category: "云服务" },
  { name: "Linux", icon: "linux", category: "DevOps" },
  { name: "Git", icon: "git", category: "工具" },
  { name: "Nginx", icon: "nginx", category: "工具" },
];
