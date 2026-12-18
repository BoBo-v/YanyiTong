import { ArrowLeft, Trash2 } from 'lucide-react';
import type {
  KnowledgeCard,
  MasteryLevel,
  SubjectId,
  UserCardProgress,
} from '../../types/knowledge';
import { CARD_TYPE_META, SUBJECT_META } from '../../utils/subjects';
import { StudyActionBar } from '../StudyActionBar';
import { ComparePkView } from './ComparePkView';
import { ConceptCardView } from './ConceptCardView';
import { EnglishEssayStudioView } from './EnglishEssayStudioView';
import { NursingCaseDetectiveView } from './NursingCaseDetectiveView';
import { PoliticsSignalView } from './PoliticsSignalView';

interface CardDetailViewProps {
  card: KnowledgeCard;
  hideMode: boolean;
  initialCompareMode?: 'table' | 'pk';
  cardById: Record<string, KnowledgeCard>;
  progress?: UserCardProgress;
  isCustomCard?: boolean;
  queueInfo?: { current: number; total: number };
  onBack: () => void;
  onNavigateCard: (cardId: string) => void;
  onReview: (cardId: string, subject: SubjectId, mastery: MasteryLevel) => Promise<UserCardProgress>;
  onWrongAttempt: (cardId: string, subject: SubjectId) => Promise<unknown>;
  onToggleBookmark: (cardId: string, subject: SubjectId) => Promise<boolean>;
  onSaveNote: (cardId: string, subject: SubjectId, note: string) => Promise<void>;
  onDeleteCustomCard?: (cardId: string) => Promise<void>;
  onAfterReview?: () => void;
}

export function CardDetailView({
  card,
  hideMode,
  initialCompareMode = 'table',
  cardById,
  progress,
  isCustomCard = false,
  queueInfo,
  onBack,
  onNavigateCard,
  onReview,
  onWrongAttempt,
  onToggleBookmark,
  onSaveNote,
  onDeleteCustomCard,
  onAfterReview,
}: CardDetailViewProps) {
  const subjectMeta = SUBJECT_META[card.subject];
  const typeMeta = CARD_TYPE_META[card.cardType];

  return (
    <div className="space-y-4 pb-8">
      {/* 顶部返回与来源信息 */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-bold text-[var(--text-main)] transition active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>返回</span>
        </button>

        <div className="flex items-center gap-2">
          {queueInfo && (
            <span className="rounded-full bg-sky-600 px-2.5 py-1 text-[11px] font-bold text-white">
              今日复习 {queueInfo.current} / {queueInfo.total}
            </span>
          )}
          {isCustomCard && onDeleteCustomCard && (
            <button
              type="button"
              onClick={async () => {
                await onDeleteCustomCard(card.id);
                onBack();
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>删除</span>
            </button>
          )}
        </div>
      </div>

      {/* 卡片标题头 */}
      <header className="space-y-2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${subjectMeta.badgeClass}`}>
            {subjectMeta.shortLabel}
          </span>
          <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${typeMeta.badgeClass}`}>
            {typeMeta.label}
          </span>
          <span className="text-xs font-medium text-[var(--text-muted)]">{card.subCategory}</span>
        </div>

        <h1 className="text-lg leading-snug font-extrabold text-[var(--text-main)]">
          {card.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap gap-1">
            {card.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-muted)]"
              >
                #{tag}
              </span>
            ))}
          </div>
          {card.sourceRef && (
            <span className="text-[11px] text-[var(--text-muted)]">来源：{card.sourceRef}</span>
          )}
        </div>
      </header>

      {/* 根据卡片类型分派专属渲染视图 */}
      {card.cardType === 'concept' && (
        <ConceptCardView
          card={card}
          hideMode={hideMode}
          cardById={cardById}
          onNavigateCard={onNavigateCard}
        />
      )}
      {card.cardType === 'compare' && (
        <ComparePkView
          card={card}
          hideMode={hideMode}
          initialMode={initialCompareMode}
          onWrongAttempt={onWrongAttempt}
        />
      )}
      {card.cardType === 'nursing_case' && (
        <NursingCaseDetectiveView
          card={card}
          hideMode={hideMode}
          cardById={cardById}
          onNavigateCard={onNavigateCard}
        />
      )}
      {card.cardType === 'politics_signal' && (
        <PoliticsSignalView card={card} hideMode={hideMode} />
      )}
      {card.cardType === 'english_template' && (
        <EnglishEssayStudioView card={card} hideMode={hideMode} />
      )}

      {/* 底部学习打卡与笔记栏 */}
      <StudyActionBar
        cardId={card.id}
        subject={card.subject}
        progress={progress}
        onReview={(mastery) => onReview(card.id, card.subject, mastery)}
        onToggleBookmark={() => onToggleBookmark(card.id, card.subject)}
        onSaveNote={(note) => onSaveNote(card.id, card.subject, note)}
        onAfterReview={onAfterReview}
      />
    </div>
  );
}
