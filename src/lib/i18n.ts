/**
 * 中英文翻译字典
 * Chinese/English translation dictionary for the portfolio site.
 */

export type Lang = 'zh' | 'en';

export interface Translations {
  nav: {
    home: string;
    about: string;
    projects: string;
    resume: string;
    stats: string;
    contact: string;
  };
  theme: {
    switchToLight: string;
    switchToDark: string;
  };
  resume: {
    experience: string;
    education: string;
    skills: string;
    courses: string;
    references: string;
    all: string;
    present: string;
    referencesNote: string;
    getInTouch: string;
    proficiency: string;
    outOf: string;
    sections: string;
  };
  stats: {
    statistic: string;
    value: string;
    title: string;
    subtitle: string;
    aboutMe: string;
    thisSite: string;
    labels: {
      stars: string;
      watchers: string;
      forks: string;
      spoons: string;
      lintWarnings: string;
      openIssues: string;
      lastUpdated: string;
      linesOfCode: string;
    };
  };
  footer: {
    explore: string;
    connect: string;
    source: string;
  };
  a11y: {
    openMenu: string;
    closeMenu: string;
    navMenu: string;
    opensInNewTab: string;
  };
  contact: {
    title: string;
    subtitle: string;
    hint: string;
    orFindMeOn: string;
  };
  about: {
    title: string;
  };
  projects: {
    title: string;
    subtitle: string;
    hackathons: string;
    sideProjects: string;
  };
  notFound: {
    title: string;
    description: string;
    message: string;
    goHome: string;
    contactMe: string;
  };
}

const zh: Translations = {
  nav: {
    home: '首页',
    about: '关于',
    projects: '项目作品',
    resume: '简历',
    stats: '统计',
    contact: '联系方式',
  },
  theme: {
    switchToLight: '切换到亮色模式',
    switchToDark: '切换到暗色模式',
  },
  resume: {
    experience: '项目经历',
    education: '教育背景',
    skills: '技能',
    courses: '课程',
    references: '参考资料',
    all: '全部',
    present: '至今',
    referencesNote: '如需参考资料请联系',
    getInTouch: '联系我 →',
    proficiency: '熟练度',
    outOf: ' / ',
    sections: '简历分区',
  },
  stats: {
    statistic: '统计项',
    value: '数值',
    title: '统计',
    subtitle: '一些有趣的数据',
    aboutMe: '关于我',
    thisSite: '关于本站',
    labels: {
      stars: 'GitHub 收藏数',
      watchers: '关注人数',
      forks: 'Fork 数',
      spoons: '勺子数',
      lintWarnings: 'Linter 警告数',
      openIssues: '待处理 Issues',
      lastUpdated: '最后更新',
      linesOfCode: 'TypeScript 代码行数',
    },
  },
  footer: {
    explore: '导航',
    connect: '联系',
    source: '源码',
  },
  a11y: {
    openMenu: '打开导航菜单',
    closeMenu: '关闭导航菜单',
    navMenu: '导航菜单',
    opensInNewTab: '（在新标签页打开）',
  },
  contact: {
    title: '联系我',
    subtitle: '联系方式',
    hint: '通常在 24 小时内回复',
    orFindMeOn: '也可以通过以下方式找到我',
  },
  about: {
    title: '关于',
  },
  projects: {
    title: '项目作品',
    subtitle: '往期项目与作品展示',
    hackathons: '主要项目',
    sideProjects: '其他项目',
  },
  notFound: {
    title: '页面未找到',
    description: '您访问的页面不存在或已被移动。',
    message: '您访问的页面不存在或已被移动。',
    goHome: '返回首页',
    contactMe: '联系我',
  },
};

const en: Translations = {
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    resume: 'Resume',
    stats: 'Stats',
    contact: 'Contact',
  },
  theme: {
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
  },
  resume: {
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
    courses: 'Courses',
    references: 'References',
    all: 'All',
    present: 'Present',
    referencesNote: 'References available upon request.',
    getInTouch: 'Get in touch →',
    proficiency: 'proficiency',
    outOf: ' out of ',
    sections: 'Resume sections',
  },
  stats: {
    statistic: 'Statistic',
    value: 'Value',
    title: 'Stats',
    subtitle: 'Some fun numbers',
    aboutMe: 'About me',
    thisSite: 'This site',
    labels: {
      stars: 'Stars this repository has on GitHub',
      watchers: 'Number of people watching this repository',
      forks: 'Number of forks',
      spoons: 'Number of spoons',
      lintWarnings: 'Number of linter warnings',
      openIssues: 'Open GitHub issues',
      lastUpdated: 'Last updated at',
      linesOfCode: 'Lines of TypeScript powering this website',
    },
  },
  footer: {
    explore: 'Explore',
    connect: 'Connect',
    source: 'Source',
  },
  a11y: {
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    navMenu: 'Navigation menu',
    opensInNewTab: '(opens in new tab)',
  },
  contact: {
    title: 'Get in Touch',
    subtitle: 'Contact',
    hint: 'Usually respond within 24 hours',
    orFindMeOn: 'or find me on',
  },
  about: {
    title: 'About',
  },
  projects: {
    title: 'Projects',
    subtitle: 'Projects and portfolio showcase',
    hackathons: 'Featured Projects',
    sideProjects: 'Side Projects',
  },
  notFound: {
    title: 'Page Not Found',
    description: 'The page you are looking for could not be found.',
    message: "The page you're looking for doesn't exist or has been moved.",
    goHome: 'Go Home',
    contactMe: 'Contact Me',
  },
};

export const translations: Record<Lang, Translations> = { zh, en };

/** Default language */
export const DEFAULT_LANG: Lang = 'zh';

/** localStorage key for language preference */
export const LANG_STORAGE_KEY = 'lang';
