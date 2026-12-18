import type { KnowledgeCard, SubjectId } from '../types/knowledge';

export interface SubjectMeta {
  id: SubjectId;
  label: string;
  shortLabel: string;
  badgeClass: string;
  accentColor: 'emerald' | 'rose' | 'indigo';
}

export interface CardTypeMeta {
  label: string;
  badgeClass: string;
}

export type ActiveTab = 'home' | 'library' | 'practice' | 'profile';

export type SpecialTopicId = 'warnings' | 'metrics' | 'positions' | 'emergency';

export type PracticeWorkshopId =
  | 'menu'
  | 'pk_hall'
  | 'case_hall'
  | 'formula_lab'
  | 'politics_workshop'
  | 'english_studio';

export type CardLookup = Record<string, KnowledgeCard>;
