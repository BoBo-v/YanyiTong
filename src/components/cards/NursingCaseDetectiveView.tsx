import { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Eye,
  HelpCircle,
  SearchCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import type {
  CaseVignetteSegment,
  KnowledgeCard,
  NursingCaseCard,
  PesDiagnosisItem,
} from '../../types/knowledge';
import { ClozeTextRenderer } from '../ClozeTextRenderer';
import { WarningSection } from '../WarningSection';

interface NursingCaseDetectiveViewProps {
  card: NursingCaseCard;
  hideMode: boolean;
  cardById: Record<string, KnowledgeCard>;
  onNavigateCard: (cardId: string) => void;
}

const CLUE_CATEGORY_LABEL: Record<NonNullable<CaseVignetteSegment['clueCategory']>, string> = {
  history: '病史/诱因',
  symptom: '典型症状',
  sign: '阳性体征',
  exam: '关键检查',
};

const PRIORITY_BADGE: Record<PesDiagnosisItem['priority'], { label: string; cls: string }> = {
  primary: {
    label: '首优问题 (ABC)',
    cls: 'bg-rose-600 text-white',
  },
  secondary: {
    label: '中优/次要',
    cls: 'bg-amber-500/20 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200',
  },
  potential: {
    label: '潜在并发症',
    cls: 'bg-violet-500/20 text-violet-800 dark:bg-violet-900/60 dark:text-violet-200',
  },
};

export function NursingCaseDetectiveView({
  card,
  hideMode,
  cardById,
  onNavigateCard,
}: NursingCaseDetectiveViewProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [foundClueIds, setFoundClueIds] = useState<Record<string, boolean>>({});
  const [missedSegmentId, setMissedSegmentId] = useState<string | null>(null);
  const [activeClueHint, setActiveClueHint] = useState<{
    category?: CaseVignetteSegment['clueCategory'];
    hint: string;
  } | null>(null);

  const [pickedPrimaryId, setPickedPrimaryId] = useState<string | null>(null);
  const [checkedPointIds, setCheckedPointIds] = useState<Record<string, boolean>>({});
  const [extraOpen, setExtraOpen] = useState(true);
  const [prevCardId, setPrevCardId] = useState(card.id);
  if (prevCardId !== card.id) {
    setPrevCardId(card.id);
    setStep(1);
    setFoundClueIds({});
    setMissedSegmentId(null);
    setActiveClueHint(null);
    setPickedPrimaryId(null);
    setCheckedPointIds({});
  }

  const totalClues = useMemo(
    () => card.vignetteSegments.filter((s) => s.isClue),
    [card.vignetteSegments],
  );
  const foundCount = totalClues.filter((s) => foundClueIds[s.id]).length;

  // Deterministic shuffle seeded by card.id charCode sum
  const shuffledDiagnoses = useMemo(() => {
    const list = [...card.nursingDiagnoses];
    if (list.length <= 1) return list;
    let seed = 0;
    for (let i = 0; i < card.id.length; i += 1) {
      seed += card.id.charCodeAt(i);
    }
    for (let i = list.length - 1; i > 0; i -= 1) {
      const j = (seed + i * 7) % (i + 1);
      const tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }, [card.id, card.nursingDiagnoses]);

  const allMeasurePoints = useMemo(
    () => card.measures.flatMap((g) => g.points),
    [card.measures],
  );
  const mustHitPoints = useMemo(
    () => allMeasurePoints.filter((p) => p.isMustHit),
    [allMeasurePoints],
  );
  const checkedCount = allMeasurePoints.filter((p) => checkedPointIds[p.id]).length;
  const checkedMustHitCount = mustHitPoints.filter((p) => checkedPointIds[p.id]).length;
  const scorePercent =
    allMeasurePoints.length > 0 ? Math.round((checkedCount / allMeasurePoints.length) * 100) : 0;

  const handleSegmentClick = (seg: CaseVignetteSegment) => {
    if (seg.isClue) {
      setFoundClueIds((prev) => ({ ...prev, [seg.id]: true }));
      setMissedSegmentId(null);
      if (seg.clueHint) {
        setActiveClueHint({ category: seg.clueCategory, hint: seg.clueHint });
      }
    } else {
      setMissedSegmentId(seg.id);
      window.setTimeout(() => {
        setMissedSegmentId((curr) => (curr === seg.id ? null : curr));
      }, 900);
    }
  };

  const revealAllClues = () => {
    const next: Record<string, boolean> = {};
    for (const seg of totalClues) {
      next[seg.id] = true;
    }
    setFoundClueIds(next);
  };

  return (
    <div className="space-y-4">
      {/* 三步闯关进度条 */}
      <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-1">
        {[
          { num: 1 as const, label: '① 线索侦探' },
          { num: 2 as const, label: '② 诊断首优' },
          { num: 3 as const, label: '③ 措施踩点' },
        ].map((tab) => (
          <button
            key={tab.num}
            type="button"
            onClick={() => setStep(tab.num)}
            className={`rounded-lg py-2 text-xs font-bold transition ${
              step === tab.num
                ? 'bg-amber-500 text-white shadow-xs'
                : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 步骤 ①：线索侦探 */}
      {step === 1 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
              <SearchCheck className="h-4 w-4" />
              <span>
                已捕获线索 {foundCount} / {totalClues.length}
              </span>
            </div>
            <button
              type="button"
              onClick={revealAllClues}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>一键标出剩余线索</span>
            </button>
          </div>

          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 text-sm leading-7">
            <p className="mb-2 text-[11px] font-medium text-[var(--text-muted)]">
              点击病例中的关键病史、症状、体征或检查数值，即可捕获诊断线索：
            </p>
            <div className="leading-8">
              {card.vignetteSegments.map((seg) => {
                const isFound = seg.isClue && foundClueIds[seg.id];
                const isMissed = missedSegmentId === seg.id;
                return (
                  <span
                    key={seg.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSegmentClick(seg)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSegmentClick(seg);
                      }
                    }}
                    className={`cursor-pointer rounded px-0.5 transition ${
                      isFound
                        ? 'bg-emerald-100 font-semibold text-emerald-950 underline decoration-emerald-500 decoration-2 underline-offset-4 dark:bg-emerald-900/55 dark:text-emerald-100'
                        : isMissed
                          ? 'bg-slate-200/80 text-slate-500 dark:bg-slate-700/60'
                          : 'hover:bg-amber-100/60 dark:hover:bg-amber-950/40'
                    }`}
                  >
                    {seg.text}
                  </span>
                );
              })}
            </div>
          </div>

          {activeClueHint && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/90 p-3 text-xs leading-relaxed text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
              <div className="mb-1 flex items-center gap-1.5 font-bold">
                <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                <span>
                  线索提示
                  {activeClueHint.category
                    ? ` · ${CLUE_CATEGORY_LABEL[activeClueHint.category]}`
                    : ''}
                </span>
              </div>
              <p>{activeClueHint.hint}</p>
            </div>
          )}

          <button
            type="button"
            onClick={() => setStep(2)}
            className="w-full rounded-xl bg-amber-500 py-2.5 text-sm font-bold text-white transition active:scale-95"
          >
            进入下一步：诊断与首优挑战 →
          </button>
        </div>
      )}

      {/* 步骤 ②：临床诊断与首优挑战 */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/75 p-3.5 dark:border-emerald-800/70 dark:bg-emerald-950/30">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
              <Stethoscope className="h-4 w-4" />
              <span>标准临床诊断与依据</span>
            </div>
            <div className="mt-1.5 text-base font-extrabold text-[var(--text-main)]">
              <ClozeTextRenderer
                text={card.clinicalDiagnosis.name}
                hideMode={hideMode}
                style="green"
              />
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[var(--text-main)]">
              {card.clinicalDiagnosis.basis.map((b, idx) => (
                <li key={idx}>
                  <ClozeTextRenderer text={b} hideMode={hideMode} style="green" />
                </li>
              ))}
            </ul>
          </div>

          <section className="space-y-2.5">
            <div className="text-xs font-bold text-[var(--text-main)]">
              首优排序挑战：请点选哪一条为「首优护理诊断（遵循 ABC 原则）」
            </div>

            {shuffledDiagnoses.map((diag) => {
              const isPicked = pickedPrimaryId === diag.id;
              const isActuallyPrimary = diag.priority === 'primary';
              const revealed = pickedPrimaryId !== null;
              const badge = PRIORITY_BADGE[diag.priority];

              let cardBorder = 'border-[var(--border-color)] bg-[var(--bg-card)]';
              if (revealed) {
                if (isActuallyPrimary) {
                  cardBorder = 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30';
                } else if (isPicked) {
                  cardBorder = 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/30';
                }
              }

              return (
                <button
                  key={diag.id}
                  type="button"
                  onClick={() => setPickedPrimaryId(diag.id)}
                  className={`w-full rounded-xl border-2 p-3 text-left transition active:scale-[0.99] ${cardBorder}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[var(--text-main)]">
                      {diag.problem}
                    </span>
                    {revealed && (
                      <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${badge.cls}`}>
                        {badge.label}
                      </span>
                    )}
                  </div>
                  {revealed && (
                    <div className="mt-1.5 space-y-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      <p>
                        <strong className="text-[var(--text-main)]">PES 完整书写：</strong>
                        {diag.problem}
                        {diag.relatedTo ? `：与${diag.relatedTo}有关` : ''}
                        {diag.manifestedBy ? `，表现为${diag.manifestedBy}` : ''}。
                      </p>
                      {diag.priorityReason && (
                        <p className="text-emerald-700 dark:text-emerald-300">
                          排序依据：{diag.priorityReason}
                        </p>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </section>

          <button
            type="button"
            onClick={() => setStep(3)}
            className="w-full rounded-xl bg-amber-500 py-2.5 text-sm font-bold text-white transition active:scale-95"
          >
            进入下一步：六维措施踩点自检 →
          </button>
        </div>
      )}

      {/* 步骤 ③：六维措施踩点自检 */}
      {step === 3 && (
        <div className="space-y-4">
          {/* 踩点得分率仪表盘 */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/75 p-3.5 dark:border-sky-800/70 dark:bg-sky-950/30">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-sky-900 dark:text-sky-200">
                踩点得分率：{scorePercent}%（已勾选 {checkedCount} / {allMeasurePoints.length} 条）
              </span>
              <span className="text-emerald-700 dark:text-emerald-300">
                必踩核心：{checkedMustHitCount} / {mustHitPoints.length}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-sky-200/70 dark:bg-slate-800">
              <div
                className="h-full bg-emerald-500 transition-all"
                style={{ width: `${scorePercent}%` }}
              />
            </div>
          </div>

          {/* 措施分组列表 */}
          <div className="space-y-3">
            {card.measures.map((group, gIdx) => (
              <div
                key={gIdx}
                className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5"
              >
                <div className="mb-2 text-xs font-bold text-sky-700 dark:text-sky-300">
                  {group.dimension}
                </div>
                <ul className="space-y-2">
                  {group.points.map((pt) => {
                    const checked = Boolean(checkedPointIds[pt.id]);
                    return (
                      <li key={pt.id}>
                        <button
                          type="button"
                          onClick={() =>
                            setCheckedPointIds((prev) => ({ ...prev, [pt.id]: !prev[pt.id] }))
                          }
                          className={`flex w-full items-start gap-2.5 rounded-lg border p-2.5 text-left transition ${
                            checked
                              ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                              : 'border-[var(--border-color)] bg-[var(--bg-page)]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                              checked
                                ? 'border-emerald-500 bg-emerald-500 text-white'
                                : 'border-slate-400 bg-white dark:bg-slate-800'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" />}
                          </span>
                          <div className="flex-1 text-xs leading-relaxed text-[var(--text-main)]">
                            {pt.isMustHit && (
                              <span className="mr-1.5 inline-flex items-center gap-0.5 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                <CheckCircle2 className="h-2.5 w-2.5" />
                                必踩分
                              </span>
                            )}
                            <ClozeTextRenderer
                              text={pt.text}
                              hideMode={hideMode}
                              style={pt.isMustHit ? 'green' : 'default'}
                            />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* 病例专属附加问 */}
          {card.extraQuestions && card.extraQuestions.length > 0 && (
            <section className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]">
              <button
                type="button"
                onClick={() => setExtraOpen((v) => !v)}
                className="flex w-full items-center justify-between px-3.5 py-3 text-left text-xs font-bold text-[var(--text-main)]"
              >
                <span className="flex items-center gap-1.5">
                  <HelpCircle className="h-4 w-4 text-violet-500" />
                  <span>病例专属追问与高分扩展（{card.extraQuestions.length} 问）</span>
                </span>
                {extraOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
              {extraOpen && (
                <div className="space-y-2.5 border-t border-[var(--border-color)] px-3.5 py-3">
                  {card.extraQuestions.map((eq, idx) => (
                    <div key={eq.id} className="rounded-lg bg-[var(--bg-page)] p-3 text-xs leading-relaxed">
                      <div className="font-bold text-violet-700 dark:text-violet-300">
                        追问 {idx + 1}：{eq.question}
                      </div>
                      <div className="mt-1.5 text-[var(--text-main)]">
                        <ClozeTextRenderer text={eq.answer} hideMode={hideMode} style="blue" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {card.warnings && <WarningSection warnings={card.warnings} hideMode={hideMode} />}

          {card.relatedConceptIds && card.relatedConceptIds.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {card.relatedConceptIds.map((cid) => {
                const target = cardById[cid];
                return (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => onNavigateCard(cid)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-800 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>精讲卡：{target ? target.title : cid}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
