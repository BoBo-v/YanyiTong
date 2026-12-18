import { useMemo, useState } from 'react';
import { Check, Copy, Eye, EyeOff, PenLine, RefreshCw, Sparkles } from 'lucide-react';
import type { EnglishTemplateCard, TemplateSegment } from '../../types/knowledge';
import { copyTextToClipboard } from '../../utils/clipboard';
import { WarningSection } from '../WarningSection';

interface EnglishEssayStudioViewProps {
  card: EnglishTemplateCard;
  hideMode: boolean;
}

export function EnglishEssayStudioView({ card, hideMode }: EnglishEssayStudioViewProps) {
  const [studioMode, setStudioMode] = useState<'builder' | 'blind'>('builder');
  const [slotValues, setSlotValues] = useState<Record<string, string>>({});
  const [activeSlotId, setActiveSlotId] = useState<string | null>(null);
  const [upgradeIndexMap, setUpgradeIndexMap] = useState<Record<string, number>>({});
  const [revealedParagraphs, setRevealedParagraphs] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [prevCardId, setPrevCardId] = useState(card.id);
  if (prevCardId !== card.id) {
    setPrevCardId(card.id);
    setSlotValues({});
    setActiveSlotId(null);
    setUpgradeIndexMap({});
    setRevealedParagraphs({});
    setCopied(false);
  }

  const getUpgradeIndex = (key: string, choicesLength: number): number => {
    const defaultIdx = choicesLength > 1 ? 1 : 0;
    return upgradeIndexMap[key] ?? defaultIdx;
  };

  const getSegmentText = (seg: TemplateSegment, key: string): string => {
    if (seg.kind === 'text') return seg.text;
    if (seg.kind === 'slot') return slotValues[seg.slotId] ?? seg.defaultValue;
    const choices = [seg.basicWord, ...seg.upgrades];
    const idx = getUpgradeIndex(key, choices.length);
    return choices[idx % choices.length];
  };

  const fullEssayText = useMemo(() => {
    const parts: string[] = [];
    if (card.formatHeader) parts.push(card.formatHeader);
    for (const para of card.paragraphs) {
      const line = para.segments
        .map((seg, sIdx) => getSegmentText(seg, `${para.id}-${sIdx}`))
        .join('');
      parts.push(line);
    }
    if (card.formatFooter) parts.push(card.formatFooter);
    return parts.join('\n\n');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card, slotValues, upgradeIndexMap]);

  const wordCount = useMemo(() => {
    const cleaned = fullEssayText.replace(/[^A-Za-z0-9'-]+/g, ' ').trim();
    if (!cleaned) return 0;
    return cleaned.split(/\s+/).length;
  }, [fullEssayText]);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(fullEssayText);
    setCopied(ok);
    if (ok) {
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const cycleUpgrade = (key: string, totalChoices: number) => {
    const defaultIdx = totalChoices > 1 ? 1 : 0;
    setUpgradeIndexMap((prev) => ({
      ...prev,
      [key]: ((prev[key] ?? defaultIdx) + 1) % totalChoices,
    }));
  };

  return (
    <div className="space-y-4">
      {/* 模式切换与元信息 */}
      <div className="grid grid-cols-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-1">
        <button
          type="button"
          onClick={() => setStudioMode('builder')}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
            studioMode === 'builder'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-[var(--text-muted)]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>交互拼装模式</span>
        </button>
        <button
          type="button"
          onClick={() => setStudioMode('blind')}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
            studioMode === 'blind'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'text-[var(--text-muted)]'
          }`}
        >
          <PenLine className="h-3.5 w-3.5" />
          <span>考场盲写模式</span>
        </button>
      </div>

      {/* 适用场景 & 用时词数提示 */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5 text-xs dark:border-indigo-800/60 dark:bg-indigo-950/30">
        <div className="flex flex-wrap items-center gap-1.5">
          {card.applicableScenarios.map((sc) => (
            <span
              key={sc}
              className="rounded-md bg-white/80 px-2 py-0.5 font-semibold text-indigo-800 dark:bg-slate-900/70 dark:text-indigo-200"
            >
              {sc}
            </span>
          ))}
        </div>
        <div className="font-semibold text-indigo-700 dark:text-indigo-300">
          {card.targetWordCount ? `建议 ${card.targetWordCount}` : ''}
          {card.recommendedMinutes ? ` · ${card.recommendedMinutes} min` : ''}
        </div>
      </div>

      {studioMode === 'builder' ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>点击蓝色槽位可填语料；点击紫色词可轮换高分替换词</span>
            <span className="font-bold text-indigo-600 dark:text-indigo-300">
              当前约 {wordCount} 词
            </span>
          </div>

          <div className="space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4">
            {card.formatHeader && (
              <div className="font-mono text-sm font-bold text-[var(--text-main)]">
                {card.formatHeader}
              </div>
            )}

            {card.paragraphs.map((para) => {
              const activeSeg = para.segments.find(
                (s): s is Extract<TemplateSegment, { kind: 'slot' }> =>
                  s.kind === 'slot' && s.slotId === activeSlotId,
              );

              return (
                <div
                  key={para.id}
                  className="space-y-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3"
                >
                  <div className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                    {para.roleLabel}
                  </div>
                  <p className="text-sm leading-8 text-[var(--text-main)]">
                    {para.segments.map((seg, sIdx) => {
                      const segKey = `${para.id}-${sIdx}`;
                      if (seg.kind === 'text') {
                        return <span key={segKey}>{seg.text}</span>;
                      }
                      if (seg.kind === 'slot') {
                        const val = slotValues[seg.slotId] ?? seg.defaultValue;
                        const isEditing = activeSlotId === seg.slotId;
                        return (
                          <button
                            key={segKey}
                            type="button"
                            onClick={() =>
                              setActiveSlotId((curr) => (curr === seg.slotId ? null : seg.slotId))
                            }
                            className={`mx-1 inline rounded-md border px-1.5 py-0.5 text-left text-xs font-semibold transition ${
                              isEditing
                                ? 'border-sky-500 bg-sky-500 text-white'
                                : 'border-sky-300 bg-sky-100/80 text-sky-900 dark:border-sky-700 dark:bg-sky-950/70 dark:text-sky-200'
                            }`}
                          >
                            [{seg.label}] {val}
                          </button>
                        );
                      }

                      const choices = [seg.basicWord, ...seg.upgrades];
                      const currentIdx = getUpgradeIndex(segKey, choices.length);
                      const activeWord = choices[currentIdx % choices.length];
                      const isBasic = currentIdx % choices.length === 0;

                      return (
                        <button
                          key={segKey}
                          type="button"
                          onClick={() => cycleUpgrade(segKey, choices.length)}
                          title={`点击切换高分替换词（${seg.meaning}）`}
                          className={`mx-1 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-bold transition active:scale-95 ${
                            isBasic
                              ? 'border-slate-300 bg-slate-200 text-slate-800 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100'
                              : 'border-violet-400 bg-gradient-to-r from-violet-100 to-fuchsia-100 text-violet-900 shadow-xs dark:border-violet-600 dark:from-violet-950/80 dark:to-fuchsia-950/70 dark:text-violet-200'
                          }`}
                        >
                          <span>{activeWord}</span>
                          <span className="text-[10px] font-normal opacity-75">
                            ({seg.meaning})
                          </span>
                          <RefreshCw className="h-2.5 w-2.5 opacity-70" />
                        </button>
                      );
                    })}
                  </p>

                  {/* 槽位语料编辑器 */}
                  {activeSeg && (
                    <div className="space-y-2 rounded-xl border border-sky-300 bg-[var(--bg-card)] p-2.5 dark:border-sky-700">
                      <div className="flex items-center justify-between text-xs font-bold text-sky-700 dark:text-sky-300">
                        <span>编辑槽位：{activeSeg.label}</span>
                        <button
                          type="button"
                          onClick={() => setActiveSlotId(null)}
                          className="text-[11px] text-[var(--text-muted)]"
                        >
                          收起
                        </button>
                      </div>
                      <input
                        type="text"
                        value={slotValues[activeSeg.slotId] ?? activeSeg.defaultValue}
                        onChange={(e) =>
                          setSlotValues((prev) => ({
                            ...prev,
                            [activeSeg.slotId]: e.target.value,
                          }))
                        }
                        className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1.5 text-xs text-[var(--text-main)] outline-none focus:border-sky-500"
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {activeSeg.suggestions.map((sug) => (
                          <button
                            key={sug}
                            type="button"
                            onClick={() =>
                              setSlotValues((prev) => ({ ...prev, [activeSeg.slotId]: sug }))
                            }
                            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2 py-1 text-[11px] text-[var(--text-main)] hover:border-sky-400"
                          >
                            {sug}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {card.formatFooter && (
              <pre className="whitespace-pre-wrap text-right font-mono text-sm font-bold text-[var(--text-main)]">
                {card.formatFooter}
              </pre>
            )}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-700 active:scale-95"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? '已复制完整英文作文到剪贴板' : '一键复制完整英文作文'}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/35 dark:text-amber-200">
            考场盲写模式：先看中文骨架口述或默写英文，再点击任意段落右下角核对标准模板。
            {card.formatHeader && (
              <span className="mt-1 block font-mono font-bold">
                格式开头提示：{card.formatHeader}
              </span>
            )}
          </div>

          {card.paragraphs.map((para) => {
            const isShown = Boolean(revealedParagraphs[para.id]);
            const renderedEnglish = para.segments
              .map((seg, sIdx) => getSegmentText(seg, `${para.id}-${sIdx}`))
              .join('');

            return (
              <div
                key={para.id}
                className="space-y-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-300">
                    {para.roleLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedParagraphs((prev) => ({ ...prev, [para.id]: !prev[para.id] }))
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1 text-xs font-semibold text-[var(--text-main)]"
                  >
                    {isShown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    <span>{isShown ? '收起英文' : '揭晓英文核对'}</span>
                  </button>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-main)]">
                  <strong>中文骨架：</strong>
                  {para.chineseOutline}
                </p>
                {isShown && (
                  <p className="rounded-lg border border-indigo-200 bg-indigo-50/60 p-3 text-sm leading-relaxed text-[var(--text-main)] dark:border-indigo-800/60 dark:bg-indigo-950/30">
                    {renderedEnglish}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {card.warnings && <WarningSection warnings={card.warnings} hideMode={hideMode} />}
    </div>
  );
}
