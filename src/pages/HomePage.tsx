import { useMemo } from 'react';
import {
  AlertTriangle,
  BedDouble,
  ChevronRight,
  Flame,
  Hash,
  Play,
  Siren,
  Sparkles,
} from 'lucide-react';
import { getAllMetrics, getAllWarnings } from '../data/packs';
import type { KnowledgeCard, SubjectId, UserCardProgress } from '../types/knowledge';
import { SUBJECT_META } from '../utils/subjects';
import type { SpecialTopicId } from '../utils/types_ui';

interface HomePageProps {
  cards: KnowledgeCard[];
  progressMap: Record<string, UserCardProgress>;
  dueRecords: UserCardProgress[];
  weakRecords: UserCardProgress[];
  onStartReviewQueue: (cardIds: string[]) => void;
  onSelectCard: (cardId: string) => void;
  onOpenSpecialTopic: (topic: SpecialTopicId) => void;
  onOpenWeakList: () => void;
}

const SUBJECT_ORDER: SubjectId[] = ['nursing_308', 'politics_101', 'english_201'];

export function HomePage({
  cards,
  progressMap,
  dueRecords,
  weakRecords,
  onStartReviewQueue,
  onSelectCard,
  onOpenSpecialTopic,
  onOpenWeakList,
}: HomePageProps) {
  const warningCount = useMemo(() => getAllWarnings(cards).length, [cards]);
  const metricCount = useMemo(() => getAllMetrics(cards).length, [cards]);
  const positionCount = useMemo(
    () => cards.filter((c) => c.tags.includes('临床卧位')).length,
    [cards],
  );
  const emergencyCount = useMemo(
    () => cards.filter((c) => c.tags.includes('急救首选')).length,
    [cards],
  );

  const subjectStats = useMemo(() => {
    return SUBJECT_ORDER.map((subj) => {
      const subjCards = cards.filter((c) => c.subject === subj);
      const learned = subjCards.filter((c) => (progressMap[c.id]?.mastery ?? 0) >= 2).length;
      const mastered = subjCards.filter((c) => progressMap[c.id]?.mastery === 3).length;
      const pct = subjCards.length > 0 ? Math.round((learned / subjCards.length) * 100) : 0;
      return {
        meta: SUBJECT_META[subj],
        total: subjCards.length,
        learned,
        mastered,
        pct,
      };
    });
  }, [cards, progressMap]);

  // Build Today's Review Queue: due records first, then high-importance unlearned cards (up to 12)
  const todayQueueIds = useMemo(() => {
    const dueIds = dueRecords.map((r) => r.cardId).filter((id) => cards.some((c) => c.id === id));
    const seen = new Set(dueIds);
    const unlearnedHigh = cards
      .filter((c) => !seen.has(c.id) && !progressMap[c.id] && c.importance === 3)
      .slice(0, Math.max(0, 10 - dueIds.length))
      .map((c) => c.id);
    return [...dueIds, ...unlearnedHigh];
  }, [cards, dueRecords, progressMap]);

  const unlearnedRecommended = useMemo(
    () => cards.filter((c) => !progressMap[c.id] && c.importance === 3).slice(0, 4),
    [cards, progressMap],
  );

  return (
    <div className="space-y-4 pb-6">
      {/* 考研状态与三科掌握进度 */}
      <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              <Sparkles className="h-3 w-3" />
              <span>沈阳医学院 308 · 离线冲刺</span>
            </div>
            <h2 className="mt-1.5 text-base font-extrabold text-[var(--text-main)]">
              三科全库掌握总览（{cards.length} 卡）
            </h2>
          </div>
          <div className="text-right">
            <div className="text-lg font-extrabold text-sky-600 dark:text-sky-400">
              {cards.filter((c) => progressMap[c.id]?.mastery === 3).length}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">已秒懂</div>
          </div>
        </div>

        <div className="mt-3.5 space-y-2.5">
          {subjectStats.map((st) => {
            const barColor =
              st.meta.accentColor === 'emerald'
                ? 'bg-emerald-500'
                : st.meta.accentColor === 'rose'
                  ? 'bg-rose-500'
                  : 'bg-indigo-500';
            return (
              <div key={st.meta.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[var(--text-main)]">{st.meta.label}</span>
                  <span className="text-[var(--text-muted)]">
                    已巩固 {st.learned}/{st.total}（秒懂 {st.mastered}）
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <div
                    className={`h-full rounded-full transition-all ${barColor}`}
                    style={{ width: `${st.pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 今日待复习入口 */}
      <section className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-indigo-50/80 p-4 dark:border-sky-800/60 dark:from-sky-950/50 dark:to-indigo-950/40">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-sky-700 dark:text-sky-300">
              今日艾宾浩斯复习队列
            </div>
            <div className="mt-1 text-base font-extrabold text-[var(--text-main)]">
              {dueRecords.length > 0
                ? `到期需复习 ${dueRecords.length} 张 · 含新卡共 ${todayQueueIds.length} 张`
                : `今日到期已清零 · 为你推荐 ${todayQueueIds.length} 张高优核心卡`}
            </div>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              打卡「陌生/模糊/秒懂」自动排程下一次复习时间
            </p>
          </div>
          <button
            type="button"
            disabled={todayQueueIds.length === 0}
            onClick={() => onStartReviewQueue(todayQueueIds)}
            className="flex shrink-0 items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-sky-700 active:scale-95 disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>开始连刷</span>
          </button>
        </div>

        {unlearnedRecommended.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-sky-200/70 pt-2.5 dark:border-sky-800/50">
            {unlearnedRecommended.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectCard(c.id)}
                className="max-w-full truncate rounded-lg border border-sky-200 bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-sky-900 dark:border-sky-800 dark:bg-slate-900/70 dark:text-sky-200"
              >
                {c.title}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 四大跨科横向聚合超级专题 */}
      <section className="space-y-2.5">
        <div className="text-xs font-bold tracking-wide text-[var(--text-muted)]">
          考前横向超级专题（改一处全站同步）
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onOpenSpecialTopic('warnings')}
            className="flex flex-col items-start rounded-2xl border border-rose-200 bg-rose-50/75 p-3.5 text-left transition active:scale-[0.98] dark:border-rose-900/60 dark:bg-rose-950/30"
          >
            <div className="flex w-full items-center justify-between">
              <AlertTriangle className="h-5 w-5 text-rose-600 dark:text-rose-400" />
              <span className="rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
                {warningCount} 条
              </span>
            </div>
            <div className="mt-2 text-sm font-extrabold text-[var(--text-main)]">全库禁忌红榜</div>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">三科绝对红线与陷阱</p>
          </button>

          <button
            type="button"
            onClick={() => onOpenSpecialTopic('metrics')}
            className="flex flex-col items-start rounded-2xl border border-sky-200 bg-sky-50/75 p-3.5 text-left transition active:scale-[0.98] dark:border-sky-900/60 dark:bg-sky-950/30"
          >
            <div className="flex w-full items-center justify-between">
              <Hash className="h-5 w-5 text-sky-600 dark:text-sky-400" />
              <span className="rounded-full bg-sky-600 px-2 py-0.5 text-[10px] font-bold text-white">
                {metricCount} 条
              </span>
            </div>
            <div className="mt-2 text-sm font-extrabold text-[var(--text-main)]">必背数值总表</div>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">数值/公式/时间临界值</p>
          </button>

          <button
            type="button"
            onClick={() => onOpenSpecialTopic('positions')}
            className="flex flex-col items-start rounded-2xl border border-emerald-200 bg-emerald-50/75 p-3.5 text-left transition active:scale-[0.98] dark:border-emerald-900/60 dark:bg-emerald-950/30"
          >
            <div className="flex w-full items-center justify-between">
              <BedDouble className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                {positionCount} 卡
              </span>
            </div>
            <div className="mt-2 text-sm font-extrabold text-[var(--text-main)]">临床卧位大全</div>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">体位角度与临床依据</p>
          </button>

          <button
            type="button"
            onClick={() => onOpenSpecialTopic('emergency')}
            className="flex flex-col items-start rounded-2xl border border-amber-200 bg-amber-50/75 p-3.5 text-left transition active:scale-[0.98] dark:border-amber-900/60 dark:bg-amber-950/30"
          >
            <div className="flex w-full items-center justify-between">
              <Siren className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              <span className="rounded-full bg-amber-600 px-2 py-0.5 text-[10px] font-bold text-white">
                {emergencyCount} 卡
              </span>
            </div>
            <div className="mt-2 text-sm font-extrabold text-[var(--text-main)]">急救首选措施</div>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">首要抢救与首选药物</p>
          </button>
        </div>
      </section>

      {/* 个人高频易错本快速入口 */}
      <button
        type="button"
        onClick={onOpenWeakList}
        className="flex w-full items-center justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 text-left shadow-xs transition active:scale-[0.99]"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-[var(--text-main)]">个人高频易错本</div>
            <div className="text-xs text-[var(--text-muted)]">
              {weakRecords.length > 0
                ? `当前收录 ${weakRecords.length} 张薄弱/答错卡，点击查看复盘`
                : '暂未收录错题（PK 台答错或打卡「陌生」会自动收录）'}
            </div>
          </div>
        </div>
        <ChevronRight className="h-5 w-5 text-[var(--text-muted)]" />
      </button>
    </div>
  );
}
