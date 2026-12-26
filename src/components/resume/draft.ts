import { blankEducation, blankProject, blankWork, SECTION_ORDER } from './types';
import type { CustomSection, ResumeData, ResumeSectionKey, SectionSlot, WorkItem } from './types';
import { DEFAULT_RESUME } from './types';

export const DRAFT_KEY = 'resume-builder-draft-v1';
export const ACCENT_KEY = 'resume-builder-accent-v1';

export const ACCENTS = ['#1d39c4', '#1668a8', '#0f766e', '#6b4fa0', '#b03a2e', '#c23970', '#b45309', '#1f1f1f'];

export interface ResumeLayout {
  theme: 'classic' | 'sidebar';
  header: 'left' | 'center' | 'right';
  avatarShape: 'circle' | 'square';
  avatarSide: 'left' | 'right';
  headerLine: boolean;
  fitOnePage: boolean;
  titleStyle: 'underline' | 'bar';
  density: 'compact' | 'standard' | 'relaxed';
}

export const DEFAULT_LAYOUT: ResumeLayout = {
  theme: 'classic',
  header: 'left',
  avatarShape: 'circle',
  avatarSide: 'left',
  headerLine: false,
  fitOnePage: false,
  titleStyle: 'underline',
  density: 'standard',
};

const LAYOUT_KEY = 'resume-builder-layout-v1';

export function loadLayout(): ResumeLayout {
  try {
    const raw = localStorage.getItem(LAYOUT_KEY);
    if (!raw) return DEFAULT_LAYOUT;
    const parsed = JSON.parse(raw) as Partial<ResumeLayout>;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_LAYOUT;
    return {
      theme: parsed.theme === 'sidebar' ? 'sidebar' : 'classic',
      header: parsed.header === 'center' || parsed.header === 'right' ? parsed.header : 'left',
      avatarShape: parsed.avatarShape === 'square' ? 'square' : 'circle',
      avatarSide: parsed.avatarSide === 'right' ? 'right' : 'left',
      headerLine: parsed.headerLine === true,
      fitOnePage: parsed.fitOnePage === true,
      titleStyle: parsed.titleStyle === 'bar' ? 'bar' : 'underline',
      density: parsed.density === 'compact' || parsed.density === 'relaxed' ? parsed.density : 'standard',
    };
  } catch {
    return DEFAULT_LAYOUT;
  }
}

export function saveLayout(layout: ResumeLayout) {
  try {
    localStorage.setItem(LAYOUT_KEY, JSON.stringify(layout));
  } catch {
    // 忽略
  }
}

export function loadDraft(): ResumeData {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return DEFAULT_RESUME;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.basic) return DEFAULT_RESUME;

    const works: WorkItem[] = Array.isArray(parsed.works) ? parsed.works : DEFAULT_RESUME.works;

    const customList: CustomSection[] = Array.isArray(parsed.customs)
      ? parsed.customs.filter((c: CustomSection) => c && typeof c.id === 'string')
      : [];
    const customIds = new Set(customList.map((c) => c.id));
    const stored: string[] = Array.isArray(parsed.sectionOrder)
      ? parsed.sectionOrder.filter((k: string) => typeof k === 'string')
      : [];
    const valid = stored.filter(
      (k): k is SectionSlot =>
        (SECTION_ORDER as string[]).includes(k) || (k.startsWith('custom:') && customIds.has(k.slice(7)))
    );
    const allSlots: SectionSlot[] = [
      ...SECTION_ORDER,
      ...customList.map((c): SectionSlot => `custom:${c.id}`),
    ];

    return {
      basic: { ...DEFAULT_RESUME.basic, ...parsed.basic },
      educations: (Array.isArray(parsed.educations) ? parsed.educations : DEFAULT_RESUME.educations).map((it: object) => ({
        ...blankEducation(),
        ...it,
      })),
      works: works.map((it) => ({ ...blankWork(), ...it })),
      projects: (Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_RESUME.projects).map((it: object) => ({
        ...blankProject(),
        ...it,
      })),
      awards: typeof parsed.awards === 'string' ? parsed.awards : '',
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_RESUME.skills,
      certs: typeof parsed.certs === 'string' ? parsed.certs : '',
      hobbies: Array.isArray(parsed.hobbies) ? parsed.hobbies : [],
      evaluation: typeof parsed.evaluation === 'string' ? parsed.evaluation : DEFAULT_RESUME.evaluation,
      customs: customList.map((c) => ({ ...{ title: '', content: '' }, ...c })),
      sectionOrder: [...valid, ...allSlots.filter((k) => !valid.includes(k))],
      hiddenSections: Array.isArray(parsed.hiddenSections)
        ? parsed.hiddenSections.filter((k: ResumeSectionKey) => SECTION_ORDER.includes(k))
        : [],
    };
  } catch {
    return DEFAULT_RESUME;
  }
}

export function saveDraft(data: ResumeData) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
  } catch {
    // 存储失败（如隐私模式）不影响编辑功能
  }
}

export function loadAccent(): string {
  try {
    return localStorage.getItem(ACCENT_KEY) || ACCENTS[0];
  } catch {
    return ACCENTS[0];
  }
}

export function saveAccent(accent: string) {
  try {
    localStorage.setItem(ACCENT_KEY, accent);
  } catch {
    // 忽略
  }
}
