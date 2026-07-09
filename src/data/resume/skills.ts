export interface Skill {
  title: string;
  competency: number;
  category: string[];
}

export interface Category {
  name: string;
  color: string;
}

const skills: Skill[] = [
  // 前端
  {
    title: 'React',
    competency: 5,
    category: ['前端'],
  },
  {
    title: 'Next.js',
    competency: 5,
    category: ['前端'],
  },
  {
    title: 'TypeScript',
    competency: 5,
    category: ['前端'],
  },
  {
    title: 'Tailwind CSS',
    competency: 5,
    category: ['前端'],
  },
  {
    title: 'Vue 3',
    competency: 4,
    category: ['前端'],
  },
  {
    title: 'UniApp',
    competency: 4,
    category: ['前端'],
  },
  // 后端
  {
    title: 'Node.js',
    competency: 5,
    category: ['后端'],
  },
  {
    title: 'Spring Boot',
    competency: 4,
    category: ['后端'],
  },
  {
    title: 'Prisma',
    competency: 5,
    category: ['后端'],
  },
  {
    title: 'NestJS',
    competency: 3,
    category: ['后端'],
  },
  {
    title: 'Express',
    competency: 4,
    category: ['后端'],
  },
  // 数据库
  {
    title: 'PostgreSQL',
    competency: 4,
    category: ['数据库'],
  },
  {
    title: 'MySQL',
    competency: 4,
    category: ['数据库'],
  },
  {
    title: 'SQLite',
    competency: 4,
    category: ['数据库'],
  },
  {
    title: 'Redis',
    competency: 3,
    category: ['数据库'],
  },
  // 工具链
  {
    title: 'Git',
    competency: 5,
    category: ['工具链'],
  },
  {
    title: 'Docker',
    competency: 4,
    category: ['工具链'],
  },
  {
    title: 'GitHub Actions',
    competency: 4,
    category: ['工具链'],
  },
  {
    title: 'Nginx',
    competency: 3,
    category: ['工具链'],
  },
  // 小程序
  {
    title: '微信小程序',
    competency: 4,
    category: ['小程序'],
  },
  {
    title: '支付集成',
    competency: 4,
    category: ['小程序'],
  },
].map((skill) => ({ ...skill, category: skill.category.sort() }));

function buildCategories(skillsList: Skill[]): Category[] {
  const uniqueCategories = Array.from(
    new Set(skillsList.flatMap(({ category }) => category)),
  ).sort();

  return uniqueCategories.map((category) => ({
    name: category,
    color: 'var(--color-accent)',
  }));
}

const categories: Category[] = buildCategories(skills);

export { categories, skills };
