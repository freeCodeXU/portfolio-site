import { createPageMetadata } from '@/lib/metadata';

import NotFoundContent from './NotFoundContent';

export const metadata = createPageMetadata({
  title: '页面未找到',
  description: '您访问的页面不存在或已被移动。',
});

export default function NotFound() {
  return <NotFoundContent />;
}
