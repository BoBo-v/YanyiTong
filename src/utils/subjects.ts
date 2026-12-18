import type { CardTypeMeta, SubjectMeta } from './types_ui';
import type { KnowledgeCard, SubjectId } from '../types/knowledge';

export const SUBJECT_META: Record<SubjectId, SubjectMeta> = {
  nursing_308: {
    id: 'nursing_308',
    label: '308 护理综合',
    shortLabel: '308 护理',
    badgeClass:
      'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
    accentColor: 'emerald',
  },
  politics_101: {
    id: 'politics_101',
    label: '101 思想政治',
    shortLabel: '101 政治',
    badgeClass:
      'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70',
    accentColor: 'rose',
  },
  english_201: {
    id: 'english_201',
    label: '201 英语（一）',
    shortLabel: '201 英语',
    badgeClass:
      'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/70',
    accentColor: 'indigo',
  },
};

export const CARD_TYPE_META: Record<KnowledgeCard['cardType'], CardTypeMeta> = {
  concept: {
    label: '精讲卡',
    badgeClass:
      'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
  },
  compare: {
    label: '易混 PK',
    badgeClass:
      'bg-violet-100 text-violet-800 dark:bg-violet-950/60 dark:text-violet-300',
  },
  nursing_case: {
    label: '病例侦探',
    badgeClass:
      'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  },
  politics_signal: {
    label: '信号/时间轴',
    badgeClass:
      'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
  },
  english_template: {
    label: '作文工坊',
    badgeClass:
      'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300',
  },
};
