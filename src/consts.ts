export const SITE = {
  title: 'overwizard_ma',
  subtitle: '个人博客',
  description:
    'Interests: Embodied AI · Space · Motor Control · Embedded Systems',
  author: 'overwizard_ma',
  url: 'https://verwizard.github.io',
  email: 'overwizard_ma@outlook.com',
  github: 'verwizard',
  csdn: 'overwizard',
  license: 'CC BY-NC-SA 4.0',
  repo: 'https://github.com/verwizard/verwizard.github.io',
  googleVerification: '1-1ZlHoRvM0T2FqPbW2S-qLgYXN6rsn52kErlMPd_gw',
} as const;

export const NAV = [
  { label: 'Blog', href: '/blog/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'About', href: '/about/' },
] as const;

export const HOME_INTRO = '这里记录我的项目进展和技术笔记。';

export const PROJECTS_INTRO =
  '项目页收录已经开展的工作和可展示的成果。';

export const PROJECTS_NOTE =
  '这些项目都在本地推进，暂时没有对应的公开仓库。想了解某一份的具体做法，邮件聊。';

export const PROJECT_GROUPS = [
  {
    key: 'embodied',
    title: '具身智能',
    description: undefined,
  },
  {
    key: 'space',
    title: '航天',
    description: '从图像中估计航天器的相对位姿，用三维演示呈现模型的计算过程。',
  },
  {
    key: 'motor-control',
    title: '电机控制',
    description: '研究永磁同步电机的无位置传感器控制。',
  },
  {
    key: 'embedded',
    title: '嵌入式',
    description: undefined,
  },
] as const;

export const HOME_TOPICS = PROJECT_GROUPS.map(({ title }) => title);

export type ProjectStatus = 'active' | 'done' | 'tool';

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  active: '进行中',
  done: '已完成',
  tool: '工具',
};
