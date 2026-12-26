export interface BasicInfo {
  name: string;
  jobIntent: string;
  phone: string;
  email: string;
  city: string;
  workYears: string;
  github: string;
  avatarUrl: string;
  avatarSeed: string;
}

export interface EducationItem {
  id: string;
  school: string;
  major: string;
  degree: string;
  tags: string[];
  period: string;
  desc: string;
}

export interface WorkItem {
  id: string;
  company: string;
  position: string;
  location: string;
  period: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  period: string;
  link: string;
  detail: string;
}

export interface CustomSection {
  id: string;
  title: string;
  content: string;
}

export type ResumeSectionKey =
  | 'education'
  | 'work'
  | 'project'
  | 'awards'
  | 'skills'
  | 'certs'
  | 'hobbies'
  | 'evaluation';

export type SectionSlot = ResumeSectionKey | `custom:${string}`;

export const SECTION_ORDER: ResumeSectionKey[] = [
  'education',
  'work',
  'project',
  'awards',
  'skills',
  'certs',
  'hobbies',
  'evaluation',
];

export interface ResumeData {
  basic: BasicInfo;
  educations: EducationItem[];
  works: WorkItem[];
  projects: ProjectItem[];
  awards: string;
  skills: string[];
  certs: string;
  hobbies: string[];
  evaluation: string;
  customs: CustomSection[];
  sectionOrder: SectionSlot[];
  hiddenSections: ResumeSectionKey[];
}

export const uid = () => Math.random().toString(36).slice(2, 10);

export const SCHOOL_TAG_OPTIONS = ['985', '211', '双一流', 'C9 联盟', 'QS 前 100'];

export const blankEducation = (): EducationItem => ({
  id: uid(),
  school: '',
  major: '',
  degree: '',
  tags: [],
  period: '',
  desc: '',
});

export const blankWork = (): WorkItem => ({
  id: uid(),
  company: '',
  position: '',
  location: '',
  period: '',
  detail: '',
});

export const blankProject = (): ProjectItem => ({
  id: uid(),
  name: '',
  role: '',
  period: '',
  link: '',
  detail: '',
});

export const EMPTY_RESUME: ResumeData = {
  basic: { name: '', jobIntent: '', phone: '', email: '', city: '', workYears: '', github: '', avatarUrl: '', avatarSeed: 'resume' },
  educations: [blankEducation()],
  works: [blankWork()],
  projects: [blankProject()],
  awards: '',
  skills: [''],
  certs: '',
  hobbies: [],
  evaluation: '',
  customs: [],
  sectionOrder: SECTION_ORDER,
  hiddenSections: ['skills', 'evaluation', 'awards', 'certs', 'hobbies'],
};

export const DEFAULT_RESUME: ResumeData = {
  basic: {
    name: '李清言',
    jobIntent: '高级前端工程师',
    phone: '138-0000-0000',
    email: 'qingyan.li@example.com',
    city: '上海 · 徐汇',
    workYears: '5 年经验',
    github: 'github.com/qingyan',
    avatarUrl: '',
    avatarSeed: uid(),
  },
  educations: [
    {
      id: uid(),
      school: '同济大学',
      major: '软件工程',
      degree: '本科',
      tags: ['985', '211', '双一流'],
      period: '2016.09 - 2020.06',
      desc: '**GPA 3.8 / 4.0**，连续三年获校级一等奖学金\n- 核心课程：数据结构、编译原理、人机交互',
    },
  ],
  works: [
    {
      id: uid(),
      company: '云启科技',
      position: '高级前端工程师',
      location: '上海',
      period: '2022.07 - 至今',
      detail:
        '- 负责数据智能平台的整体前端架构，支撑日均千万级访问\n- 主导看板引擎重构，首屏耗时从 **3.2s** 降至 **0.9s**\n- 搭建组件库与 CI 流程，团队需求交付效率提升 `40%`',
    },
    {
      id: uid(),
      company: '星航网络',
      position: '前端工程师',
      location: '上海',
      period: '2020.07 - 2022.06',
      detail:
        '- 参与电商中台 0-1 建设，完成交易、营销等核心模块开发\n- 推动 TypeScript 与单元测试落地，线上缺陷率下降 **60%**',
    },
  ],
  projects: [
    {
      id: uid(),
      name: '实时数据看板引擎',
      role: '技术负责人',
      period: '2023.03 - 2024.01',
      link: 'github.com/qingyan/board-engine',
      detail:
        '- 基于 React + ECharts 的可视化搭建引擎，支持拖拽编排与主题定制\n- 设计图层渲染调度方案，沉淀接入文档与最佳实践，被 3 条业务线复用\n\n| 指标 | 优化前 | 优化后 |\n| --- | --- | --- |\n| 首屏耗时 | 3.2s | 0.9s |\n| 看板帧率 | 24fps | 60fps |',
    },
  ],
  awards: '**国家奖学金**（2021）\n- 全国大学生数学建模竞赛 省一等奖\n- 校级一等奖学金（连续三年）',
  skills: [
    'React / Redux / React Router',
    'TypeScript',
    'Node.js / NestJS',
    'Vite / Webpack 工程化',
    'ECharts 数据可视化',
    '性能优化与监控',
  ],
  certs: '',
  hobbies: [],
  evaluation:
    '**5 年前端研发经验**，长期负责核心业务从 0 到 1 的架构与落地：\n\n- 对渲染性能、工程化与团队协作有系统实践\n- 习惯以数据验证优化效果，乐于沉淀可复用的技术资产',
  customs: [
    {
      id: 'campus',
      title: '校园经历',
      content: '- 校学生会技术部部长，组织 3 届校园编程马拉松\n- 「互联网+」创新创业大赛 校级银奖',
    },
  ],
  sectionOrder: [...SECTION_ORDER.filter((k) => k !== 'evaluation'), 'custom:campus', 'evaluation'],
  hiddenSections: ['certs', 'hobbies'],
};
