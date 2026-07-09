# 门面站（Portfolio Site）

基于 [mldangelo/personal-site](https://github.com/mldangelo/personal-site) 构建的个人作品展示网站，面向接单场景定制。

- **技术栈**：Next.js 16 + React 19 + TypeScript + Tailwind CSS v4
- **中英文切换**：导航栏一键切换，localStorage 持久化
- **暗色/亮色主题**：跟随系统偏好，支持手动切换
- **静态导出**：`npm run build` 输出 `out/`，可部署到任意平台

## 快速开始

```bash
npm install
npm run dev        # → http://localhost:3000
npm run build      # → out/
npm test           # 运行测试
```

## 项目结构

```
├── app/                          # 页面路由
│   ├── layout.tsx                # 根布局
│   ├── page.tsx                  # 首页
│   ├── about/page.tsx            # 关于页
│   ├── projects/page.tsx         # 项目作品页
│   ├── resume/page.tsx           # 简历页（仅项目经历）
│   ├── contact/page.tsx          # 联系方式页
│   └── stats/page.tsx            # 统计页（导航已隐藏）
│
├── src/
│   ├── components/
│   │   ├── Template/             # 布局组件
│   │   │   ├── Hero.tsx          # 首页英雄区 ⭐
│   │   │   ├── Navigation.tsx    # 顶部导航
│   │   │   ├── Footer.tsx        # 页脚
│   │   │   ├── LangToggle.tsx    # 语言切换按钮
│   │   │   └── PageHeadings.tsx  # 页面标题组件
│   │   └── Resume/Experience/    # 项目经历卡片
│   │
│   ├── data/                     # ⭐ 数据文件 — 改这里更新内容
│   │   ├── routes.ts             # 导航栏配置
│   │   ├── contact.ts            # 联系方式
│   │   ├── about.ts              # 关于页（Markdown）
│   │   ├── projects.ts           # 项目作品列表
│   │   └── resume/work.ts        # 项目经历
│   │
│   ├── lib/
│   │   ├── utils.ts              # ⭐ 全站常量（姓名、描述）
│   │   └── i18n.ts               # ⭐ 翻译字典（中/英文）
│   │
│   └── hooks/
│       └── useLang.tsx           # 语言切换 Context
│
└── public/images/
    ├── me.jpg                    # ⭐ 你的头像（256×256）
    └── projects/                 # 项目截图
```

## 自定义指南

按以下顺序替换你的个人信息：

### 1. 修改全站常量

**`src/lib/utils.ts`**

```ts
export const AUTHOR_NAME = '你的名字';
export const SITE_DESCRIPTION = '你的网站描述';
```

### 2. 替换头像

把头像放到 `public/images/me.jpg`，推荐 256×256 px。

### 3. 修改首页 Hero

**`src/components/Template/Hero.tsx`** — 姓名、title、标签、CTA 按钮

### 4. 修改联系方式

**`src/data/contact.ts`** — GitHub、微信、邮箱链接

### 5. 添加项目作品

**`src/data/projects.ts`**，格式：

```ts
{
  title: '项目名称',
  subtitle: '一句话描述',
  image: '/images/projects/xxx.jpg',
  date: '2025-06-01',
  desc: '项目详细介绍',
  tech: ['Next.js', 'TypeScript', 'Prisma'],
  featured: true,           // true = 精选项目
  suitableFor: '零售商家',
}
```

### 6. 修改关于页

**`src/data/about.ts`** — 直接编辑 Markdown 内容

### 7. 修改项目经历

**`src/data/resume/work.ts`**，格式：

```ts
{
  name: '项目名称',
  position: '你的角色',
  url: '',                   // 可留空
  startDate: '2025-01-01',
  summary: '项目简述',
  highlights: ['亮点1', '亮点2'],
}
```

### 8. 修改翻译文本

**`src/lib/i18n.ts`** — 所有 UI 文本分 `zh`（中文）/ `en`（英文）两组

### 9. 控制导航入口

**`src/data/routes.ts`** — 删除路由对象即隐藏导航入口，页面仍可通过 URL 访问

## 中英文切换

- 默认中文，点击导航栏"中/EN"切换
- 语言选择 localStorage 持久化，刷新不丢失
- 翻译文件：[src/lib/i18n.ts](src/lib/i18n.ts)

## 部署

```bash
npm run build    # 输出 out/
# 上传 out/ 到任意静态托管平台
```

支持 GitHub Pages、Vercel、Netlify、Cloudflare Pages 等。

## 常用命令

| 命令             | 说明       |
| ---------------- | ---------- |
| `npm run dev`    | 开发服务器 |
| `npm run build`  | 生产构建   |
| `npm test`       | 运行测试   |
| `npm run lint`   | 代码检查   |
| `npm run format` | 代码格式化 |

## License

[MIT](./LICENSE)
