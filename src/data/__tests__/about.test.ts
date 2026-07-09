import { describe, expect, it } from 'vitest';

import { aboutMarkdown } from '../about';

describe('about data', () => {
  it('exports aboutMarkdown as a string', () => {
    expect(typeof aboutMarkdown).toBe('string');
    expect(aboutMarkdown.length).toBeGreaterThan(0);
  });

  it('contains the intro section', () => {
    expect(aboutMarkdown).toContain('# 关于我');
    expect(aboutMarkdown).toContain('全栈工程师');
  });

  it('contains the services section', () => {
    expect(aboutMarkdown).toContain('前端开发');
    expect(aboutMarkdown).toContain('后端开发');
    expect(aboutMarkdown).toContain('全栈方案');
  });

  it('contains the workflow section', () => {
    expect(aboutMarkdown).toContain('# 接单流程');
    expect(aboutMarkdown).toContain('需求沟通');
    expect(aboutMarkdown).toContain('方案报价');
  });

  it('contains the tech stack section', () => {
    expect(aboutMarkdown).toContain('# 技术栈');
    expect(aboutMarkdown).toContain('React');
    expect(aboutMarkdown).toContain('TypeScript');
  });

  it('contains the about site section', () => {
    expect(aboutMarkdown).toContain('# 关于本站');
  });

  it('contains valid markdown links', () => {
    const linkRegex = /\[.+?\]\(.+?\)/g;
    const links = aboutMarkdown.match(linkRegex);

    expect(links).not.toBeNull();
    expect(links!.length).toBeGreaterThan(0);
  });

  it('contains properly formatted headers', () => {
    const headerRegex = /^#+ .+$/gm;
    const headers = aboutMarkdown.match(headerRegex);

    expect(headers).not.toBeNull();
    expect(headers!.length).toBeGreaterThan(3);
  });
});
