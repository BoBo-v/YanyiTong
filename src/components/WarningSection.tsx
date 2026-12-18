import { AlertTriangle } from 'lucide-react';
import type { WarningItem } from '../types/knowledge';
import { ClozeTextRenderer } from './ClozeTextRenderer';

interface WarningSectionProps {
  warnings: WarningItem[];
  hideMode: boolean;
  title?: string;
}

export function WarningSection({
  warnings,
  hideMode,
  title = '禁忌红线与易错警示（常驻置顶）',
}: WarningSectionProps) {
  if (!warnings || warnings.length === 0) return null;

  return (
    <section className="rounded-xl border border-rose-200 border-l-4 border-l-rose-600 bg-rose-50/85 p-3.5 dark:border-rose-900/70 dark:border-l-rose-500 dark:bg-rose-950/35">
      <div className="mb-2.5 flex items-center gap-2 text-sm font-bold text-rose-800 dark:text-rose-300">
        <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
        <span>{title}</span>
      </div>
      <ul className="space-y-2.5">
        {warnings.map((w) => {
          const isCritical = w.severity === 'critical';
          return (
            <li
              key={w.id}
              className="rounded-lg bg-white/80 p-2.5 text-sm leading-relaxed shadow-xs dark:bg-slate-900/70"
            >
              <div className="flex items-start gap-2">
                <span
                  className={`mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-[11px] font-bold ${
                    isCritical
                      ? 'bg-rose-600 text-white dark:bg-rose-600'
                      : 'bg-amber-500/20 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
                  }`}
                >
                  {isCritical ? '绝对红线' : '易错提醒'}
                </span>
                <div className="flex-1 text-slate-800 dark:text-slate-100">
                  <ClozeTextRenderer text={w.text} hideMode={hideMode} style="red" />
                </div>
              </div>
              {w.reason && (
                <p className="mt-1.5 pl-1 text-xs leading-relaxed text-rose-700/90 dark:text-rose-300/85">
                  机制/后果：{w.reason}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
