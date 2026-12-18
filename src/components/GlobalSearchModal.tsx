import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, BookOpen, Hash, Search, X } from 'lucide-react';
import { getAllMetrics, getAllWarnings } from '../data/packs';
import type { KnowledgeCard } from '../types/knowledge';
import { SUBJECT_META } from '../utils/subjects';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  cards: KnowledgeCard[];
  onSelectCard: (cardId: string) => void;
}

type SearchResultItem =
  | {
      kind: 'card';
      cardId: string;
      title: string;
      subtitle: string;
      badge: string;
      badgeClass: string;
      snippet: string;
    }
  | {
      kind: 'warning';
      cardId: string;
      title: string;
      subtitle: string;
      snippet: string;
      critical: boolean;
    }
  | {
      kind: 'metric';
      cardId: string;
      title: string;
      subtitle: string;
      snippet: string;
    };

function stripCloze(text: string): string {
  return text.replace(/\{\{|\}\}/g, '');
}

function HighlightText({ text, query }: { text: string; query: string }) {
  const clean = stripCloze(text);
  const trimmed = query.trim();
  if (!trimmed) return <>{clean}</>;

  const lower = clean.toLowerCase();
  const qLower = trimmed.toLowerCase();
  const idx = lower.indexOf(qLower);
  if (idx === -1) return <>{clean}</>;

  return (
    <>
      {clean.slice(0, idx)}
      <mark className="rounded bg-amber-300/70 px-0.5 text-slate-900 dark:bg-amber-500/40 dark:text-amber-100">
        {clean.slice(idx, idx + trimmed.length)}
      </mark>
      {clean.slice(idx + trimmed.length)}
    </>
  );
}

export function GlobalSearchModal({
  open,
  onClose,
  cards,
  onSelectCard,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const allWarnings = useMemo(() => getAllWarnings(cards), [cards]);
  const allMetrics = useMemo(() => getAllMetrics(cards), [cards]);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matches: SearchResultItem[] = [];

    for (const card of cards) {
      const textBlob = [
        card.title,
        card.subCategory,
        card.tags.join(' '),
        card.cardType === 'concept' ? card.plainSummary : '',
        card.cardType === 'compare' ? card.distinctionTip : '',
        card.cardType === 'politics_signal'
          ? `${card.principleName} ${card.signalWords.join(' ')}`
          : '',
        card.cardType === 'english_template' ? card.applicableScenarios.join(' ') : '',
      ]
        .join(' ')
        .toLowerCase();

      if (textBlob.includes(q)) {
        const meta = SUBJECT_META[card.subject];
        const preview =
          card.cardType === 'concept'
            ? card.plainSummary
            : card.cardType === 'compare'
              ? card.distinctionTip
              : card.cardType === 'politics_signal'
                ? card.principleName
                : card.subCategory;

        matches.push({
          kind: 'card',
          cardId: card.id,
          title: card.title,
          subtitle: card.subCategory,
          badge: meta.shortLabel,
          badgeClass: meta.badgeClass,
          snippet: preview,
        });
      }
    }

    for (const item of allWarnings) {
      const hay = `${item.warning.text} ${item.warning.reason ?? ''} ${item.cardTitle}`.toLowerCase();
      if (hay.includes(q)) {
        matches.push({
          kind: 'warning',
          cardId: item.cardId,
          title: item.warning.text,
          subtitle: `禁忌红线 · ${item.cardTitle}`,
          snippet: item.warning.reason ?? item.subCategory,
          critical: item.warning.severity === 'critical',
        });
      }
    }

    for (const item of allMetrics) {
      const hay = `${item.metric.name} ${item.metric.value} ${item.metric.context ?? ''} ${item.cardTitle}`.toLowerCase();
      if (hay.includes(q)) {
        matches.push({
          kind: 'metric',
          cardId: item.cardId,
          title: `${item.metric.name}：${stripCloze(item.metric.value)}`,
          subtitle: `必背数值 · ${item.cardTitle}`,
          snippet: item.metric.context ?? item.subCategory,
        });
      }
    }

    return matches.slice(0, 40);
  }, [query, cards, allWarnings, allMetrics]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-3 pt-12 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="flex max-h-[82vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border-color)] px-3.5 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜疾病/数值/禁忌/原理/作文词（如：低钾、甘露醇、遵义、important）..."
            className="w-full bg-transparent text-sm text-[var(--text-main)] outline-none placeholder:text-[var(--text-muted)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]"
          >
            关闭
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          {!query.trim() ? (
            <div className="space-y-3 py-6 text-center text-xs text-[var(--text-muted)]">
              <p>支持毫秒级检索全库 {cards.length} 张卡片、{allWarnings.length} 条禁忌红线、{allMetrics.length} 条必背数值</p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {['补钾', '甘露醇', '闭式引流', '洋地黄', '矛盾', '新质生产力', '1935', 'important'].map(
                  (hot) => (
                    <button
                      key={hot}
                      type="button"
                      onClick={() => setQuery(hot)}
                      className="rounded-full border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1 text-xs font-medium text-[var(--text-main)] hover:border-sky-400"
                    >
                      {hot}
                    </button>
                  ),
                )}
              </div>
            </div>
          ) : results.length === 0 ? (
            <p className="py-10 text-center text-sm text-[var(--text-muted)]">
              未找到包含「{query}」的考点，换个关键词试试？
            </p>
          ) : (
            <ul className="space-y-2">
              {results.map((item, idx) => (
                <li key={`${item.kind}-${item.cardId}-${idx}`}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCard(item.cardId);
                      handleClose();
                    }}
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3 text-left transition hover:border-sky-400 active:scale-[0.99]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
                        {item.kind === 'card' && (
                          <>
                            <BookOpen className="h-3.5 w-3.5 text-sky-500" />
                            <span className={`rounded border px-1.5 py-0.5 text-[10px] ${item.badgeClass}`}>
                              {item.badge}
                            </span>
                          </>
                        )}
                        {item.kind === 'warning' && (
                          <>
                            <AlertTriangle className="h-3.5 w-3.5 text-rose-500" />
                            <span className="rounded bg-rose-600 px-1.5 py-0.5 text-[10px] text-white">
                              {item.critical ? '绝对红线' : '易错提醒'}
                            </span>
                          </>
                        )}
                        {item.kind === 'metric' && (
                          <>
                            <Hash className="h-3.5 w-3.5 text-sky-500" />
                            <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] text-sky-800 dark:bg-sky-900/60 dark:text-sky-200">
                              必背数值
                            </span>
                          </>
                        )}
                        <span className="truncate">{item.subtitle}</span>
                      </div>
                    </div>
                    <div className="mt-1 text-sm font-bold text-[var(--text-main)]">
                      <HighlightText text={item.title} query={query} />
                    </div>
                    {item.snippet && (
                      <p className="mt-0.5 line-clamp-2 text-xs text-[var(--text-muted)]">
                        <HighlightText text={item.snippet} query={query} />
                      </p>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
