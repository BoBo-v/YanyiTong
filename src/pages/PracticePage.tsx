import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calculator,
  CheckCircle2,
  ChevronRight,
  PenTool,
  Radar,
  Shuffle,
  Stethoscope,
  Swords,
} from 'lucide-react';
import { NursingFormulaLab } from '../components/workshops/NursingFormulaLab';
import { PoliticsWorkshop } from '../components/workshops/PoliticsWorkshop';
import { englishPack, getAllCompareCards, nursingPack } from '../data/packs';
import type {
  EnglishTemplateCard,
  NursingCaseCard,
  SubjectId,
  UserCardProgress,
} from '../types/knowledge';
import { SUBJECT_META } from '../utils/subjects';
import type { PracticeWorkshopId } from '../utils/types_ui';

interface PracticePageProps {
  workshop: PracticeWorkshopId;
  hideMode: boolean;
  progressMap: Record<string, UserCardProgress>;
  onChangeWorkshop: (ws: PracticeWorkshopId) => void;
  onSelectCard: (cardId: string, options?: { compareMode?: 'table' | 'pk' }) => void;
  onWrongAttempt: (cardId: string, subject: SubjectId) => Promise<unknown>;
}

const UPGRADE_FLASHCARDS = [
  {
    basic: 'important（重要的）',
    upgrades: 'vital · crucial · indispensable · of paramount significance · play a pivotal role in',
  },
  {
    basic: 'think / believe（认为）',
    upgrades: 'maintain · contend · hold the view that · be firmly convinced that',
  },
  {
    basic: 'increase / grow（增长）',
    upgrades: 'soar · surge · mount · witness a steady rise / dramatic growth',
  },
  {
    basic: 'good / beneficial（有益的）',
    upgrades: 'rewarding · constructive · conducive to · yield tremendous benefits',
  },
  {
    basic: 'bad / harmful（有害的）',
    upgrades: 'detrimental · adverse · alarming · pose a serious threat to',
  },
  {
    basic: 'solve / deal with（解决）',
    upgrades: 'address · tackle · cope with · alleviate · take effective measures to',
  },
];

