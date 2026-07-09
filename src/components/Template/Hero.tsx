import Link from 'next/link';

import ThemePortrait from './ThemePortrait';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-avatar">
          <ThemePortrait width={160} height={160} priority />
        </div>

        <h1 className="hero-title">
          <span className="hero-name">Your Name</span>
        </h1>

        <p className="hero-tagline">
          全栈工程师 | React / Next.js / Node.js / Spring Boot
          <br />
          帮您从 0 到 1 搭建小程序商城、企业官网、后台管理系统，3-7 天快速交付
        </p>

        <div className="hero-chips">
          <span className="hero-chip">Next.js 全栈</span>
          <span className="hero-chip">小程序开发</span>
          <span className="hero-chip">后台管理系统</span>
          <span className="hero-chip">企业官网</span>
        </div>

        <div className="hero-cta">
          <Link href="/projects" className="button">
            查看项目
          </Link>
          <Link href="/contact" className="button button-secondary">
            联系我
          </Link>
        </div>
      </div>

      <div className="hero-bg" aria-hidden="true">
        <div className="hero-gradient" />
      </div>
    </section>
  );
}
