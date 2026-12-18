import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  GitCompareArrows,
  RotateCcw,
  Star,
  Swords,
  XCircle,
} from 'lucide-react';
import type { CompareCard, CompareEntity, SubjectId } from '../../types/knowledge';
import { ClozeTextRenderer } from '../ClozeTextRenderer';
import { WarningSection } from '../WarningSection';

interface ComparePkViewProps {
  card: CompareCard;
  hideMode: boolean;
  initialMode?: 'table' | 'pk';
  onWrongAttempt: (cardId: string, subject: SubjectId) => Promise<unknown>;
}

const ENTITY_ACCENT: Record<NonNullable<CompareEntity['accentColor']>, string> = {
  blue: 'border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-700 dark:bg-sky-950/50 dark:text-sky-200',
  emerald:
    'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200',
  violet:
    'border-violet-300 bg-violet-50 text-violet-900 dark:border-violet-700 dark:bg-violet-950/50 dark:text-violet-200',
  amber:
    'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200',
};

const ENTITY_BTN: Record<NonNullable<CompareEntity['accentColor']>, string> = {
  blue: 'border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-900 dark:border-sky-700 dark:bg-sky-950/50 dark:text-sky-100',
  emerald:
    'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-100',
  violet:
    'border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-900 dark:border-violet-700 dark:bg-violet-950/50 dark:text-violet-100',
  amber:
    'border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-100',
};

interface PkAttemptRecord {
  itemId: string;
  clue: string;
  chosenId: string;
  correctId: string;
  isCorrect: boolean;
  explanation: string;
}

