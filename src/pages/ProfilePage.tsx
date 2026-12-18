import { useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  Flame,
  Plus,
  ShieldCheck,
  Star,
  Upload,
  X,
} from 'lucide-react';
import { copyTextToClipboard } from '../utils/clipboard';
import type {
  ConceptCard,
  KnowledgeCard,
  LocalBackupPayload,
  SubjectId,
  UserCardProgress,
} from '../types/knowledge';
import { SUBJECT_META } from '../utils/subjects';

interface ProfilePageProps {
  cards: KnowledgeCard[];
  customCards: KnowledgeCard[];
  cardById: Record<string, KnowledgeCard>;
  progressMap: Record<string, UserCardProgress>;
  weakRecords: UserCardProgress[];
  onSelectCard: (cardId: string) => void;
  onAddCustomCard: (card: KnowledgeCard) => Promise<void>;
  onExportBackup: () => Promise<LocalBackupPayload>;
  onImportBackup: (
    payload: LocalBackupPayload,
  ) => Promise<{ progressCount: number; customCardCount: number }>;
  initialFocus?: 'weak' | 'bookmarks' | null;
}

export function ProfilePage({
  cards,
  customCards,
  cardById,
  progressMap,
  weakRecords,
  onSelectCard,
  onAddCustomCard,
  onExportBackup,
  onImportBackup,
  initialFocus = null,
}: ProfilePageProps) {
  const [listTab, setListTab] = useState<'weak' | 'bookmarks' | 'custom'>(
    initialFocus === 'bookmarks' ? 'bookmarks' : 'weak',
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [backupMsg, setBackupMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [textBackupOpen, setTextBackupOpen] = useState(false);
  const [backupTextDraft, setBackupTextDraft] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Custom card form state
  const [cSubject, setCSubject] = useState<SubjectId>('nursing_308');
  const [cSubCat, setCSubCat] = useState('个人笔记·高频补充');
  const [cTitle, setCTitle] = useState('');
  const [cSummary, setCSummary] = useState('');
  const [cContent, setCContent] = useState('');
  const [cMnemonic, setCMnemonic] = useState('');
  const [cWarning, setCWarning] = useState('');

  const allProgress = useMemo(() => Object.values(progressMap), [progressMap]);
  const masteredCount = useMemo(
    () => allProgress.filter((p) => p.mastery === 3).length,
    [allProgress],
  );
  const reviewingCount = useMemo(
    () => allProgress.filter((p) => p.mastery === 1 || p.mastery === 2).length,
    [allProgress],
  );
  const bookmarkedRecords = useMemo(
    () => allProgress.filter((p) => p.bookmarked),
    [allProgress],
  );

  const handleExport = async () => {
    try {
      const payload = await onExportBackup();
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `yi-kaoyan-backup-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setBackupMsg({
        ok: true,
        text: `已导出备份（${payload.progressList.length} 条学习记录，${payload.customCards.length} 张自定义卡）`,
      });
    } catch (err) {
      setBackupMsg({
        ok: false,
        text: `导出失败：${err instanceof Error ? err.message : '未知错误'}`,
      });
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as LocalBackupPayload;
      const res = await onImportBackup(parsed);
      setBackupMsg({
        ok: true,
        text: `成功恢复 ${res.progressCount} 条学习记录与 ${res.customCardCount} 张自定义卡片`,
      });
    } catch (err) {
      setBackupMsg({
        ok: false,
        text: `导入失败：${err instanceof Error ? err.message : '文件格式无效'}`,
      });
    }
  };

  const handleCopyJsonText = async () => {
    try {
      const payload = await onExportBackup();
      const jsonText = JSON.stringify(payload, null, 2);
      setBackupTextDraft(jsonText);
      const ok = await copyTextToClipboard(jsonText);
      setBackupMsg({
        ok: true,
        text: ok
          ? `已复制备份 JSON 文本（${payload.progressList.length} 条记录，${payload.customCards.length} 张自定义卡）`
          : '已生成备份文本到下方输入框，请手动全选复制保存',
      });
    } catch (err) {
      setBackupMsg({
        ok: false,
        text: `生成失败：${err instanceof Error ? err.message : '未知错误'}`,
      });
    }
  };

  const handlePasteRestore = async () => {
    if (!backupTextDraft.trim()) {
      setBackupMsg({ ok: false, text: '请先在下方文本框中粘贴备份 JSON 内容' });
      return;
    }
    try {
      const parsed = JSON.parse(backupTextDraft) as LocalBackupPayload;
      const res = await onImportBackup(parsed);
      setBackupMsg({
        ok: true,
        text: `文本恢复成功：${res.progressCount} 条学习记录，${res.customCardCount} 张自定义卡片`,
      });
    } catch (err) {
      setBackupMsg({
        ok: false,
        text: `文本恢复失败：${err instanceof Error ? err.message : 'JSON 格式不合法'}`,
      });
    }
  };

  const handleCreateCustomCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cTitle.trim() || !cContent.trim()) return;
    const id = `custom-${Date.now()}`;
    const card: ConceptCard = {
      id,
      cardType: 'concept',
      subject: cSubject,
      subCategory: cSubCat.trim() || '个人自定义笔记',
      title: cTitle.trim(),
      tags: ['高频简答'],
      importance: 3,
      sourceRef: '个人手动新增',
      plainSummary: cSummary.trim() || cTitle.trim(),
      keyPoints: [
        {
          id: `${id}-kp1`,
          label: '核心笔记与考点',
          content: cContent.trim(),
          style: 'green',
        },
      ],
      mnemonic: cMnemonic.trim() || undefined,
      warnings: cWarning.trim()
        ? [
            {
              id: `${id}-w1`,
              text: cWarning.trim(),
              severity: 'critical',
            },
          ]
        : [],
    };
    await onAddCustomCard(card);
    setCTitle('');
    setCSummary('');
    setCContent('');
    setCMnemonic('');
    setCWarning('');
    setModalOpen(false);
    setListTab('custom');
  };

  return (
    <div className="space-y-4 pb-6">
      {/* 学习总览 */}
      <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-[var(--text-main)]">个人学习档案</h2>
            <p className="text-xs text-[var(--text-muted)]">全库 {cards.length} 张卡片 · 100% 本地离线存储</p>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1 rounded-xl bg-sky-600 px-3 py-2 text-xs font-bold text-white transition active:scale-95"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>新增精讲卡</span>
          </button>
        </div>

        <div className="mt-3.5 grid grid-cols-4 gap-2 text-center">
          <div className="rounded-xl bg-emerald-50/80 p-2.5 dark:bg-emerald-950/35">
            <div className="text-lg font-extrabold text-emerald-700 dark:text-emerald-300">
              {masteredCount}
            </div>
            <div className="text-[11px] font-semibold text-[var(--text-muted)]">已秒懂</div>
          </div>
          <div className="rounded-xl bg-sky-50/80 p-2.5 dark:bg-sky-950/35">
            <div className="text-lg font-extrabold text-sky-700 dark:text-sky-300">
              {reviewingCount}
            </div>
            <div className="text-[11px] font-semibold text-[var(--text-muted)]">复习中</div>
          </div>
          <div className="rounded-xl bg-rose-50/80 p-2.5 dark:bg-rose-950/35">
            <div className="text-lg font-extrabold text-rose-700 dark:text-rose-300">
              {weakRecords.length}
            </div>
            <div className="text-[11px] font-semibold text-[var(--text-muted)]">易错本</div>
          </div>
          <div className="rounded-xl bg-amber-50/80 p-2.5 dark:bg-amber-950/35">
            <div className="text-lg font-extrabold text-amber-700 dark:text-amber-300">
              {bookmarkedRecords.length}
            </div>
            <div className="text-[11px] font-semibold text-[var(--text-muted)]">已收藏</div>
          </div>
        </div>
      </section>

      {/* 易错本 / 收藏夹 / 自定义卡快捷列表 */}
      <section className="space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4">
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-[var(--bg-subtle)] p-1">
          <button
            type="button"
            onClick={() => setListTab('weak')}
            className={`flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-bold transition ${
              listTab === 'weak'
                ? 'bg-[var(--bg-card)] text-rose-600 shadow-xs dark:text-rose-400'
                : 'text-[var(--text-muted)]'
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            <span>易错本 ({weakRecords.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setListTab('bookmarks')}
            className={`flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-bold transition ${
              listTab === 'bookmarks'
                ? 'bg-[var(--bg-card)] text-amber-600 shadow-xs dark:text-amber-400'
                : 'text-[var(--text-muted)]'
            }`}
          >
            <Star className="h-3.5 w-3.5" />
            <span>收藏夹 ({bookmarkedRecords.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setListTab('custom')}
            className={`flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-bold transition ${
              listTab === 'custom'
                ? 'bg-[var(--bg-card)] text-sky-600 shadow-xs dark:text-sky-400'
                : 'text-[var(--text-muted)]'
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>自建 ({customCards.length})</span>
          </button>
        </div>

        {listTab === 'weak' && (
          <div className="space-y-2">
            {weakRecords.length === 0 ? (
              <p className="py-6 text-center text-xs text-[var(--text-muted)]">
                暂无错题记录。在 PK 台答错或打卡标记「陌生」会自动汇总到这里。
              </p>
            ) : (
              weakRecords.map((rec) => {
                const c = cardById[rec.cardId];
                if (!c) return null;
                return (
                  <button
                    key={rec.cardId}
                    type="button"
                    onClick={() => onSelectCard(c.id)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl border border-rose-200/80 bg-rose-50/40 p-3 text-left dark:border-rose-900/50 dark:bg-rose-950/20"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                        <span>{SUBJECT_META[c.subject].shortLabel}</span>
                        {rec.wrongCount > 0 && <span>· 错 {rec.wrongCount} 次</span>}
                        {rec.mastery === 1 && <span>· 标记陌生</span>}
                      </div>
                      <div className="truncate text-sm font-bold text-[var(--text-main)]">
                        {c.title}
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  </button>
                );
              })
            )}
          </div>
        )}

        {listTab === 'bookmarks' && (
          <div className="space-y-2">
            {bookmarkedRecords.length === 0 ? (
              <p className="py-6 text-center text-xs text-[var(--text-muted)]">
                暂无收藏卡片。进入任意卡片点击底部「收藏」即可置顶保留。
              </p>
            ) : (
              bookmarkedRecords.map((rec) => {
                const c = cardById[rec.cardId];
                if (!c) return null;
                return (
                  <button
                    key={rec.cardId}
                    type="button"
                    onClick={() => onSelectCard(c.id)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3 text-left"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                        {SUBJECT_META[c.subject].shortLabel} · {c.subCategory}
                      </div>
                      <div className="truncate text-sm font-bold text-[var(--text-main)]">
                        {c.title}
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  </button>
                );
              })
            )}
          </div>
        )}

        {listTab === 'custom' && (
          <div className="space-y-2">
            {customCards.length === 0 ? (
              <p className="py-6 text-center text-xs text-[var(--text-muted)]">
                还没有手动添加自定义卡片，点击右上角「新增精讲卡」可随时录入口诀或押题新考点。
              </p>
            ) : (
              customCards.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCard(c.id)}
                  className="flex w-full items-center justify-between gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3 text-left"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                      {SUBJECT_META[c.subject].shortLabel} · {c.subCategory}
                    </div>
                    <div className="truncate text-sm font-bold text-[var(--text-main)]">
                      {c.title}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </button>
              ))
            )}
          </div>
        )}
      </section>

      {/* 本地数据安全区 */}
      <section className="space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[var(--text-main)]">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span>本地数据安全备份（离线 JSON）</span>
        </div>
        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
          学习进度、个人笔记、错题本与自建卡片全部保存在本机 IndexedDB 中。换设备或重装前可一键导出备份文件。
        </p>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-800 transition active:scale-95 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
          >
            <Download className="h-4 w-4" />
            <span>导出 .json 备份</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 py-2.5 text-xs font-bold text-sky-800 transition active:scale-95 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200"
          >
            <Upload className="h-4 w-4" />
            <span>导入 .json 恢复</span>
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* 安卓 WebView 文本复制/粘贴兜底恢复 */}
        <div className="border-t border-[var(--border-color)] pt-2.5">
          <button
            type="button"
            onClick={() => setTextBackupOpen((v) => !v)}
            className="flex w-full items-center justify-between text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)]"
          >
            <span>手机无法下载文件？展开文本复制 / 粘贴恢复兜底</span>
            {textBackupOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>

          {textBackupOpen && (
            <div className="mt-2.5 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopyJsonText}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] py-2 text-xs font-bold text-[var(--text-main)]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>复制备份 JSON 文本</span>
                </button>
                <button
                  type="button"
                  onClick={handlePasteRestore}
                  className="inline-flex items-center justify-center gap-1 rounded-xl bg-sky-600 py-2 text-xs font-bold text-white"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>粘贴 JSON 文本恢复</span>
                </button>
              </div>
              <textarea
                rows={4}
                value={backupTextDraft}
                onChange={(e) => setBackupTextDraft(e.target.value)}
                placeholder="点击“复制备份 JSON 文本”生成并复制；或将此前保存的 JSON 文本粘贴到此处后点“粘贴 JSON 文本恢复”..."
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-2.5 font-mono text-[11px] text-[var(--text-main)] outline-none focus:border-sky-500"
              />
            </div>
          )}
        </div>

        {backupMsg && (
          <div
            className={`rounded-xl px-3 py-2 text-xs font-semibold ${
              backupMsg.ok
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
            }`}
          >
            {backupMsg.text}
          </div>
        )}
      </section>

      {/* 新增自定义精讲卡弹窗 */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <form
            onSubmit={handleCreateCustomCard}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-md space-y-3 overflow-y-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[var(--text-main)]">新增自定义精讲卡</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                  所属科目
                </label>
                <select
                  value={cSubject}
                  onChange={(e) => setCSubject(e.target.value as SubjectId)}
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-2 text-xs font-bold text-[var(--text-main)]"
                >
                  <option value="nursing_308">308 护理综合</option>
                  <option value="politics_101">101 思想政治</option>
                  <option value="english_201">201 英语（一）</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                  专题分类
                </label>
                <input
                  type="text"
                  value={cSubCat}
                  onChange={(e) => setCSubCat(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-2 text-xs text-[var(--text-main)]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                卡片标题 *
              </label>
              <input
                type="text"
                required
                value={cTitle}
                onChange={(e) => setCTitle(e.target.value)}
                placeholder="例如：肖四押题第35题补充金句 / 儿科补液口诀"
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-main)]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                大白话速懂（选填）
              </label>
              <input
                type="text"
                value={cSummary}
                onChange={(e) => setCSummary(e.target.value)}
                placeholder="一句话概括核心逻辑..."
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-main)]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                核心内容 *（支持用 {'{{...}}'} 包裹挖空词）
              </label>
              <textarea
                rows={4}
                required
                value={cContent}
                onChange={(e) => setCContent(e.target.value)}
                placeholder="例：休克复苏尿量维持在 {{≥30 ml/h}}，严禁使用 {{热水袋}} 局部加温。"
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-2.5 text-xs text-[var(--text-main)]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                补充口诀（选填）
              </label>
              <input
                type="text"
                value={cMnemonic}
                onChange={(e) => setCMnemonic(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-main)]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                红线禁忌提醒（选填，支持 {'{{...}}'}）
              </label>
              <input
                type="text"
                value={cWarning}
                onChange={(e) => setCWarning(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-main)]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-sky-600 py-2.5 text-sm font-bold text-white"
            >
              保存到本地词库
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
