import { useMemo, useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  GitCompareArrows,
  Radar,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { getHistoryTimeline, politicsPack } from '../../data/packs';
import type { PoliticsSignalCard, SubjectId } from '../../types/knowledge';
import { ClozeTextRenderer } from '../ClozeTextRenderer';

interface PoliticsWorkshopProps {
  hideMode: boolean;
  onSelectCard: (cardId: string) => void;
  onWrongAttempt: (cardId: string, subject: SubjectId) => Promise<unknown>;
}

function deterministicShuffle<T>(arr: T[], seedOffset: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = (i * 7 + seedOffset * 3 + 1) % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function PoliticsWorkshop({
  hideMode,
  onSelectCard,
  onWrongAttempt,
}: PoliticsWorkshopProps) {
  const [subTab, setSubTab] = useState<'radar' | 'timeline'>('radar');

  // --- Sub-tab 1: Q34 Signal Radar ---
  const q34Cards = useMemo(
    () =>
      politicsPack.cards.filter(
        (c): c is PoliticsSignalCard =>
          c.cardType === 'politics_signal' &&
          c.examTarget === 'q34' &&
          Array.isArray(c.distractorPrinciples) &&
          c.distractorPrinciples.length > 0,
      ),
    [],
  );

  const [quizIdx, setQuizIdx] = useState(0);
  const [roundSeed, setRoundSeed] = useState(1);
  const [chosenOpt, setChosenOpt] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const currentQ = q34Cards[quizIdx];
  const options = useMemo(() => {
    if (!currentQ) return [];
    const pool = [currentQ.principleName, ...(currentQ.distractorPrinciples ?? [])];
    return deterministicShuffle(pool, quizIdx + roundSeed);
  }, [currentQ, quizIdx, roundSeed]);

  const handleChoose = (opt: string) => {
    if (!currentQ || chosenOpt !== null || quizDone) return;
    setChosenOpt(opt);
    if (opt === currentQ.principleName) {
      setCorrectCount((c) => c + 1);
    } else {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate?.(80);
      }
      void onWrongAttempt(currentQ.id, currentQ.subject);
    }
  };

  const handleNextQuiz = () => {
    if (quizIdx + 1 >= q34Cards.length) {
      setQuizDone(true);
    } else {
      setQuizIdx((i) => i + 1);
      setChosenOpt(null);
    }
  };

  const resetQuiz = () => {
    setQuizIdx(0);
    setRoundSeed((s) => s + 1);
    setChosenOpt(null);
    setCorrectCount(0);
    setQuizDone(false);
  };

  // --- Sub-tab 2: History Timeline ---
  const timelineCards = useMemo(() => getHistoryTimeline(), []);
  const [activeYearId, setActiveYearId] = useState<string>(timelineCards[0]?.id ?? '');
  const activeTimelineCard = useMemo(
    () => timelineCards.find((c) => c.id === activeYearId) ?? timelineCards[0],
    [activeYearId, timelineCards],
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-1">
        <button
          type="button"
          onClick={() => setSubTab('radar')}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
            subTab === 'radar'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-[var(--text-muted)]'
          }`}
        >
          <Radar className="h-3.5 w-3.5" />
          <span>第 34 题信号词雷达</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('timeline')}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
            subTab === 'timeline'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-[var(--text-muted)]'
          }`}
        >
          <CalendarClock className="h-3.5 w-3.5" />
          <span>史纲 1840–1978 时间轴</span>
        </button>
      </div>

      {subTab === 'radar' ? (
        quizDone ? (
          <div className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 text-center">
            <div className="text-xs font-bold text-[var(--text-muted)]">看词秒选原理战报</div>
            <div className="text-3xl font-extrabold text-rose-600 dark:text-rose-400">
              {correctCount} / {q34Cards.length}
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              答错题目已自动收录进你的个人高频易错本
            </p>
            <button
              type="button"
              onClick={resetQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-bold text-white"
            >
              <RotateCcw className="h-4 w-4" />
              <span>再练一轮</span>
            </button>
          </div>
        ) : (
          currentQ && (
            <div className="space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4">
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>
                  第 {quizIdx + 1} / {q34Cards.length} 组 · 马原分析题信号词雷达
                </span>
                <button
                  type="button"
                  onClick={() => onSelectCard(currentQ.id)}
                  className="font-semibold text-rose-600 dark:text-rose-400"
                >
                  看原卡详情
                </button>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/75 p-3.5 dark:border-amber-800/60 dark:bg-amber-950/30">
                <div className="mb-2 text-xs font-bold text-amber-800 dark:text-amber-300">
                  材料中出现以下高频信号词，秒选哪条原理？
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {currentQ.signalWords.map((w) => (
                    <span
                      key={w}
                      className="rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-xs font-extrabold text-amber-900 dark:border-amber-700 dark:bg-slate-900 dark:text-amber-200"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                {options.map((opt, idx) => {
                  const isCorrect = opt === currentQ.principleName;
                  const isChosen = opt === chosenOpt;

                  let cls =
                    'border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-main)] hover:border-rose-400';
                  if (chosenOpt !== null) {
                    if (isCorrect) {
                      cls = 'border-emerald-500 bg-emerald-500 text-white';
                    } else if (isChosen) {
                      cls = 'border-rose-500 bg-rose-500 text-white';
                    } else {
                      cls = 'border-[var(--border-color)] bg-[var(--bg-page)] opacity-55';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={chosenOpt !== null}
                      onClick={() => handleChoose(opt)}
                      className={`w-full rounded-xl border-2 p-3 text-left text-xs leading-relaxed font-bold transition active:scale-[0.99] ${cls}`}
                    >
                      <span className="mr-1.5 opacity-70">{String.fromCharCode(65 + idx)}.</span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {chosenOpt !== null && (
                <div
                  className={`space-y-2 rounded-xl border p-3 text-xs leading-relaxed ${
                    chosenOpt === currentQ.principleName
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    {chosenOpt === currentQ.principleName ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span>秒选正确！</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-600" />
                        <span>判错啦（已录入易错本）· 正解：{currentQ.principleName}</span>
                      </>
                    )}
                  </div>
                  <p>{currentQ.plainExplanation}</p>
                  <button
                    type="button"
                    onClick={handleNextQuiz}
                    className="w-full rounded-lg bg-slate-900 py-2 text-xs font-bold text-white dark:bg-slate-100 dark:text-slate-900"
                  >
                    {quizIdx + 1 >= q34Cards.length ? '查看战报' : '下一组信号词'}
                  </button>
                </div>
              )}
            </div>
          )
        )
      ) : (
        <div className="space-y-4">
          {/* 横向可滑动年份坐标条 */}
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {timelineCards.map((tc) => {
              const active = tc.id === activeTimelineCard?.id;
              return (
                <button
                  key={tc.id}
                  type="button"
                  onClick={() => setActiveYearId(tc.id)}
                  className={`flex shrink-0 flex-col items-center rounded-xl border px-3 py-2 transition ${
                    active
                      ? 'border-rose-500 bg-rose-600 text-white shadow-sm'
                      : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)]'
                  }`}
                >
                  <span className="text-sm font-extrabold">{tc.timelineAnchor?.year}</span>
                  <span className="mt-0.5 max-w-[92px] truncate text-[10px] opacity-90">
                    {tc.timelineAnchor?.event}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 选中历史节点详卡 */}
          {activeTimelineCard && (
            <div className="space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="rounded bg-rose-600 px-2 py-0.5 text-xs font-bold text-white">
                    {activeTimelineCard.timelineAnchor?.year} 年
                  </span>
                  <h3 className="mt-1.5 text-base font-extrabold text-[var(--text-main)]">
                    {activeTimelineCard.timelineAnchor?.event}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCard(activeTimelineCard.id)}
                  className="inline-flex items-center gap-0.5 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
                >
                  <span>精讲卡</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-xs leading-relaxed dark:border-sky-800/60 dark:bg-sky-950/30">
                <div className="mb-1 font-bold text-sky-800 dark:text-sky-300">核心历史定性</div>
                <ClozeTextRenderer
                  text={activeTimelineCard.principleContent}
                  hideMode={hideMode}
                  style="blue"
                />
              </div>

              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                <strong className="text-[var(--text-main)]">记忆抓手：</strong>
                {activeTimelineCard.methodology.replace(/\{\{|\}\}/g, '')}
              </p>
            </div>
          )}

          {/* 联动土地政策演变对比入口 */}
          <button
            type="button"
            onClick={() => onSelectCard('cmp-zz-land-policy')}
            className="flex w-full items-center justify-between rounded-2xl border border-violet-200 bg-violet-50/75 p-3.5 text-left dark:border-violet-800/60 dark:bg-violet-950/30"
          >
            <div className="flex items-center gap-2.5">
              <GitCompareArrows className="h-5 w-5 text-violet-600 dark:text-violet-400" />
              <div>
                <div className="text-sm font-extrabold text-[var(--text-main)]">
                  史纲四时期土地政策演变 PK 对比
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  土地革命 / 抗战减租 / 解放战争 / 建国初期一键分拣
                </div>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-violet-600" />
          </button>
        </div>
      )}
    </div>
  );
}
