import { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  GitCompareArrows,
  Hash,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import type { ConceptCard, HighlightStyle, KnowledgeCard } from '../../types/knowledge';
import { ClozeTextRenderer } from '../ClozeTextRenderer';
import { WarningSection } from '../WarningSection';

interface ConceptCardViewProps {
  card: ConceptCard;
  hideMode: boolean;
  cardById: Record<string, KnowledgeCard>;
  onNavigateCard: (cardId: string) => void;
}

const KEYPOINT_BORDER_STYLE: Record<HighlightStyle, string> = {
  green: 'border-l-emerald-500 bg-emerald-50/45 dark:bg-emerald-950/20',
  blue: 'border-l-sky-500 bg-sky-50/45 dark:bg-sky-950/20',
  red: 'border-l-rose-500 bg-rose-50/45 dark:bg-rose-950/20',
  amber: 'border-l-amber-500 bg-amber-50/45 dark:bg-amber-950/20',
  default: 'border-l-slate-400 bg-slate-50/60 dark:bg-slate-800/35',
};

const LABEL_COLOR_MAP: Record<HighlightStyle, string> = {
  green: 'text-emerald-700 dark:text-emerald-300',
  blue: 'text-sky-700 dark:text-sky-300',
  red: 'text-rose-700 dark:text-rose-300',
  amber: 'text-amber-700 dark:text-amber-300',
  default: 'text-slate-700 dark:text-slate-300',
};

export function ConceptCardView({
  card,
  hideMode,
  cardById,
  onNavigateCard,
}: ConceptCardViewProps) {
  const [promptsOpen, setPromptsOpen] = useState(false);

  return (
    <div className="space-y-4">
      {/* 大白话速懂 */}
      <div className="rounded-xl border border-amber-200 bg-amber-50/85 p-3.5 dark:border-amber-800/60 dark:bg-amber-950/35">
        <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
          <Lightbulb className="h-4 w-4 shrink-0 text-amber-500" />
          <span>大白话速懂</span>
        </div>
        <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-100">
          <ClozeTextRenderer text={card.plainSummary} hideMode={hideMode} style="amber" />
        </p>
      </div>

      {/* 记忆口诀 */}
      {card.mnemonic && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-300/70 bg-gradient-to-r from-amber-100/80 to-orange-50/70 px-3.5 py-2.5 dark:border-amber-700/60 dark:from-amber-950/50 dark:to-orange-950/30">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="text-xs leading-relaxed font-semibold text-amber-900 dark:text-amber-200">
            <span className="mr-1.5 rounded bg-amber-500 px-1.5 py-0.5 text-[10px] text-white">
              口诀
            </span>
            {card.mnemonic}
          </div>
        </div>
      )}

      {/* 禁忌红线常驻区 */}
      <WarningSection warnings={card.warnings} hideMode={hideMode} />

      {/* 核心结构化要点 */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
          核心考点精讲（{card.keyPoints.length} 条）
        </h3>
        {card.keyPoints.map((kp) => (
          <div
            key={kp.id}
            className={`rounded-xl border border-[var(--border-color)] border-l-4 p-3.5 ${KEYPOINT_BORDER_STYLE[kp.style]}`}
          >
            <div className={`mb-1.5 text-xs font-bold ${LABEL_COLOR_MAP[kp.style]}`}>
              {kp.label}
            </div>
            <div className="text-sm leading-relaxed text-[var(--text-main)]">
              <ClozeTextRenderer text={kp.content} hideMode={hideMode} style={kp.style} />
            </div>
            {kp.detail && (
              <p className="mt-2 border-t border-[var(--border-color)] pt-1.5 text-xs text-[var(--text-muted)]">
                {kp.detail}
              </p>
            )}
          </div>
        ))}
      </section>

      {/* 必背数值与公式徽章区 */}
      {card.metrics && card.metrics.length > 0 && (
        <section className="space-y-2 rounded-xl border border-sky-200 bg-sky-50/60 p-3.5 dark:border-sky-900/70 dark:bg-sky-950/25">
          <div className="flex items-center gap-1.5 text-xs font-bold text-sky-800 dark:text-sky-300">
            <Hash className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <span>必背数值与公式速查</span>
          </div>
          <div className="grid gap-2">
            {card.metrics.map((m) => (
              <div
                key={m.id}
                className="rounded-lg border border-sky-200/80 bg-white/90 p-2.5 dark:border-sky-800/60 dark:bg-slate-900/80"
              >
                <div className="text-xs font-semibold text-[var(--text-muted)]">{m.name}</div>
                <div className="mt-1 text-sm font-bold text-sky-900 dark:text-sky-200">
                  <ClozeTextRenderer text={m.value} hideMode={hideMode} style="blue" />
                </div>
                {m.context && (
                  <div className="mt-1 text-[11px] text-[var(--text-muted)]">{m.context}</div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 高频简答题自测折叠区 */}
      {card.shortAnswerPrompts && card.shortAnswerPrompts.length > 0 && (
        <section className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]">
          <button
            type="button"
            onClick={() => setPromptsOpen((v) => !v)}
            className="flex w-full items-center justify-between px-3.5 py-3 text-left text-sm font-semibold text-[var(--text-main)]"
          >
            <span className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-violet-500" />
              <span>高频简答题自测（{card.shortAnswerPrompts.length} 问）</span>
            </span>
            {promptsOpen ? (
              <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" />
            ) : (
              <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" />
            )}
          </button>
          {promptsOpen && (
            <div className="space-y-2 border-t border-[var(--border-color)] px-3.5 py-3">
              {card.shortAnswerPrompts.map((q, idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-[var(--bg-page)] p-2.5 text-xs leading-relaxed text-[var(--text-main)]"
                >
                  <span className="mr-1.5 font-bold text-violet-600 dark:text-violet-400">
                    Q{idx + 1}.
                  </span>
                  {q}
                </div>
              ))}
              <p className="text-[11px] text-[var(--text-muted)]">
                提示：可先闭眼口述，再开启右上角「挖空默背」逐一核对上方要点。
              </p>
            </div>
          )}
        </section>
      )}

      {/* 关联卡片一键跳转 */}
      {((card.relatedCompareIds && card.relatedCompareIds.length > 0) ||
        (card.relatedCaseIds && card.relatedCaseIds.length > 0)) && (
        <section className="space-y-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5">
          <div className="text-xs font-bold text-[var(--text-muted)]">关联实战训练</div>
          <div className="flex flex-wrap gap-2">
            {card.relatedCompareIds?.map((cmpId) => {
              const target = cardById[cmpId];
              return (
                <button
                  key={cmpId}
                  type="button"
                  onClick={() => onNavigateCard(cmpId)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-800 transition hover:bg-violet-100 active:scale-95 dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-200"
                >
                  <GitCompareArrows className="h-3.5 w-3.5" />
                  <span>PK：{target ? target.title : cmpId}</span>
                </button>
              );
            })}
            {card.relatedCaseIds?.map((caseId) => {
              const target = cardById[caseId];
              return (
                <button
                  key={caseId}
                  type="button"
                  onClick={() => onNavigateCard(caseId)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 active:scale-95 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                >
                  <Stethoscope className="h-3.5 w-3.5" />
                  <span>病例：{target ? target.title : caseId}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
