import { useEffect, useRef, useState } from 'react';
import { App as CapApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import {
  BookOpen,
  Eye,
  EyeOff,
  Home,
  Moon,
  Search,
  Sun,
  Swords,
  User,
} from 'lucide-react';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { CardDetailView } from './components/cards/CardDetailView';
import { useStudyStore } from './hooks/useStudyStore';
import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { PracticePage } from './pages/PracticePage';
import { ProfilePage } from './pages/ProfilePage';
import { SpecialTopicPage } from './pages/SpecialTopicPage';
import type { ActiveTab, PracticeWorkshopId, SpecialTopicId } from './utils/types_ui';

interface CardRouteEntry {
  cardId: string;
  compareMode?: 'table' | 'pk';
}

export function App() {
  const store = useStudyStore();

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [practiceWorkshop, setPracticeWorkshop] = useState<PracticeWorkshopId>('menu');
  const [specialTopic, setSpecialTopic] = useState<SpecialTopicId | null>(null);
  const [profileFocus, setProfileFocus] = useState<'weak' | 'bookmarks' | null>(null);

  const [cardStack, setCardStack] = useState<CardRouteEntry[]>([]);
  const [reviewQueue, setReviewQueue] = useState<{ ids: string[]; index: number } | null>(null);

  const [hideMode, setHideMode] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [exitToast, setExitToast] = useState<boolean>(false);
  const lastBackPressRef = useRef<number>(0);
  const backHandlerRef = useRef<() => void>(() => {});
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('yi-theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('yi-theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openCard = (cardId: string, options?: { compareMode?: 'table' | 'pk' }) => {
    setReviewQueue(null);
    setCardStack((prev) => [...prev, { cardId, compareMode: options?.compareMode }]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackFromCard = () => {
    if (reviewQueue) {
      setReviewQueue(null);
      return;
    }
    setCardStack((prev) => prev.slice(0, -1));
  };

  const startReviewQueue = (ids: string[]) => {
    if (ids.length === 0) return;
    setCardStack([]);
    setReviewQueue({ ids, index: 0 });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAfterQueueReview = () => {
    if (!reviewQueue) return;
    window.setTimeout(() => {
      setReviewQueue((curr) => {
        if (!curr) return null;
        if (curr.index + 1 >= curr.ids.length) {
          return null;
        }
        return { ...curr, index: curr.index + 1 };
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 550);
  };

  const activeCardEntry: CardRouteEntry | null = reviewQueue
    ? { cardId: reviewQueue.ids[reviewQueue.index] }
    : cardStack.length > 0
      ? cardStack[cardStack.length - 1]
      : null;

  const activeCard = activeCardEntry ? store.cardById[activeCardEntry.cardId] : undefined;
  const isCustomActive = activeCard
    ? store.customCards.some((c) => c.id === activeCard.id)
    : false;

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    setCardStack([]);
    setReviewQueue(null);
    setSpecialTopic(null);
    if (tab !== 'profile') {
      setProfileFocus(null);
    }
    if (tab !== 'practice') {
      setPracticeWorkshop('menu');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    backHandlerRef.current = () => {
      if (searchOpen) {
        setSearchOpen(false);
        return;
      }
      if (activeCard) {
        handleBackFromCard();
        return;
      }
      if (specialTopic) {
        setSpecialTopic(null);
        return;
      }
      if (activeTab === 'practice' && practiceWorkshop !== 'menu') {
        setPracticeWorkshop('menu');
        return;
      }
      if (activeTab !== 'home') {
        handleTabChange('home');
        return;
      }
      const now = Date.now();
      if (now - lastBackPressRef.current < 2000) {
        void CapApp.exitApp();
      } else {
        lastBackPressRef.current = now;
        setExitToast(true);
        window.setTimeout(() => setExitToast(false), 1800);
      }
    };
  });

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    let removed = false;
    let listenerHandle: { remove: () => Promise<void> } | null = null;
    try {
      void CapApp.addListener('backButton', () => {
        backHandlerRef.current();
      }).then((handle) => {
        if (removed) {
          void handle.remove();
        } else {
          listenerHandle = handle;
        }
      });
    } catch {
      // ignore in non-native browser environments
    }
    return () => {
      removed = true;
      if (listenerHandle) {
        void listenerHandle.remove();
      }
    };
  }, []);

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-main)]">
      <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col">
        {/* 顶部固定简洁顶栏 */}
        <header className="safe-top sticky top-0 z-30 border-b border-[var(--border-color)] bg-[var(--bg-card)]/92 backdrop-blur-md">
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-sky-600 text-xs font-black text-white shadow-xs">
                研
              </div>
              <div>
                <div className="text-sm leading-tight font-extrabold text-[var(--text-main)]">
                  研医通
                </div>
                <div className="text-[10px] leading-tight text-[var(--text-muted)]">
                  308 · 政治 · 英语离线精学
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* 挖空默背总开关 */}
              <button
                type="button"
                onClick={() => setHideMode((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition active:scale-95 ${
                  hideMode
                    ? 'border-amber-400 bg-amber-500 text-white shadow-xs'
                    : 'border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-main)]'
                }`}
              >
                {hideMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{hideMode ? '默背中' : '挖空'}</span>
              </button>

              {/* 全局搜索按钮 */}
              <button
                type="button"
                aria-label="全局搜索"
                onClick={() => setSearchOpen(true)}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-main)] transition active:scale-95"
              >
                <Search className="h-4 w-4" />
              </button>

              {/* 护眼深色模式切换 */}
              <button
                type="button"
                aria-label="切换深色模式"
                onClick={() => setDarkMode((v) => !v)}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-main)] transition active:scale-95"
              >
                {darkMode ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4 text-slate-600" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* 主内容区 */}
        <main className="flex-1 px-3.5 pt-3.5 pb-24">
          {activeCard ? (
            <CardDetailView
              card={activeCard}
              hideMode={hideMode}
              initialCompareMode={activeCardEntry?.compareMode ?? 'table'}
              cardById={store.cardById}
              progress={store.progressMap[activeCard.id]}
              isCustomCard={isCustomActive}
              queueInfo={
                reviewQueue
                  ? { current: reviewQueue.index + 1, total: reviewQueue.ids.length }
                  : undefined
              }
              onBack={handleBackFromCard}
              onNavigateCard={(id) => openCard(id)}
              onReview={store.markReview}
              onWrongAttempt={store.markWrong}
              onToggleBookmark={store.toggleCardBookmark}
              onSaveNote={store.updateCardNote}
              onDeleteCustomCard={store.deleteCustomCard}
              onAfterReview={reviewQueue ? handleAfterQueueReview : undefined}
            />
          ) : specialTopic ? (
            <SpecialTopicPage
              topic={specialTopic}
              hideMode={hideMode}
              cards={store.allMergedCards}
              onBack={() => setSpecialTopic(null)}
              onSelectCard={(id) => openCard(id)}
            />
          ) : (
            <>
              {activeTab === 'home' && (
                <HomePage
                  cards={store.allMergedCards}
                  progressMap={store.progressMap}
                  dueRecords={store.dueRecords}
                  weakRecords={store.weakRecords}
                  onStartReviewQueue={startReviewQueue}
                  onSelectCard={(id) => openCard(id)}
                  onOpenSpecialTopic={(topic) => {
                    setSpecialTopic(topic);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenWeakList={() => {
                    setProfileFocus('weak');
                    setActiveTab('profile');
                  }}
                />
              )}
              {activeTab === 'library' && (
                <LibraryPage
                  cards={store.allMergedCards}
                  progressMap={store.progressMap}
                  onSelectCard={(id) => openCard(id)}
                />
              )}
              {activeTab === 'practice' && (
                <PracticePage
                  workshop={practiceWorkshop}
                  hideMode={hideMode}
                  progressMap={store.progressMap}
                  onChangeWorkshop={setPracticeWorkshop}
                  onSelectCard={openCard}
                  onWrongAttempt={store.markWrong}
                />
              )}
              {activeTab === 'profile' && (
                <ProfilePage
                  cards={store.allMergedCards}
                  customCards={store.customCards}
                  cardById={store.cardById}
                  progressMap={store.progressMap}
                  weakRecords={store.weakRecords}
                  onSelectCard={(id) => openCard(id)}
                  onAddCustomCard={store.addCustomCard}
                  onExportBackup={store.exportBackup}
                  onImportBackup={store.importBackup}
                  initialFocus={profileFocus}
                />
              )}
            </>
          )}
        </main>

        {/* 底部固定 4 Tab 导航栏 */}
        <nav className="safe-bottom fixed right-0 bottom-0 left-0 z-30 border-t border-[var(--border-color)] bg-[var(--bg-card)]/95 backdrop-blur-md">
          <div className="mx-auto grid max-w-2xl grid-cols-4">
            {(
              [
                { id: 'home' as const, label: '今日', icon: Home },
                { id: 'library' as const, label: '知识库', icon: BookOpen },
                { id: 'practice' as const, label: '互动练', icon: Swords },
                { id: 'profile' as const, label: '我的', icon: User },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id && !activeCard && !specialTopic;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex flex-col items-center justify-center gap-0.5 py-2 transition ${
                    isActive
                      ? 'text-sky-600 dark:text-sky-400'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
                  <span className="text-[11px] font-bold">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* 再按一次退出提示 */}
        {exitToast && (
          <div className="fixed right-0 bottom-20 left-0 z-40 flex justify-center px-4">
            <div className="rounded-full bg-slate-900/90 px-4 py-2 text-xs font-semibold text-white shadow-lg dark:bg-slate-100 dark:text-slate-900">
              再按一次返回键退出研医通
            </div>
          </div>
        )}

        {/* 全库毫秒搜索弹窗 */}
        <GlobalSearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          cards={store.allMergedCards}
          onSelectCard={(id) => openCard(id)}
        />
      </div>
    </div>
  );
}

export default App;
