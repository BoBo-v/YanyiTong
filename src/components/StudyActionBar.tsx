import { useState } from 'react';
import { Check, NotebookPen, Star } from 'lucide-react';
import type { MasteryLevel, SubjectId, UserCardProgress } from '../types/knowledge';

interface StudyActionBarProps {
  cardId: string;
  subject: SubjectId;
  progress?: UserCardProgress;
  onReview: (mastery: MasteryLevel) => Promise<UserCardProgress>;
  onToggleBookmark: () => Promise<boolean>;
  onSaveNote: (note: string) => Promise<void>;
  onAfterReview?: (mastery: MasteryLevel) => void;
}

const MASTERY_OPTIONS: {
  level: MasteryLevel;
  label: string;
  hint: string;
  btnClass: string;
  activeRing: string;
}[] = [
  {
    level: 1,
    label: '陌生',
    hint: '2小时后重现',
    btnClass:
      'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
    activeRing: 'ring-2 ring-rose-500 bg-rose-100 dark:bg-rose-900/60',
  },
  {
    level: 2,
    label: '模糊',
    hint: '明天复习',
    btnClass:
      'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
    activeRing: 'ring-2 ring-amber-500 bg-amber-100 dark:bg-amber-900/60',
  },
  {
    level: 3,
    label: '秒懂',
    hint: '拉长间隔',
    btnClass:
      'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
    activeRing: 'ring-2 ring-emerald-500 bg-emerald-100 dark:bg-emerald-900/60',
  },
];

export function StudyActionBar({
  cardId,
  progress,
  onReview,
  onToggleBookmark,
  onSaveNote,
  onAfterReview,
}: StudyActionBarProps) {
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState(progress?.userNote ?? '');
  const [toast, setToast] = useState<string | null>(null);
  const [noteSaved, setNoteSaved] = useState(false);

  const syncKey = `${cardId}-${progress?.userNote ?? ''}`;
  const [prevSyncKey, setPrevSyncKey] = useState(syncKey);
  if (prevSyncKey !== syncKey) {
    setPrevSyncKey(syncKey);
    setNoteDraft(progress?.userNote ?? '');
    if (!prevSyncKey.startsWith(`${cardId}-`)) {
      setNoteOpen(false);
      setNoteSaved(false);
    }
  }

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2200);
  };

  const handleReviewClick = async (level: MasteryLevel) => {
    const updated = await onReview(level);
    const labelMap: Record<number, string> = {
      1: '已标记「陌生」，2 小时后为你再次推送',
      2: '已标记「模糊」，明天安排巩固复习',
      3: `已标记「秒懂」，累计复习 ${updated.reviewCount} 次`,
    };
    showToast(labelMap[level] ?? '已更新复习状态');
    onAfterReview?.(level);
  };

  const handleBookmarkClick = async () => {
    const next = await onToggleBookmark();
    showToast(next ? '已加入收藏夹' : '已取消收藏');
  };

  const handleSaveNote = async () => {
    await onSaveNote(noteDraft);
    setNoteSaved(true);
    showToast('补充口诀/笔记已保存至本地');
    window.setTimeout(() => setNoteSaved(false), 1800);
  };

  const isBookmarked = progress?.bookmarked ?? false;

  return (
    <div className="space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5 shadow-sm">
      {toast && (
        <div className="rounded-lg bg-slate-900 px-3 py-2 text-center text-xs font-medium text-white shadow dark:bg-slate-100 dark:text-slate-900">
          {toast}
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[var(--text-muted)]">
          掌握度打卡 {progress?.reviewCount ? `· 已学 ${progress.reviewCount} 次` : '· 尚未打卡'}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setNoteOpen((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
              noteOpen || progress?.userNote
                ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                : 'border-[var(--border-color)] text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            <NotebookPen className="h-3.5 w-3.5" />
            <span>{progress?.userNote ? '笔记(已写)' : '补充笔记'}</span>
          </button>
          <button
            type="button"
            onClick={handleBookmarkClick}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
              isBookmarked
                ? 'border-amber-400 bg-amber-100 text-amber-800 dark:border-amber-600 dark:bg-amber-900/50 dark:text-amber-200'
                : 'border-[var(--border-color)] text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            <Star className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
            <span>{isBookmarked ? '已收藏' : '收藏'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {MASTERY_OPTIONS.map((opt) => {
          const isActive = progress?.mastery === opt.level;
          return (
            <button
              key={opt.level}
              type="button"
              onClick={() => handleReviewClick(opt.level)}
              className={`flex flex-col items-center rounded-xl border px-2 py-2.5 transition active:scale-95 ${
                opt.btnClass
              } ${isActive ? opt.activeRing : ''}`}
            >
              <span className="text-sm font-bold">{opt.label}</span>
              <span className="mt-0.5 text-[11px] opacity-80">{opt.hint}</span>
            </button>
          );
        })}
      </div>

      {noteOpen && (
        <div className="space-y-2 border-t border-[var(--border-color)] pt-2.5">
          <textarea
            rows={3}
            value={noteDraft}
            onChange={(e) => setNoteDraft(e.target.value)}
            onBlur={handleSaveNote}
            placeholder="写下你的专属记忆口诀、真题易错点或联想提示（离线存本地）..."
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-2.5 text-sm text-[var(--text-main)] outline-none focus:border-sky-500"
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSaveNote}
              className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700 active:scale-95"
            >
              <Check className="h-3.5 w-3.5" />
              <span>{noteSaved ? '已保存' : '保存笔记'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
