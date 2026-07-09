export interface Route {
  label: string;
  path: string;
  index?: boolean;
  /** Translation key for nav labels */
  tKey?: keyof import('@/lib/i18n').Translations['nav'];
}

const routes: Route[] = [
  {
    index: true,
    label: 'Your Name',
    path: '/',
    tKey: 'home',
  },
  {
    label: 'About',
    path: '/about',
    tKey: 'about',
  },
  {
    label: 'Projects',
    path: '/projects',
    tKey: 'projects',
  },
  {
    label: 'Resume',
    path: '/resume',
    tKey: 'resume',
  },
  {
    label: 'Contact',
    path: '/contact',
    tKey: 'contact',
  },
];

export default routes;