export function ComparePkView({
  card,
  hideMode,
  initialMode = 'table',
  onWrongAttempt,
}: ComparePkViewProps) {
  const [mode, setMode] = useState<'table' | 'pk'>(initialMode);
  const [pkIdx, setPkIdx] = useState(0);
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);
  const [attempts, setAttempts] = useState<PkAttemptRecord[]>([]);
  const [pkFinished, setPkFinished] = useState(false);

  const resetPk = useCallback(() => {
    setPkIdx(0);
    setSelectedEntityId(null);
    setAttempts([]);
    setPkFinished(false);
  }, []);

  const syncKey = `${card.id}-${initialMode}`;
  const [prevSyncKey, setPrevSyncKey] = useState(syncKey);
  if (prevSyncKey !== syncKey) {
    setPrevSyncKey(syncKey);
    setMode(initialMode);
    setPkIdx(0);
    setSelectedEntityId(null);
    setAttempts([]);
    setPkFinished(false);
  }

  const currentItem = card.pkItems[pkIdx];

  const handleChooseEntity = useCallback(
    (entityId: string) => {
      if (!currentItem || selectedEntityId !== null || pkFinished) return;
      const isCorrect = entityId === currentItem.correctEntityId;
      setSelectedEntityId(entityId);
      setAttempts((prev) => [
        ...prev,
        {
          itemId: currentItem.id,
          clue: currentItem.clue,
          chosenId: entityId,
          correctId: currentItem.correctEntityId,
          isCorrect,
          explanation: currentItem.explanation,
        },
      ]);

      if (!isCorrect) {
        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          navigator.vibrate?.(80);
        }
        void onWrongAttempt(card.id, card.subject);
      }
    },
    [card.id, card.subject, currentItem, onWrongAttempt, pkFinished, selectedEntityId],
  );

  const handleNext = useCallback(() => {
    if (pkIdx + 1 >= card.pkItems.length) {
      setPkFinished(true);
    } else {
      setPkIdx((i) => i + 1);
      setSelectedEntityId(null);
    }
  }, [card.pkItems.length, pkIdx]);

  // Keyboard support: 1-4 / ArrowLeft / ArrowRight + Enter for next
  useEffect(() => {
    if (mode !== 'pk' || pkFinished) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (selectedEntityId !== null) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNext();
        }
        return;
      }
      const keyNum = Number.parseInt(e.key, 10);
      if (!Number.isNaN(keyNum) && keyNum >= 1 && keyNum <= card.entities.length) {
        e.preventDefault();
        handleChooseEntity(card.entities[keyNum - 1].id);
      } else if (e.key === 'ArrowLeft' && card.entities[0]) {
        e.preventDefault();
        handleChooseEntity(card.entities[0].id);
      } else if (e.key === 'ArrowRight' && card.entities[1]) {
        e.preventDefault();
        handleChooseEntity(card.entities[1].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [card.entities, handleChooseEntity, handleNext, mode, pkFinished, selectedEntityId]);

  const correctCount = attempts.filter((a) => a.isCorrect).length;
  const wrongAttempts = attempts.filter((a) => !a.isCorrect);

  return (
    <div className="space-y-4">
      {/* 双模式切换栏 */}
      <div className="grid grid-cols-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-1">
        <button
          type="button"
          onClick={() => setMode('table')}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
            mode === 'table'
              ? 'bg-[var(--bg-card)] text-[var(--text-main)] shadow-xs'
              : 'text-[var(--text-muted)]'
          }`}
        >
          <GitCompareArrows className="h-3.5 w-3.5" />
          <span>对比速览</span>
        </button>
        <button
          type="button"
          onClick={() => setMode('pk')}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
            mode === 'pk'
              ? 'bg-violet-600 text-white shadow-xs'
              : 'text-[var(--text-muted)]'
          }`}
        >
          <Swords className="h-3.5 w-3.5" />
          <span>易混 PK 台（{card.pkItems.length} 题）</span>
        </button>
      </div>

      {/* 一句话区分抓手 */}
      <div className="rounded-xl border border-amber-200 bg-amber-50/85 p-3 text-xs leading-relaxed text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/35 dark:text-amber-200">
        <span className="mr-1.5 rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
          区分抓手
        </span>
        {card.distinctionTip}
      </div>

      {mode === 'table' ? (
        <div className="space-y-3">
          {/* 实体总览标签 */}
          <div className="grid gap-2 sm:grid-cols-2">
            {card.entities.map((entity) => {
              const color = entity.accentColor ?? 'blue';
              return (
                <div
                  key={entity.id}
                  className={`rounded-xl border p-2.5 ${ENTITY_ACCENT[color]}`}
                >
                  <div className="text-xs font-bold">{entity.name}</div>
                  <div className="mt-0.5 text-[11px] opacity-85">{entity.tagline}</div>
                </div>
              );
            })}
          </div>

          {/* 横向可滚对比表格 */}
          <div className="overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]">
            <table className="w-full min-w-[440px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)]">
                  <th className="w-28 px-3 py-2.5 font-bold text-[var(--text-muted)]">对比维度</th>
                  {card.entities.map((entity) => (
                    <th key={entity.id} className="px-3 py-2.5 font-bold text-[var(--text-main)]">
                      {entity.shortName}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {card.dimensions.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={`border-b border-[var(--border-color)] last:border-b-0 ${
                      row.isKeyDiff ? 'bg-amber-50/60 dark:bg-amber-950/20' : ''
                    }`}
                  >
                    <td className="px-3 py-2.5 align-top font-semibold text-[var(--text-main)]">
                      <div className="flex items-center gap-1">
                        {row.isKeyDiff && (
                          <Star className="h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-500" />
                        )}
                        <span>{row.dimension}</span>
                      </div>
                    </td>
                    {card.entities.map((entity) => (
                      <td
                        key={entity.id}
                        className="px-3 py-2.5 align-top leading-relaxed text-[var(--text-main)]"
                      >
                        <ClozeTextRenderer
                          text={row.values[entity.id] ?? ''}
                          hideMode={hideMode}
                          style={row.isKeyDiff ? 'green' : 'blue'}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {card.warnings && <WarningSection warnings={card.warnings} hideMode={hideMode} />}
        </div>
      ) : pkFinished ? (
        <div className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4">
          <div className="text-center">
            <div className="text-xs font-semibold text-[var(--text-muted)]">本轮 PK 战报</div>
            <div className="mt-1 text-3xl font-extrabold text-violet-600 dark:text-violet-400">
              {Math.round((correctCount / Math.max(card.pkItems.length, 1)) * 100)}%
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              答对 {correctCount} / {card.pkItems.length} 题
              {wrongAttempts.length > 0 && '（错题已自动录入你的个人高频易错本）'}
            </p>
          </div>

          {wrongAttempts.length > 0 ? (
            <div className="space-y-2">
              <div className="text-xs font-bold text-rose-600 dark:text-rose-400">
                本轮错题复盘（{wrongAttempts.length} 题）
              </div>
              {wrongAttempts.map((item) => {
                const correctEntity = card.entities.find((e) => e.id === item.correctId);
                return (
                  <div
                    key={item.itemId}
                    className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-xs dark:border-rose-900 dark:bg-rose-950/30"
                  >
                    <div className="font-bold text-[var(--text-main)]">{item.clue}</div>
                    <div className="mt-1 font-semibold text-emerald-700 dark:text-emerald-300">
                      正确答案：{correctEntity?.name}
                    </div>
                    <p className="mt-1 text-[var(--text-muted)]">{item.explanation}</p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl bg-emerald-50 p-3 text-center text-xs font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
              全部秒杀！该组易混考点已完全辨清。
            </div>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={resetPk}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-violet-600 py-2.5 text-sm font-bold text-white transition active:scale-95"
            >
              <RotateCcw className="h-4 w-4" />
              <span>再来一轮 PK</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('table')}
              className="rounded-xl border border-[var(--border-color)] px-4 py-2.5 text-sm font-semibold text-[var(--text-main)]"
            >
              回看对比表
            </button>
          </div>
        </div>
      ) : (
        currentItem && (
          <div className="space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>
                第 {pkIdx + 1} / {card.pkItems.length} 题
              </span>
              <span className="hidden sm:inline">快捷键：数字 1-{card.entities.length} / ← →</span>
            </div>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              <div
                className="h-full bg-violet-600 transition-all"
                style={{ width: `${((pkIdx + 1) / card.pkItems.length) * 100}%` }}
              />
            </div>

            {/* 线索卡 */}
            <div className="rounded-xl border border-violet-200/80 bg-violet-50/50 p-4 dark:border-violet-800/60 dark:bg-violet-950/25">
              <div className="mb-1 text-[11px] font-bold text-violet-700 dark:text-violet-300">
                特征线索卡 · 请归类
              </div>
              <p className="text-base leading-relaxed font-bold text-[var(--text-main)]">
                {currentItem.clue}
              </p>
            </div>

            {/* 2-4 个实体大按钮 */}
            <div
              className={`grid gap-2.5 ${
                card.entities.length === 2 ? 'grid-cols-2' : 'grid-cols-2'
              }`}
            >
              {card.entities.map((entity, idx) => {
                const isSelected = selectedEntityId === entity.id;
                const isCorrectEntity = entity.id === currentItem.correctEntityId;
                const accent = entity.accentColor ?? 'blue';

                let btnStyle = ENTITY_BTN[accent];
                if (selectedEntityId !== null) {
                  if (isCorrectEntity) {
                    btnStyle =
                      'border-emerald-500 bg-emerald-500 text-white ring-2 ring-emerald-300';
                  } else if (isSelected) {
                    btnStyle = 'border-rose-500 bg-rose-500 text-white ring-2 ring-rose-300';
                  } else {
                    btnStyle = 'border-[var(--border-color)] bg-[var(--bg-page)] opacity-50';
                  }
                }

                return (
                  <button
                    key={entity.id}
                    type="button"
                    disabled={selectedEntityId !== null}
                    onClick={() => handleChooseEntity(entity.id)}
                    className={`flex min-h-[58px] flex-col items-center justify-center rounded-xl border-2 px-3 py-2.5 text-center transition active:scale-95 ${btnStyle}`}
                  >
                    <span className="text-sm font-bold">
                      <span className="mr-1 opacity-60">{idx + 1}.</span>
                      {entity.shortName}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 即时反馈解析 */}
            {selectedEntityId !== null && (
              <div
                className={`space-y-2 rounded-xl border p-3 text-xs leading-relaxed ${
                  selectedEntityId === currentItem.correctEntityId
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold">
                  {selectedEntityId === currentItem.correctEntityId ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <span>判断正确！</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-rose-600" />
                      <span>
                        判错啦（已记录至易错本）· 正解：
                        {card.entities.find((e) => e.id === currentItem.correctEntityId)?.shortName}
                      </span>
                    </>
                  )}
                </div>
                <p>{currentItem.explanation}</p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="mt-1 w-full rounded-lg bg-slate-900 py-2 text-xs font-bold text-white transition active:scale-95 dark:bg-slate-100 dark:text-slate-900"
                >
                  {pkIdx + 1 >= card.pkItems.length ? '查看本轮战报' : '下一题 (Enter)'}
                </button>
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
}
