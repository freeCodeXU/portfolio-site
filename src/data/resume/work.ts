/**
 * 项目经历 — 以接单履历方式展示
 * Conforms to https://jsonresume.org/schema/
 */
export interface Position {
  name: string;
  position: string;
  url: string;
  startDate: string;
  endDate?: string;
  summary?: string;
  highlights?: string[];
}

const work: Position[] = [
  {
    name: '自由职业全栈开发',
    position: '全栈工程师',
    url: '',
    startDate: '2025-01-01',
    summary: `提供全栈定制开发服务，涵盖小程序商城、企业官网、后台管理系统等方向。
    独立完成从需求分析、技术选型、设计开发到上线部署的全流程。`,
    highlights: [
      '独立完成多个全栈项目交付，客户涵盖零售电商、企业内部管理、官网展示等场景',
      '技术栈覆盖 React/Next.js/TypeScript、Node.js/Spring Boot、PostgreSQL/MySQL/SQLite',
      '熟悉微信支付、支付宝支付集成，小程序审核与发布流程',
      '采用 Next.js 16 + Tailwind CSS v4 最新技术栈，确保项目技术领先性',
    ],
  },
  {
    name: 'miniMall 微型电商平台',
    position: '全栈开发者',
    url: '',
    startDate: '2025-03-01',
    summary: `从零搭建的微型电商平台，Next.js 16 + TypeScript + Prisma 5 + SQLite + Tailwind CSS 4 + NextAuth v5，
    涵盖商品管理、购物车、订单系统、用户认证等核心电商功能。`,
    highlights: [
      'Next.js 16 App Router 全栈架构，SSR 服务端渲染，SEO 友好',
      'Prisma 5 ORM + SQLite 数据库，类型安全的数据库操作',
      'NextAuth v5 认证系统，支持邮箱/密码和 OAuth 登录',
      'Tailwind CSS 4 响应式设计，移动端与桌面端完美适配',
      '模块化架构设计，便于扩展为多商户或多仓库系统',
    ],
  },
  {
    name: 'Java 项目结构分析工具',
    position: '全栈开发者',
    url: '',
    startDate: '2025-05-01',
    summary: `开发 Maven Java 项目结构分析工具，自动扫描代码结构并生成交互式 HTML 可视化报告。`,
    highlights: [
      '自动解析 Maven 项目依赖关系和模块结构',
      '生成交互式 HTML 报告，可视化展示项目架构',
      '支持 API 端点文档自动生成',
    ],
  },
];

export default work;
