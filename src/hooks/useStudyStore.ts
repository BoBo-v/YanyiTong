import { useCallback, useEffect, useMemo, useState } from 'react';
import { liveQuery } from 'dexie';
import { allCards } from '../data/packs';
import {
  db,
  exportLocalBackup,
  getDueReviewRecords,
  getWeakRecords,
  importLocalBackup,
  recordCardReview,
  recordWrongAttempt,
  saveUserNote,
  toggleBookmark,
} from '../db/database';
import type {
  KnowledgeCard,
  LocalBackupPayload,
  MasteryLevel,
  SubjectId,
  UserCardProgress,
} from '../types/knowledge';

export interface StudyStoreState {
  allMergedCards: KnowledgeCard[];
  cardById: Record<string, KnowledgeCard>;
  customCards: KnowledgeCard[];
  progressMap: Record<string, UserCardProgress>;
  dueRecords: UserCardProgress[];
  weakRecords: UserCardProgress[];
  isLoading: boolean;
  refreshProgress: () => Promise<void>;
  markReview: (cardId: string, subject: SubjectId, mastery: MasteryLevel) => Promise<UserCardProgress>;
  markWrong: (cardId: string, subject: SubjectId) => Promise<UserCardProgress>;
  toggleCardBookmark: (cardId: string, subject: SubjectId) => Promise<boolean>;
  updateCardNote: (cardId: string, subject: SubjectId, note: string) => Promise<void>;
  addCustomCard: (card: KnowledgeCard) => Promise<void>;
  deleteCustomCard: (cardId: string) => Promise<void>;
  exportBackup: () => Promise<LocalBackupPayload>;
  importBackup: (payload: LocalBackupPayload) => Promise<{ progressCount: number; customCardCount: number }>;
}

export function useStudyStore(): StudyStoreState {
  const [progressList, setProgressList] = useState<UserCardProgress[]>([]);
  const [customCards, setCustomCards] = useState<KnowledgeCard[]>([]);
  const [dueRecords, setDueRecords] = useState<UserCardProgress[]>([]);
  const [weakRecords, setWeakRecords] = useState<UserCardProgress[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const refreshProgress = useCallback(async () => {
    const [allProg, allCustom, due, weak] = await Promise.all([
      db.progress.toArray(),
      db.customCards.toArray(),
      getDueReviewRecords(Date.now()),
      getWeakRecords(),
    ]);
    setProgressList(allProg);
    setCustomCards(allCustom);
    setDueRecords(due);
    setWeakRecords(weak);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    const subProgress = liveQuery(() => db.progress.toArray()).subscribe({
      next: (rows) => {
        if (!active) return;
        setProgressList(rows);
        const now = Date.now();
        setDueRecords(
          rows
            .filter((r) => r.nextReviewAt <= now)
            .sort((a, b) => a.nextReviewAt - b.nextReviewAt),
        );
        setWeakRecords(
          rows
            .filter((r) => r.wrongCount > 0 || r.mastery === 1)
            .sort((a, b) => b.wrongCount - a.wrongCount || a.mastery - b.mastery),
        );
        setIsLoading(false);
      },
    });

    const subCustom = liveQuery(() => db.customCards.toArray()).subscribe({
      next: (rows) => {
        if (!active) return;
        setCustomCards(rows);
      },
    });

    return () => {
      active = false;
      subProgress.unsubscribe();
      subCustom.unsubscribe();
    };
  }, []);

  const allMergedCards = useMemo<KnowledgeCard[]>(
    () => [...customCards, ...allCards],
    [customCards],
  );

  const cardById = useMemo<Record<string, KnowledgeCard>>(() => {
    const map: Record<string, KnowledgeCard> = {};
    for (const card of allMergedCards) {
      map[card.id] = card;
    }
    return map;
  }, [allMergedCards]);

  const progressMap = useMemo<Record<string, UserCardProgress>>(() => {
    const map: Record<string, UserCardProgress> = {};
    for (const item of progressList) {
      map[item.cardId] = item;
    }
    return map;
  }, [progressList]);

  const markReview = useCallback(
    async (cardId: string, subject: SubjectId, mastery: MasteryLevel) => {
      return recordCardReview(cardId, subject, mastery);
    },
    [],
  );

  const markWrong = useCallback(async (cardId: string, subject: SubjectId) => {
    return recordWrongAttempt(cardId, subject);
  }, []);

  const toggleCardBookmark = useCallback(async (cardId: string, subject: SubjectId) => {
    return toggleBookmark(cardId, subject);
  }, []);

  const updateCardNote = useCallback(
    async (cardId: string, subject: SubjectId, note: string) => {
      await saveUserNote(cardId, subject, note);
    },
    [],
  );

  const addCustomCard = useCallback(async (card: KnowledgeCard) => {
    await db.customCards.put(card);
  }, []);

  const deleteCustomCard = useCallback(async (cardId: string) => {
    await db.transaction('rw', db.customCards, db.progress, async () => {
      await db.customCards.delete(cardId);
      await db.progress.delete(cardId);
    });
  }, []);

  return {
    allMergedCards,
    cardById,
    customCards,
    progressMap,
    dueRecords,
    weakRecords,
    isLoading,
    refreshProgress,
    markReview,
    markWrong,
    toggleCardBookmark,
    updateCardNote,
    addCustomCard,
    deleteCustomCard,
    exportBackup: exportLocalBackup,
    importBackup: importLocalBackup,
  };
}
