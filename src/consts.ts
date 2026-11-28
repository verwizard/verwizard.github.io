export const SITE = {
  title: 'overwizard_ma',
  subtitle: '个人博客',
  description:
    'Embodied AI · Spacecraft 6-DoF Pose Estimation · Sensorless Control of PMSM',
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

export const HOME_INTRO =
  '一边让机器按预期动，一边从图像里把状态量出来；前者是控制，后者是感知。项目页随进展更新，文章写得慢一些。';

export const HOME_TOPICS = [
  '具身智能 · 电机控制',
  '航天 · 位姿估计',
] as const;

export const PROJECTS_INTRO =
  '项目分为具身智能和航天两个方向，涵盖电机控制、航天器位姿估计与三维可视化。';

export const PROJECTS_NOTE =
  '这些项目都在本地推进，暂时没有对应的公开仓库。想了解某一份的具体做法，邮件聊。';

export const PROJECT_GROUPS = [
  {
    key: 'embodied',
    title: '具身智能',
    description: '让本体按预期运动，重点是永磁同步电机的无位置传感器控制。',
  },
  {
    key: 'space',
    title: '航天',
    description: '从图像中估计航天器的相对位姿，用三维演示呈现模型的计算过程。',
  },
] as const;

export type ProjectStatus = 'active' | 'done' | 'tool';

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  active: '进行中',
  done: '已完成',
  tool: '工具',
};
