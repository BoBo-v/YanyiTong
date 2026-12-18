import { useMemo, useState } from 'react';
import type { HighlightStyle } from '../types/knowledge';

interface ClozeTextRendererProps {
  text: string;
  hideMode: boolean;
  style?: HighlightStyle;
  /** Incrementing this key resets individual blank overrides to match hideMode */
  resetKey?: number;
  className?: string;
}

interface TextSegment {
  kind: 'plain' | 'cloze';
  content: string;
  index: number;
}

const STYLE_BADGE_MAP: Record<HighlightStyle, string> = {
  green:
    'bg-emerald-100/90 text-emerald-900 border-b-2 border-emerald-500 dark:bg-emerald-950/80 dark:text-emerald-200 dark:border-emerald-400',
  blue: 'bg-sky-100/90 text-sky-900 border-b-2 border-sky-500 dark:bg-sky-950/80 dark:text-sky-200 dark:border-sky-400',
  red: 'bg-rose-100/90 text-rose-900 border-b-2 border-rose-500 dark:bg-rose-950/80 dark:text-rose-200 dark:border-rose-400',
  amber:
    'bg-amber-100/90 text-amber-900 border-b-2 border-amber-500 dark:bg-amber-950/80 dark:text-amber-200 dark:border-amber-400',
  default:
    'bg-slate-200/80 text-slate-900 border-b-2 border-slate-500 dark:bg-slate-700/80 dark:text-slate-100 dark:border-slate-400',
};

function parseClozeSegments(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let cursor = 0;
  let clozeIdx = 0;

  while (cursor < input.length) {
    const start = input.indexOf('{{', cursor);
    if (start === -1) {
      segments.push({ kind: 'plain', content: input.slice(cursor), index: -1 });
      break;
    }
    if (start > cursor) {
      segments.push({ kind: 'plain', content: input.slice(cursor, start), index: -1 });
    }
    const end = input.indexOf('}}', start + 2);
    if (end === -1) {
      segments.push({ kind: 'plain', content: input.slice(start), index: -1 });
      break;
    }
    segments.push({
      kind: 'cloze',
      content: input.slice(start + 2, end),
      index: clozeIdx,
    });
    clozeIdx += 1;
    cursor = end + 2;
  }

  return segments;
}

export function ClozeTextRenderer({
  text,
  hideMode,
  style = 'default',
  resetKey = 0,
  className = '',
}: ClozeTextRendererProps) {
  const [toggledMap, setToggledMap] = useState<Record<number, boolean>>({});
  const resetSignature = `${hideMode}-${resetKey}-${text}`;
  const [prevSignature, setPrevSignature] = useState(resetSignature);

  if (prevSignature !== resetSignature) {
    setPrevSignature(resetSignature);
    setToggledMap({});
  }

  const segments = useMemo(() => parseClozeSegments(text), [text]);

  const toggleBlank = (idx: number) => {
    setToggledMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <span className={className}>
      {segments.map((seg, i) => {
        if (seg.kind === 'plain') {
          return <span key={`p-${i}`}>{seg.content}</span>;
        }

        const isHidden = hideMode ? !toggledMap[seg.index] : Boolean(toggledMap[seg.index]);

        if (isHidden) {
          const placeholderWidth = Math.min(Math.max(seg.content.length, 3), 12);
          return (
            <button
              key={`c-${seg.index}`}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleBlank(seg.index);
              }}
              title="点击揭晓答案"
              style={{ minWidth: `${placeholderWidth * 0.65}rem` }}
              className="mx-0.5 inline-flex items-center justify-center rounded-md border border-dashed border-amber-500/80 bg-amber-100/70 px-2 py-0.5 text-xs font-semibold text-amber-800 transition active:scale-95 dark:border-amber-400/70 dark:bg-amber-950/60 dark:text-amber-300"
            >
              点击揭晓
            </button>
          );
        }

        return (
          <button
            key={`c-${seg.index}`}
            type="button"
            onClick={(e) => {
              if (!hideMode) return;
              e.stopPropagation();
              toggleBlank(seg.index);
            }}
            title={hideMode ? '点击重新遮住' : undefined}
            className={`mx-0.5 inline rounded px-1 py-0.5 font-semibold transition ${STYLE_BADGE_MAP[style]} ${
              hideMode ? 'cursor-pointer active:opacity-75' : 'cursor-default'
            }`}
          >
            {seg.content}
          </button>
        );
      })}
    </span>
  );
}
