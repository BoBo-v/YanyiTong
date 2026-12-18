import { useMemo, useState } from 'react';
import { AlertTriangle, ChevronRight, Star } from 'lucide-react';
import type { KnowledgeCard, SubjectId, UserCardProgress } from '../types/knowledge';
import { CARD_TYPE_META, SUBJECT_META } from '../utils/subjects';

interface LibraryPageProps {
  cards: KnowledgeCard[];
  progressMap: Record<string, UserCardProgress>;
  onSelectCard: (cardId: string) => void;
}

type MasteryFilter = 'all' | 'unlearned' | 'weak' | 'mastered';

const SUBJECT_TABS: SubjectId[] = ['nursing_308', 'politics_101', 'english_201'];

export function LibraryPage({ cards, progressMap, onSelectCard }: LibraryPageProps) {
  const [activeSubject, setActiveSubject] = useState<SubjectId>('nursing_308');
  const [subCatFilter, setSubCatFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [masteryFilter, setMasteryFilter] = useState<MasteryFilter>('all');

  const subjectCards = useMemo(
    () => cards.filter((c) => c.subject === activeSubject),
    [activeSubject, cards],
  );

  const subCategories = useMemo(() => {
    const set = new Set<string>();
    for (const c of subjectCards) {
      set.add(c.subCategory);
    }
    return Array.from(set);
  }, [subjectCards]);

  const cardTypes = useMemo(() => {
    const set = new Set<KnowledgeCard['cardType']>();
    for (const c of subjectCards) {
      set.add(c.cardType);
    }
    return Array.from(set);
  }, [subjectCards]);

  const filteredCards = useMemo(() => {
    return subjectCards.filter((c) => {
      if (subCatFilter !== 'all' && c.subCategory !== subCatFilter) return false;
      if (typeFilter !== 'all' && c.cardType !== typeFilter) return false;

      const prog = progressMap[c.id];
      const mastery = prog?.mastery ?? 0;
      if (masteryFilter === 'unlearned' && mastery !== 0) return false;
      if (masteryFilter === 'weak' && mastery !== 1 && (prog?.wrongCount ?? 0) === 0) return false;
      if (masteryFilter === 'mastered' && mastery !== 3) return false;
      return true;
    });
  }, [masteryFilter, progressMap, subCatFilter, subjectCards, typeFilter]);

  const handleSwitchSubject = (subj: SubjectId) => {
    setActiveSubject(subj);
    setSubCatFilter('all');
    setTypeFilter('all');
  };

  return (
    <div className="space-y-3.5 pb-6">
      {/* 三科切换栏 */}
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-1">
        {SUBJECT_TABS.map((subj) => {
          const meta = SUBJECT_META[subj];
          const active = activeSubject === subj;
          const count = cards.filter((c) => c.subject === subj).length;
          return (
            <button
              key={subj}
              type="button"
              onClick={() => handleSwitchSubject(subj)}
              className={`rounded-xl py-2 text-xs font-bold transition ${
                active
                  ? 'bg-[var(--bg-card)] text-[var(--text-main)] shadow-xs'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              {meta.shortLabel} ({count})
            </button>
          );
        })}
      </div>

      {/* 掌握度 + 卡片类型筛选 */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            { id: 'all', label: '全部状态' },
            { id: 'unlearned', label: '未学' },
            { id: 'weak', label: '陌生/错题' },
            { id: 'mastered', label: '已秒懂' },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMasteryFilter(m.id)}
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
              masteryFilter === m.id
                ? 'bg-sky-600 text-white'
                : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)]'
            }`}
          >
            {m.label}
          </button>
        ))}

        {cardTypes.length > 1 && (
          <select
            aria-label="按卡片类型筛选"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="ml-auto rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-2 py-1 text-[11px] font-semibold text-[var(--text-main)] outline-none"
          >
            <option value="all">全部题型</option>
            {cardTypes.map((ct) => (
              <option key={ct} value={ct}>
                {CARD_TYPE_META[ct].label}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* 二级分类横向滚动芯片 */}
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSubCatFilter('all')}
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
            subCatFilter === 'all'
              ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
              : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)]'
          }`}
        >
          全部板块 ({subjectCards.length})
        </button>
        {subCategories.map((sc) => (
          <button
            key={sc}
            type="button"
            onClick={() => setSubCatFilter(sc)}
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
              subCatFilter === sc
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)]'
            }`}
          >
            {sc}
          </button>
        ))}
      </div>

      {/* 卡片列表 */}
      <div className="text-xs text-[var(--text-muted)]">显示 {filteredCards.length} 张卡片</div>

      {filteredCards.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-color)] py-10 text-center text-xs text-[var(--text-muted)]">
          当前筛选条件下暂无卡片
        </div>
      ) : (
        <ul className="space-y-2.5">
          {filteredCards.map((card) => {
            const prog = progressMap[card.id];
            const typeMeta = CARD_TYPE_META[card.cardType];
            const warningCount = 'warnings' in card && card.warnings ? card.warnings.length : 0;
            const masteryLabel =
              prog?.mastery === 3
                ? { text: '秒懂', cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' }
                : prog?.mastery === 2
                  ? { text: '模糊', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300' }
                  : prog?.mastery === 1
                    ? { text: '陌生', cls: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300' }
                    : null;

            return (
              <li key={card.id}>
                <button
                  type="button"
                  onClick={() => onSelectCard(card.id)}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5 text-left shadow-xs transition hover:border-sky-400 active:scale-[0.99]"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${typeMeta.badgeClass}`}>
                        {typeMeta.label}
                      </span>
                      <span className="truncate text-[11px] font-medium text-[var(--text-muted)]">
                        {card.subCategory}
                      </span>
                      {masteryLabel && (
                        <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${masteryLabel.cls}`}>
                          {masteryLabel.text}
                        </span>
                      )}
                      {prog?.bookmarked && (
                        <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                      )}
                      {warningCount > 0 && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-rose-600 dark:text-rose-400">
                          <AlertTriangle className="h-3 w-3" />
                          {warningCount}
                        </span>
                      )}
                    </div>
                    <div className="text-sm leading-snug font-bold text-[var(--text-main)]">
                      {card.title}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
