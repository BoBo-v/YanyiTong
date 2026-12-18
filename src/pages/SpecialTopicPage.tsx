import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowLeft, BedDouble, ChevronRight, Hash, Siren } from 'lucide-react';
import { ClozeTextRenderer } from '../components/ClozeTextRenderer';
import { getAllMetrics, getAllWarnings } from '../data/packs';
import type { KnowledgeCard, SubjectId } from '../types/knowledge';
import { SUBJECT_META } from '../utils/subjects';
import type { SpecialTopicId } from '../utils/types_ui';

interface SpecialTopicPageProps {
  topic: SpecialTopicId;
  hideMode: boolean;
  cards: KnowledgeCard[];
  onBack: () => void;
  onSelectCard: (cardId: string) => void;
}

const TOPIC_HEADER: Record<
  SpecialTopicId,
  { title: string; subtitle: string; icon: typeof AlertTriangle; badgeCls: string }
> = {
  warnings: {
    title: '全库禁忌红榜',
    subtitle: '自动汇总三科全部禁忌红线与失分陷阱，考前必扫一遍',
    icon: AlertTriangle,
    badgeCls: 'text-rose-600 dark:text-rose-400',
  },
  metrics: {
    title: '必背数值与公式总表',
    subtitle: '自动汇总全库高频数值、计算公式与临界值，支持挖空默背',
    icon: Hash,
    badgeCls: 'text-sky-600 dark:text-sky-400',
  },
  positions: {
    title: '临床卧位大全',
    subtitle: '聚合 308 护理全部涉及体位安置、角度与适应证的卡片',
    icon: BedDouble,
    badgeCls: 'text-emerald-600 dark:text-emerald-400',
  },
  emergency: {
    title: '急救首选措施速览',
    subtitle: '聚合临床与病例中“首要措施 / 首选药物 / 现场急救”高频考点',
    icon: Siren,
    badgeCls: 'text-amber-600 dark:text-amber-400',
  },
};

