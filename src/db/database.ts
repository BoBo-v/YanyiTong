import Dexie, { type Table } from 'dexie';
import type {
  KnowledgeCard,
  LocalBackupPayload,
  MasteryLevel,
  SubjectId,
  UserCardProgress,
} from '../types/knowledge';

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

/**
 * 轻量艾宾浩斯间隔计算：
 * - 1 (陌生)：2 小时后重现（今天内再次复习）
 * - 2 (模糊)：1 天后复习
 * - 3 (秒懂)：按累计复习次数递增间隔（3天 -> 7天 -> 15天 -> 30天）
 */
export function computeNextReviewAt(
  mastery: MasteryLevel,
  reviewCount: number,
  now: number = Date.now(),
): number {
  if (mastery <= 1) {
    return now + 2 * HOUR_MS;
  }
  if (mastery === 2) {
    return now + 1 * DAY_MS;
  }
  const intervalsInDays = [3, 7, 15, 30];
  const idx = Math.min(Math.max(reviewCount - 1, 0), intervalsInDays.length - 1);
  return now + intervalsInDays[idx] * DAY_MS;
}

export class YiStudyDatabase extends Dexie {
  progress!: Table<UserCardProgress, string>;
  customCards!: Table<KnowledgeCard, string>;

  constructor() {
    super('yi-kaoyan-study-db');
    this.version(1).stores({
      progress: 'cardId, subject, mastery, wrongCount, bookmarked, nextReviewAt',
      customCards: 'id, subject, cardType, subCategory',
    });
  }
}

export const db = new YiStudyDatabase();

/** 记录一次卡片熟练度反馈 */
export async function recordCardReview(
  cardId: string,
  subject: SubjectId,
  mastery: MasteryLevel,
): Promise<UserCardProgress> {
  const now = Date.now();
  const existing = await db.progress.get(cardId);
  const reviewCount = (existing?.reviewCount ?? 0) + 1;
  const nextReviewAt = computeNextReviewAt(mastery, reviewCount, now);

  const updated: UserCardProgress = {
    cardId,
    subject,
    mastery,
    reviewCount,
    wrongCount: existing?.wrongCount ?? 0,
    bookmarked: existing?.bookmarked ?? false,
    userNote: existing?.userNote ?? '',
    lastReviewedAt: now,
    nextReviewAt,
  };

  await db.progress.put(updated);
  return updated;
}

/** 在 PK 台 / 测验中答错时累计错题次数，并提前复习时间 */
export async function recordWrongAttempt(
  cardId: string,
  subject: SubjectId,
): Promise<UserCardProgress> {
  const now = Date.now();
  const existing = await db.progress.get(cardId);
  const updated: UserCardProgress = {
    cardId,
    subject,
    mastery: 1,
    reviewCount: existing?.reviewCount ?? 0,
    wrongCount: (existing?.wrongCount ?? 0) + 1,
    bookmarked: existing?.bookmarked ?? false,
    userNote: existing?.userNote ?? '',
    lastReviewedAt: now,
    nextReviewAt: now + 2 * HOUR_MS,
  };
  await db.progress.put(updated);
  return updated;
}

/** 切换收藏状态 */
export async function toggleBookmark(
  cardId: string,
  subject: SubjectId,
): Promise<boolean> {
  const existing = await db.progress.get(cardId);
  const nextState = !(existing?.bookmarked ?? false);
  const now = Date.now();
  await db.progress.put({
    cardId,
    subject,
    mastery: existing?.mastery ?? 0,
    reviewCount: existing?.reviewCount ?? 0,
    wrongCount: existing?.wrongCount ?? 0,
    bookmarked: nextState,
    userNote: existing?.userNote ?? '',
    lastReviewedAt: existing?.lastReviewedAt ?? now,
    nextReviewAt: existing?.nextReviewAt ?? now,
  });
  return nextState;
}

/** 保存用户的补充口诀或个人笔记 */
export async function saveUserNote(
  cardId: string,
  subject: SubjectId,
  userNote: string,
): Promise<void> {
  const existing = await db.progress.get(cardId);
  const now = Date.now();
  await db.progress.put({
    cardId,
    subject,
    mastery: existing?.mastery ?? 0,
    reviewCount: existing?.reviewCount ?? 0,
    wrongCount: existing?.wrongCount ?? 0,
    bookmarked: existing?.bookmarked ?? false,
    userNote,
    lastReviewedAt: existing?.lastReviewedAt ?? now,
    nextReviewAt: existing?.nextReviewAt ?? now,
  });
}

/** 获取当前到期需要复习的记录（按到期时间升序） */
export async function getDueReviewRecords(
  now: number = Date.now(),
): Promise<UserCardProgress[]> {
  return db.progress
    .where('nextReviewAt')
    .belowOrEqual(now)
    .sortBy('nextReviewAt');
}

/** 获取《个人高频易错本》（答错次数 > 0 或标记为陌生） */
export async function getWeakRecords(): Promise<UserCardProgress[]> {
  const all = await db.progress.toArray();
  return all
    .filter((item) => item.wrongCount > 0 || item.mastery === 1)
    .sort((a, b) => b.wrongCount - a.wrongCount || a.mastery - b.mastery);
}

/** 导出纯本地 JSON 备份 */
export async function exportLocalBackup(): Promise<LocalBackupPayload> {
  const [progressList, customCards] = await Promise.all([
    db.progress.toArray(),
    db.customCards.toArray(),
  ]);
  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    progressList,
    customCards,
  };
}

/** 从 JSON 备份恢复本地学习记录与自定义卡片 */
export async function importLocalBackup(
  payload: LocalBackupPayload,
): Promise<{ progressCount: number; customCardCount: number }> {
  if (payload.schemaVersion !== 1 || !Array.isArray(payload.progressList)) {
    throw new Error('备份文件格式不合法或版本不匹配');
  }
  await db.transaction('rw', db.progress, db.customCards, async () => {
    if (payload.progressList.length > 0) {
      await db.progress.bulkPut(payload.progressList);
    }
    if (Array.isArray(payload.customCards) && payload.customCards.length > 0) {
      await db.customCards.bulkPut(payload.customCards);
    }
  });
  return {
    progressCount: payload.progressList.length,
    customCardCount: payload.customCards?.length ?? 0,
  };
}
