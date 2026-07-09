import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faGithub } from '@fortawesome/free-brands-svg-icons/faGithub';
import { faWeixin } from '@fortawesome/free-brands-svg-icons/faWeixin';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons/faEnvelope';

export interface ContactItem {
  link: string;
  label: string;
  icon: IconDefinition;
}

const data: ContactItem[] = [
  {
    link: 'https://github.com/your-github-username',
    label: 'GitHub',
    icon: faGithub,
  },
  {
    link: 'weixin://contacts/profile/your-wechat-id',
    label: '微信',
    icon: faWeixin,
  },
  {
    link: 'mailto:your-email@example.com',
    label: '邮箱',
    icon: faEnvelope,
  },
];

export default data;