export function PracticePage({
  workshop,
  hideMode,
  progressMap,
  onChangeWorkshop,
  onSelectCard,
  onWrongAttempt,
}: PracticePageProps) {
  const [pkFilter, setPkFilter] = useState<'all' | 'nursing_308' | 'politics_101'>('all');
  const [flippedVocabIdx, setFlippedVocabIdx] = useState<Record<number, boolean>>({});

  const allCompares = useMemo(() => getAllCompareCards(), []);
  const filteredCompares = useMemo(() => {
    if (pkFilter === 'all') return allCompares;
    return allCompares.filter((c) => c.subject === pkFilter);
  }, [allCompares, pkFilter]);

  const caseCards = useMemo(
    () =>
      nursingPack.cards.filter((c): c is NursingCaseCard => c.cardType === 'nursing_case'),
    [],
  );

  const templateCards = useMemo(
    () =>
      englishPack.cards.filter(
        (c): c is EnglishTemplateCard => c.cardType === 'english_template',
      ),
    [],
  );

  const handleRandomPk = () => {
    if (filteredCompares.length === 0) return;
    const pick = filteredCompares[Math.floor(Math.random() * filteredCompares.length)];
    onSelectCard(pick.id, { compareMode: 'pk' });
  };

  if (workshop !== 'menu') {
    return (
      <div className="space-y-4 pb-6">
        <button
          type="button"
          onClick={() => onChangeWorkshop('menu')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-bold text-[var(--text-main)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>返回互动练大厅</span>
        </button>

        {workshop === 'pk_hall' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-violet-200 bg-violet-50/75 p-3.5 dark:border-violet-800/60 dark:bg-violet-950/30">
              <div>
                <div className="text-sm font-extrabold text-[var(--text-main)]">
                  易混辨析 PK 台大厅（{allCompares.length} 组）
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  点选直接开打分拣 PK，答错自动收录易错本
                </div>
              </div>
              <button
                type="button"
                onClick={handleRandomPk}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-violet-600 px-3 py-2 text-xs font-bold text-white transition active:scale-95"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>随机抽一组</span>
              </button>
            </div>

            <div className="flex gap-1.5">
              {(
                [
                  { id: 'all', label: `全部 (${allCompares.length})` },
                  { id: 'nursing_308', label: '308 护理 (22)' },
                  { id: 'politics_101', label: '101 政治 (7)' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPkFilter(f.id)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    pkFilter === f.id
                      ? 'bg-violet-600 text-white'
                      : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <ul className="space-y-2">
              {filteredCompares.map((cmp) => {
                const subj = SUBJECT_META[cmp.subject];
                return (
                  <li key={cmp.id}>
                    <button
                      type="button"
                      onClick={() => onSelectCard(cmp.id, { compareMode: 'pk' })}
                      className="flex w-full items-center justify-between gap-2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5 text-left transition hover:border-violet-400 active:scale-[0.99]"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${subj.badgeClass}`}>
                            {subj.shortLabel}
                          </span>
                          <span className="text-[11px] text-[var(--text-muted)]">
                            {cmp.pkItems.length} 题 PK
                          </span>
                        </div>
                        <div className="text-sm font-bold text-[var(--text-main)]">{cmp.title}</div>
                      </div>
                      <Swords className="h-4 w-4 shrink-0 text-violet-500" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {workshop === 'case_hall' && (
          <div className="space-y-3">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/75 p-3.5 dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="text-sm font-extrabold text-[var(--text-main)]">
                308 病例侦探三步闯关大厅（{caseCards.length} 题）
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                全真还原内外科高频大题：划线索 → 排首优 → 措施踩点自检
              </div>
            </div>

            <ul className="space-y-2.5">
              {caseCards.map((cs) => {
                const prog = progressMap[cs.id];
                const mastered = prog?.mastery === 3;
                return (
                  <li key={cs.id}>
                    <button
                      type="button"
                      onClick={() => onSelectCard(cs.id)}
                      className="flex w-full items-center justify-between gap-2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5 text-left transition hover:border-amber-400 active:scale-[0.99]"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                            {cs.system}
                          </span>
                          {mastered ? (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                              <CheckCircle2 className="h-3 w-3" />
                              已掌握
                            </span>
                          ) : prog ? (
                            <span className="text-[10px] font-semibold text-sky-600 dark:text-sky-400">
                              已学 {prog.reviewCount} 次
                            </span>
                          ) : (
                            <span className="text-[10px] text-[var(--text-muted)]">未开始</span>
                          )}
                        </div>
                        <div className="text-sm font-bold text-[var(--text-main)]">{cs.title}</div>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {workshop === 'formula_lab' && <NursingFormulaLab />}

        {workshop === 'politics_workshop' && (
          <PoliticsWorkshop
            hideMode={hideMode}
            onSelectCard={(id) => onSelectCard(id)}
            onWrongAttempt={onWrongAttempt}
          />
        )}

        {workshop === 'english_studio' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/75 p-3.5 dark:border-indigo-800/60 dark:bg-indigo-950/30">
              <div className="text-sm font-extrabold text-[var(--text-main)]">
                201 英语作文交互拼装工坊（4 套模板 + 6 类高亮替换词）
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                点击任意模板进入「交互拼装 / 考场盲写」双模式工作台
              </div>
            </div>

            <div className="space-y-2">
              {templateCards.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => onSelectCard(tpl.id)}
                  className="flex w-full items-center justify-between gap-2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5 text-left transition hover:border-indigo-400 active:scale-[0.99]"
                >
                  <div>
                    <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                      {tpl.applicableScenarios.join(' · ')}
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[var(--text-main)]">{tpl.title}</div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </button>
              ))}
            </div>

            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--text-muted)]">
                  6 大类高分替换词翻卡自测（点击翻面）
                </span>
                <button
                  type="button"
                  onClick={() => onSelectCard('yy-04')}
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400"
                >
                  看总表卡 →
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {UPGRADE_FLASHCARDS.map((item, idx) => {
                  const flipped = Boolean(flippedVocabIdx[idx]);
                  return (
                    <button
                      key={item.basic}
                      type="button"
                      onClick={() =>
                        setFlippedVocabIdx((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className={`rounded-xl border p-3 text-left transition active:scale-[0.98] ${
                        flipped
                          ? 'border-indigo-400 bg-indigo-50/80 dark:border-indigo-700 dark:bg-indigo-950/40'
                          : 'border-[var(--border-color)] bg-[var(--bg-card)]'
                      }`}
                    >
                      <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                        {flipped ? '高分升级替换词（点击翻回）' : '基础普通词（点击揭晓替换）'}
                      </div>
                      <div className="mt-1 text-sm font-bold text-[var(--text-main)]">
                        {flipped ? item.upgrades : item.basic}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3 pb-6">
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4">
        <h2 className="text-base font-extrabold text-[var(--text-main)]">五大互动训练工坊</h2>
        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
          从“被动看书”切换为“主动检索与动手拆题”，考前冲刺提分利器
        </p>
      </div>

      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => onChangeWorkshop('pk_hall')}
          className="flex w-full items-center justify-between rounded-2xl border border-violet-200 bg-violet-50/75 p-4 text-left transition active:scale-[0.99] dark:border-violet-800/60 dark:bg-violet-950/30"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-white">
              <Swords className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-[var(--text-main)]">
                易混辨析 PK 台大厅
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                全部 {allCompares.length} 组（护理 22 + 政治 7）· 支持键盘与随机 PK
              </div>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-violet-600" />
        </button>

        <button
          type="button"
          onClick={() => onChangeWorkshop('case_hall')}
          className="flex w-full items-center justify-between rounded-2xl border border-amber-200 bg-amber-50/75 p-4 text-left transition active:scale-[0.99] dark:border-amber-800/60 dark:bg-amber-950/30"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-white">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-[var(--text-main)]">
                308 病例侦探大厅
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                {caseCards.length} 道内外科高频大题 · 划线索 / 排首优 / 措施踩点
              </div>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-amber-600" />
        </button>

        <button
          type="button"
          onClick={() => onChangeWorkshop('formula_lab')}
          className="flex w-full items-center justify-between rounded-2xl border border-sky-200 bg-sky-50/75 p-4 text-left transition active:scale-[0.99] dark:border-sky-800/60 dark:bg-sky-950/30"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-600 text-white">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-[var(--text-main)]">
                308 护理公式速算实验室
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                吸氧浓度 / 输液滴速 / 休克指数 / 烧伤 24h 补液随机刷题
              </div>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-sky-600" />
        </button>

        <button
          type="button"
          onClick={() => onChangeWorkshop('politics_workshop')}
          className="flex w-full items-center justify-between rounded-2xl border border-rose-200 bg-rose-50/75 p-4 text-left transition active:scale-[0.99] dark:border-rose-800/60 dark:bg-rose-950/30"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-600 text-white">
              <Radar className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-[var(--text-main)]">
                政治信号词雷达 & 史纲时间轴
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                第 34 题看词 4 选 1 速配 + 1840–1978 重大节点联动
              </div>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-rose-600" />
        </button>

        <button
          type="button"
          onClick={() => onChangeWorkshop('english_studio')}
          className="flex w-full items-center justify-between rounded-2xl border border-indigo-200 bg-indigo-50/75 p-4 text-left transition active:scale-[0.99] dark:border-indigo-800/60 dark:bg-indigo-950/30"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <PenTool className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-[var(--text-main)]">
                英语作文交互拼装工坊
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                4 套大小作文模板 + 6 类高分替换词翻卡自测
              </div>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-indigo-600" />
        </button>
      </div>
    </div>
  );
}