export function SpecialTopicPage({
  topic,
  hideMode,
  cards,
  onBack,
  onSelectCard,
}: SpecialTopicPageProps) {
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [onlyCritical, setOnlyCritical] = useState(false);

  const allWarnings = useMemo(() => getAllWarnings(cards), [cards]);
  const allMetrics = useMemo(() => getAllMetrics(cards), [cards]);

  const filteredWarnings = useMemo(() => {
    return allWarnings.filter((item) => {
      if (subjectFilter !== 'all' && item.subject !== subjectFilter) return false;
      if (onlyCritical && item.warning.severity !== 'critical') return false;
      return true;
    });
  }, [allWarnings, onlyCritical, subjectFilter]);

  const filteredMetrics = useMemo(() => {
    return allMetrics.filter((item) => {
      if (subjectFilter !== 'all' && item.subject !== subjectFilter) return false;
      return true;
    });
  }, [allMetrics, subjectFilter]);

  const positionCards = useMemo(
    () => cards.filter((c) => c.tags.includes('临床卧位')),
    [cards],
  );

  const emergencyCards = useMemo(
    () => cards.filter((c) => c.tags.includes('急救首选')),
    [cards],
  );

  const meta = TOPIC_HEADER[topic];
  const Icon = meta.icon;

  return (
    <div className="space-y-4 pb-6">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-bold text-[var(--text-main)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>返回今日</span>
        </button>
        <span className="text-xs font-semibold text-[var(--text-muted)]">
          {hideMode ? '挖空默背中（点击遮罩揭晓）' : '阅读模式'}
        </span>
      </div>

      <header className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4">
        <div className={`flex items-center gap-2 text-base font-extrabold ${meta.badgeCls}`}>
          <Icon className="h-5 w-5" />
          <span>{meta.title}</span>
        </div>
        <p className="mt-1 text-xs text-[var(--text-muted)]">{meta.subtitle}</p>
      </header>

      {(topic === 'warnings' || topic === 'metrics') && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: '全部' },
                { id: 'nursing_308', label: '308 护理' },
                { id: 'politics_101', label: '101 政治' },
                { id: 'english_201', label: '201 英语' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSubjectFilter(f.id)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                  subjectFilter === f.id
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {topic === 'warnings' && (
            <button
              type="button"
              onClick={() => setOnlyCritical((v) => !v)}
              className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                onlyCritical
                  ? 'border-rose-500 bg-rose-600 text-white'
                  : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)]'
              }`}
            >
              仅看绝对红线
            </button>
          )}
        </div>
      )}

      {topic === 'warnings' && (
        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-[var(--text-muted)]">
            共 {filteredWarnings.length} 条警示
          </div>
          {filteredWarnings.map((item) => {
            const isCritical = item.warning.severity === 'critical';
            const subj = SUBJECT_META[item.subject];
            return (
              <div
                key={`${item.cardId}-${item.warning.id}`}
                className="rounded-xl border border-rose-200 border-l-4 border-l-rose-600 bg-[var(--bg-card)] p-3.5 dark:border-rose-900/70"
              >
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        isCritical
                          ? 'bg-rose-600 text-white'
                          : 'bg-amber-500/20 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
                      }`}
                    >
                      {isCritical ? '绝对红线' : '易错提醒'}
                    </span>
                    <span className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${subj.badgeClass}`}>
                      {subj.shortLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectCard(item.cardId)}
                    className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-sky-600 dark:text-sky-400"
                  >
                    <span>看原卡</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-main)]">
                  <ClozeTextRenderer text={item.warning.text} hideMode={hideMode} style="red" />
                </p>
                {item.warning.reason && (
                  <p className="mt-1 text-xs text-rose-700/90 dark:text-rose-300/80">
                    原因：{item.warning.reason}
                  </p>
                )}
                <div className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                  出处：{item.cardTitle}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {topic === 'metrics' && (
        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-[var(--text-muted)]">
            共 {filteredMetrics.length} 条数值与公式
          </div>
          {filteredMetrics.map((item) => {
            const subj = SUBJECT_META[item.subject];
            return (
              <div
                key={`${item.cardId}-${item.metric.id}`}
                className="rounded-xl border border-sky-200 bg-[var(--bg-card)] p-3.5 dark:border-sky-900/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${subj.badgeClass}`}>
                    {subj.shortLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectCard(item.cardId)}
                    className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-sky-600 dark:text-sky-400"
                  >
                    <span>{item.cardTitle}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="mt-1.5 text-xs font-bold text-[var(--text-muted)]">
                  {item.metric.name}
                </div>
                <div className="mt-1 text-sm font-extrabold text-sky-900 dark:text-sky-200">
                  <ClozeTextRenderer text={item.metric.value} hideMode={hideMode} style="blue" />
                </div>
                {item.metric.context && (
                  <p className="mt-1 text-[11px] text-[var(--text-muted)]">{item.metric.context}</p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {(topic === 'positions' || topic === 'emergency') && (
        <div className="space-y-3">
          {(topic === 'positions' ? positionCards : emergencyCards).map((card) => (
            <div
              key={card.id}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                    {card.subCategory}
                  </div>
                  <h3 className="text-sm font-bold text-[var(--text-main)]">{card.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCard(card.id)}
                  className="inline-flex shrink-0 items-center gap-0.5 rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700 dark:bg-sky-950/50 dark:text-sky-300"
                >
                  <span>详情</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
              {card.cardType === 'concept' && (
                <div className="mt-2 space-y-1.5">
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                    {card.plainSummary}
                  </p>
                  {card.keyPoints
                    .filter((kp) =>
                      topic === 'positions'
                        ? kp.label.includes('卧') ||
                          kp.label.includes('体位') ||
                          kp.content.includes('卧位') ||
                          kp.content.includes('抬高')
                        : kp.label.includes('急救') ||
                          kp.label.includes('首选') ||
                          kp.content.includes('首选') ||
                          kp.content.includes('首要'),
                    )
                    .slice(0, 2)
                    .map((kp) => (
                      <div
                        key={kp.id}
                        className="rounded-lg bg-[var(--bg-page)] p-2 text-xs leading-relaxed"
                      >
                        <strong className="mr-1 text-emerald-700 dark:text-emerald-300">
                          {kp.label}：
                        </strong>
                        <ClozeTextRenderer
                          text={kp.content}
                          hideMode={hideMode}
                          style={kp.style}
                        />
                      </div>
                    ))}
                </div>
              )}
              {card.cardType === 'nursing_case' && (
                <p className="mt-1.5 text-xs text-amber-700 dark:text-amber-300">
                  病例实战：{card.clinicalDiagnosis.name.replace(/\{\{|\}\}/g, '')}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
