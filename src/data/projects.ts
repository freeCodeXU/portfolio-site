export interface Project {
  title: string;
  subtitle?: string;
  link?: string;
  image: string;
  date: string;
  desc: string;
  tech?: string[];
  featured?: boolean;
  // BOSS 接单定制字段
  suitableFor?: string;
}

const data: Project[] = [
  {
    title: 'miniMall 微型电商平台',
    subtitle: '全栈电商解决方案',
    image: '/images/projects/nearestdollar.jpg',
    date: '2025-03-15',
    desc: 'Next.js 16 + TypeScript + Prisma 5 + SQLite + Tailwind CSS 4 + NextAuth v5 构建的微型电商平台。涵盖商品管理、购物车、订单系统、用户认证等核心功能，模块化架构设计，适合快速交付中小型电商项目。',
    tech: [
      'Next.js 16',
      'TypeScript',
      'Prisma 5',
      'SQLite',
      'Tailwind CSS 4',
      'NextAuth v5',
    ],
    featured: true,
    suitableFor: '零售商家 · 中小型电商 · 快速上线需求',
  },
  {
    title: 'Java 项目结构分析工具',
    subtitle: '代码可视化 & API 文档生成',
    image: '/images/projects/harvest.jpg',
    date: '2025-05-20',
    desc: '自动扫描 Maven Java 项目结构，解析模块依赖、类关系、API 端点，生成交互式 HTML 可视化报告。适合团队 onboarding 和代码审查场景。',
    tech: ['Java', 'Maven', 'AST 解析', 'HTML/CSS/JS', '交互式可视化'],
    featured: true,
    suitableFor: '开发团队 · 项目交接 · 代码审计',
  },
  {
    title: '企业官网模板',
    subtitle: '响应式多页面网站',
    image: '/images/projects/spacepotato.jpg',
    date: '2025-01-10',
    desc: 'Next.js 16 + Tailwind CSS v4 构建的响应式企业官网模板。支持暗色/亮色主题切换、SEO 优化、移动端完美适配，可快速定制颜色和内容。',
    tech: ['Next.js 16', 'React 19', 'Tailwind CSS 4', 'TypeScript'],
    suitableFor: '中小企业官网 · 个人品牌站 · 产品落地页',
  },
  {
    title: '后台管理系统 Starter',
    subtitle: 'RBAC 权限 + 数据看板',
    image: '/images/projects/catdetector.jpg',
    date: '2025-02-28',
    desc: '基于 Next.js + Prisma + NextAuth 的通用后台管理系统模板。内置 RBAC 权限管理、CRUD 自动生成、数据可视化看板，可快速在此基座上构建企业内部管理工具。',
    tech: ['Next.js', 'Prisma', 'NextAuth', 'PostgreSQL', 'Tailwind CSS'],
    suitableFor: '企业管理系统 · SaaS 后台 · 数据看板',
  },
];

export default data;
