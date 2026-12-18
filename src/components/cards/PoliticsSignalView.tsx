import { BookCheck, CalendarClock, Compass, Lightbulb, Sparkles } from 'lucide-react';
import type { PoliticsSignalCard } from '../../types/knowledge';
import { ClozeTextRenderer } from '../ClozeTextRenderer';
import { WarningSection } from '../WarningSection';

interface PoliticsSignalViewProps {
  card: PoliticsSignalCard;
  hideMode: boolean;
}

const EXAM_TARGET_LABEL: Record<PoliticsSignalCard['examTarget'], string> = {
  choice: '选择题高频',
  q34: '第 34 题 · 马原',
  q35: '第 35 题 · 习思想/毛中特',
  q36: '第 36 题 · 史纲',
  q37: '第 37 题 · 思修与法治',
  q38: '第 38 题 · 当代世界经济与政治',
};

export function PoliticsSignalView({ card, hideMode }: PoliticsSignalViewProps) {
  return (
    <div className="space-y-4">
      {/* 史纲时间轴里程碑条 */}
      {card.timelineAnchor && (
        <div className="rounded-xl border border-rose-200 bg-gradient-to-r from-rose-50 to-amber-50/70 p-3.5 dark:border-rose-800/70 dark:from-rose-950/45 dark:to-amber-950/25">
          <div className="flex items-center gap-2 text-xs font-bold text-rose-700 dark:text-rose-300">
            <CalendarClock className="h-4 w-4" />
            <span>
              历史坐标 · {card.timelineAnchor.year} 年 · {card.timelineAnchor.event}
            </span>
          </div>
          <p className="mt-1.5 text-sm font-bold text-[var(--text-main)]">
            <ClozeTextRenderer
              text={card.timelineAnchor.milestone}
              hideMode={hideMode}
              style="blue"
            />
          </p>
        </div>
      )}

      {/* 高频信号词区 */}
      <section className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold text-[var(--text-muted)]">材料触发信号词</span>
          <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-800 dark:bg-rose-950/70 dark:text-rose-300">
            {card.module} · {EXAM_TARGET_LABEL[card.examTarget]}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {card.signalWords.map((word) => (
            <span
              key={word}
              className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
            >
              {word}
            </span>
          ))}
        </div>
      </section>

      {/* 锁定的核心原理与踩分表述 */}
      <section className="rounded-xl border border-emerald-200 border-l-4 border-l-emerald-500 bg-emerald-50/60 p-3.5 dark:border-emerald-800/70 dark:bg-emerald-950/25">
        <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
          <BookCheck className="h-4 w-4" />
          <span>锁定原理 / 固定提法：{card.principleName}</span>
        </div>
        <p className="text-sm leading-relaxed text-[var(--text-main)]">
          <ClozeTextRenderer text={card.principleContent} hideMode={hideMode} style="green" />
        </p>
      </section>

      {/* 方法论落脚话术 */}
      <section className="rounded-xl border border-sky-200 border-l-4 border-l-sky-500 bg-sky-50/60 p-3.5 dark:border-sky-800/70 dark:bg-sky-950/25">
        <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-sky-800 dark:text-sky-300">
          <Compass className="h-4 w-4" />
          <span>方法论与分析题落脚话术</span>
        </div>
        <p className="text-sm leading-relaxed text-[var(--text-main)]">
          <ClozeTextRenderer text={card.methodology} hideMode={hideMode} style="blue" />
        </p>
      </section>

      {/* 大白话速懂 */}
      <section className="rounded-xl border border-amber-200 bg-amber-50/75 p-3.5 dark:border-amber-800/60 dark:bg-amber-950/30">
        <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
          <Lightbulb className="h-4 w-4 text-amber-500" />
          <span>零基础大白话速懂</span>
        </div>
        <p className="text-xs leading-relaxed text-[var(--text-main)]">{card.plainExplanation}</p>
      </section>

      {/* 三步法实战示范 */}
      {card.caseDemo && (
        <section className="space-y-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-300">
            <Sparkles className="h-4 w-4" />
            <span>三步法实战范例示范</span>
          </div>
          <div className="rounded-lg bg-[var(--bg-page)] p-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
            <strong className="text-[var(--text-main)]">真题/模拟材料：</strong>
            {card.caseDemo.material}
          </div>
          <div className="space-y-2">
            {card.caseDemo.steps.map((st, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-violet-200/70 bg-violet-50/50 p-2.5 text-xs leading-relaxed dark:border-violet-800/50 dark:bg-violet-950/25"
              >
                <div className="font-bold text-violet-800 dark:text-violet-300">{st.label}</div>
                <p className="mt-1 text-[var(--text-main)]">{st.content}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {card.warnings && <WarningSection warnings={card.warnings} hideMode={hideMode} />}
    </div>
  );
}
