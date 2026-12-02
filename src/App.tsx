'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  DEFAULT_SPREAD_IDS,
  FAN_CARDS,
  getCardById,
  getTopicById,
  LOGO_URL,
  MAJOR_ARCANA,
  SavedReading,
  TarotCard,
  TOPICS,
  TopicId,
} from './data/tarotData';
import { TarotFlipCard3D } from './components/TarotCardArtwork';
import { AiInterpretationData, AiOracleModal } from './components/AiOracleModal';
import { AiReadingError, AiReadingPending, DetailedResultView } from './components/DetailedResultView';
import { CardEncyclopediaView } from './components/CardEncyclopediaView';
import { JournalView } from './components/JournalView';
import { GuideView } from './components/GuideView';
import { mysticAudio } from './utils/audio';
import { exportTarotStoryPng } from './utils/storyExport';

type NavTab = 'boc-bai-3-la' | 'tra-cuu-bai' | 'nhat-ky-trai-bai' | 'huong-dan-y-nghia';
type RitualStep = 'intention' | 'drawing' | 'reading';

const STORAGE_KEY = 'tarot_arcana_journal_v1';

function shuffleMajorArcana(excludeIds: string[] = []): TarotCard[] {
  const pool = MAJOR_ARCANA.filter((c) => !excludeIds.includes(c.id));
  const arr = [...(pool.length >= 3 ? pool : MAJOR_ARCANA)];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function App() {
  const [activeNav, setActiveNav] = useState<NavTab>('boc-bai-3-la');
  const [ritualStep, setRitualStep] = useState<RitualStep>('intention');
  const [showDetailedResult, setShowDetailedResult] = useState(false);

  // Step 1: Topic & Question State
  const [selectedTopicId, setSelectedTopicId] = useState<TopicId>('love');
  const [userQuestion, setUserQuestion] = useState('');

  // Step 2: 3-Card Spread State (starts face-down!)
  const [spreadIds, setSpreadIds] = useState<[string, string, string]>(() => {
    const initial = shuffleMajorArcana();
    return [initial[0]?.id ?? DEFAULT_SPREAD_IDS[0], initial[1]?.id ?? DEFAULT_SPREAD_IDS[1], initial[2]?.id ?? DEFAULT_SPREAD_IDS[2]];
  });
  const [faceUpSlots, setFaceUpSlots] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [shimmerKeys, setShimmerKeys] = useState<[number, number, number]>([0, 0, 0]);
  const [deckRemaining, setDeckRemaining] = useState<number>(22);
  const [animatingFanIdx, setAnimatingFanIdx] = useState<number | null>(null);
  const [isShufflingDeck, setIsShufflingDeck] = useState(false);

  // Ambient Modes
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [starfieldEnabled, setStarfieldEnabled] = useState(true);
  const [logoError, setLogoError] = useState(false);

  // AI Oracle & Journal
  const [isOracleOpen, setIsOracleOpen] = useState(false);
  const [aiInterpretation, setAiInterpretation] = useState<AiInterpretationData | null>(null);
  const [isAutoInterpreting, setIsAutoInterpreting] = useState(false);
  const [interpretError, setInterpretError] = useState<string | null>(null);
  const interpretRequestId = useRef(0);
  const interpretingRef = useRef(false);
  const [journalEntries, setJournalEntries] = useState<SavedReading[]>([]);
  const [journalReady, setJournalReady] = useState(false);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const readingSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setJournalEntries(JSON.parse(raw) as SavedReading[]);
    } catch {
      // ignore unreadable journal data
    }
    setJournalReady(true);
  }, []);

  useEffect(() => {
    if (!journalReady) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(journalEntries));
    } catch {
      // ignore storage quota issues
    }
  }, [journalEntries, journalReady]);

  useEffect(() => {
    return () => {
      mysticAudio.stopAmbient();
    };
  }, []);

  const currentTopic = useMemo(() => getTopicById(selectedTopicId), [selectedTopicId]);
  const spreadCards = useMemo<[TarotCard, TarotCard, TarotCard]>(
    () => [getCardById(spreadIds[0]), getCardById(spreadIds[1]), getCardById(spreadIds[2])],
    [spreadIds]
  );

  const revealedCount = faceUpSlots.filter(Boolean).length;
  const allCardsRevealed = revealedCount === 3;

  const currentTimeStr = useMemo(() => {
    const now = new Date();
    return now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  }, [spreadIds, selectedTopicId, ritualStep]);

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  }

  function handleToggleSound() {
    const next = mysticAudio.toggleAmbient();
    setSoundEnabled(next);
    showToast(next ? 'Đã bật âm thanh tần số 432 Hz thiền định' : 'Đã tắt âm thanh nền');
  }

  function invalidateAiReading() {
    interpretRequestId.current += 1;
    interpretingRef.current = false;
    setAiInterpretation(null);
    setInterpretError(null);
    setIsAutoInterpreting(false);
  }

  function handleSelectTopic(topicId: TopicId) {
    setSelectedTopicId(topicId);
    invalidateAiReading();
    mysticAudio.playFlipChime(1);
  }

  function triggerShimmer(slotIndex: 0 | 1 | 2) {
    setShimmerKeys((prev) => {
      const next: [number, number, number] = [...prev];
      next[slotIndex] = prev[slotIndex] + 1;
      return next;
    });
  }

  // Step 1 -> Step 2: Confirm topic & question, shuffle fresh deck face-down
  function handleStartDrawingStep() {
    setIsShufflingDeck(true);
    mysticAudio.playShuffleSweep();
    const shuffled = shuffleMajorArcana();
    setTimeout(() => {
      setSpreadIds([shuffled[0].id, shuffled[1].id, shuffled[2].id]);
      setFaceUpSlots([false, false, false]);
      invalidateAiReading();
      setDeckRemaining(22);
      setIsShufflingDeck(false);
      setRitualStep('drawing');
      setShowDetailedResult(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('Đã tráo 22 lá Ẩn Chính. Hãy lật mở hoặc rút lần lượt 3 lá bài!');
    }, 420);
  }

  function handleFlipSlot(slotIndex: 0 | 1 | 2) {
    if (ritualStep === 'intention') {
      showToast('Hãy chọn chủ đề, nhập câu hỏi và nhấn "Bắt Đầu Bốc Bài" trước nhé!');
      return;
    }

    const wasFaceUp = faceUpSlots[slotIndex];
    if (ritualStep === 'drawing' && wasFaceUp) {
      // During drawing step, keep revealed cards open or allow gentle peek
      triggerShimmer(slotIndex);
      mysticAudio.playFlipChime(slotIndex);
      return;
    }

    setFaceUpSlots((prev) => {
      const next: [boolean, boolean, boolean] = [...prev];
      next[slotIndex] = !prev[slotIndex];
      return next;
    });
    triggerShimmer(slotIndex);
    mysticAudio.playFlipChime(slotIndex);
  }

  function handleRevealAllRemaining() {
    if (ritualStep === 'intention') return;
    setFaceUpSlots([true, true, true]);
    triggerShimmer(0);
    triggerShimmer(1);
    triggerShimmer(2);
    mysticAudio.playFlipChime(2);
  }

  function handleShuffleReset() {
    setIsShufflingDeck(true);
    mysticAudio.playShuffleSweep();
    const shuffled = shuffleMajorArcana();
    setTimeout(() => {
      setSpreadIds([shuffled[0].id, shuffled[1].id, shuffled[2].id]);
      setFaceUpSlots([false, false, false]);
      invalidateAiReading();
      setDeckRemaining(22);
      setIsShufflingDeck(false);
      setRitualStep('drawing');
      setShowDetailedResult(false);
      showToast('Đã tráo lại bộ bài. Hãy lật mở 3 lá bài mới!');
    }, 420);
  }

  function handleRestartNewReading() {
    const shuffled = shuffleMajorArcana();
    setSpreadIds([shuffled[0].id, shuffled[1].id, shuffled[2].id]);
    setFaceUpSlots([false, false, false]);
    invalidateAiReading();
    setDeckRemaining(22);
    setUserQuestion('');
    setRitualStep('intention');
    setShowDetailedResult(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleDrawFromDeck(fanIndex: number, preferredSlot?: 0 | 1 | 2) {
    if (ritualStep === 'intention') {
      showToast('Hãy nhấn "Tráo Bài & Bắt Đầu Bốc Bài" ở bước 1 trước nhé!');
      return;
    }
    if (animatingFanIdx !== null) return;
    setAnimatingFanIdx(fanIndex);
    mysticAudio.playFlipChime(fanIndex % 3);

    setTimeout(() => {
      setAnimatingFanIdx(null);
      const firstHidden = faceUpSlots.findIndex((isUp) => !isUp);
      const targetSlot: 0 | 1 | 2 =
        firstHidden !== -1
          ? (firstHidden as 0 | 1 | 2)
          : preferredSlot ?? ((fanIndex % 3) as 0 | 1 | 2);

      const otherIds = spreadIds.filter((_, idx) => idx !== targetSlot);
      const candidates = shuffleMajorArcana([...otherIds, spreadIds[targetSlot]]);
      const drawnCard = candidates[0];

      setSpreadIds((prev) => {
        const next: [string, string, string] = [...prev];
        next[targetSlot] = drawnCard.id;
        return next;
      });
      setFaceUpSlots((prev) => {
        const next: [boolean, boolean, boolean] = [...prev];
        next[targetSlot] = true;
        return next;
      });
      invalidateAiReading();
      setDeckRemaining((prev) => (prev > 15 ? prev - 1 : 22));
      triggerShimmer(targetSlot);
      showToast(
        `Đã rút lá ${drawnCard.roman} · ${drawnCard.name} vào vị trí ${
          targetSlot === 0 ? 'Quá Khứ' : targetSlot === 1 ? 'Hiện Tại' : 'Tương Lai'
        }`
      );
    }, 340);
  }

  function revealReadingSurface(isMobile: boolean) {
    setRitualStep('reading');
    if (isMobile) {
      setShowDetailedResult(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTimeout(() => {
      readingSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  }

  // Step 2 -> Step 3: AI writes the reading as soon as the button is pressed.
  async function handleUnlockReading(isMobile: boolean) {
    if (!allCardsRevealed) {
      showToast(`Hãy lật mở đủ 3 lá bài trước khi xem luận giải (${revealedCount}/3 lá).`);
      return;
    }
    if (interpretingRef.current) return;

    if (aiInterpretation) {
      revealReadingSurface(isMobile);
      return;
    }

    const requestId = interpretRequestId.current + 1;
    interpretRequestId.current = requestId;
    interpretingRef.current = true;
    setInterpretError(null);
    setIsAutoInterpreting(true);
    revealReadingSurface(isMobile);

    try {
      const res = await fetch('/api/oracle/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: currentTopic.fullTitle,
          question: userQuestion.trim() || undefined,
          cards: spreadCards.map((card, idx) => ({
            position: idx === 0 ? 'Quá Khứ' : idx === 1 ? 'Hiện Tại' : 'Tương Lai',
            name: card.name,
            roman: card.roman,
            viName: card.viName,
            keywords: card.keywords,
            element: card.element,
          })),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        interpretation?: AiInterpretationData;
        error?: string;
      };
      if (interpretRequestId.current !== requestId) return;
      if (!res.ok || !data.interpretation) {
        throw new Error(data.error ?? 'AI Oracle chưa trả về luận giải.');
      }
      setAiInterpretation(data.interpretation);
      if (!isMobile) {
        setTimeout(() => {
          readingSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    } catch (err) {
      if (interpretRequestId.current !== requestId) return;
      const message = err instanceof Error ? err.message : 'Không thể kết nối AI Oracle lúc này.';
      setInterpretError(message);
      showToast(message);
    } finally {
      if (interpretRequestId.current === requestId) {
        interpretingRef.current = false;
        setIsAutoInterpreting(false);
      }
    }
  }

  function handleSaveToJournal() {
    const newEntry: SavedReading = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      topicId: selectedTopicId,
      topicLabel: currentTopic.fullTitle,
      cardIds: [...spreadIds],
      question: userQuestion.trim() || undefined,
      aiSummary:
        aiInterpretation?.soulLessonQuote ??
        `${spreadCards[0].name} → ${spreadCards[1].name} → ${spreadCards[2].name}: ${currentTopic.cosmicOpening}`,
    };
    setJournalEntries((prev) => [newEntry, ...prev]);
    showToast('Đã lưu trải bài 3 lá vào Nhật ký tâm linh!');
  }

  function handleDownloadStory() {
    const quote =
      aiInterpretation?.soulLessonQuote ??
      'Bóng đêm của hoài nghi đã khép lại. Hãy tiếp nhận ân sủng từ các vì sao và bước đi với tâm thế hồn nhiên nhất.';
    exportTarotStoryPng(currentTopic, spreadCards, quote);
    showToast('Đã xuất và tải xuống ảnh Story HD 9:16!');
  }

  function handleCopyReadingLink() {
    const summaryText = `Tarot Arcana · ${currentTopic.fullTitle}${
      userQuestion.trim() ? `\nCâu hỏi: ${userQuestion.trim()}` : ''
    }\nQuá Khứ: ${spreadCards[0].name} | Hiện Tại: ${spreadCards[1].name} | Tương Lai: ${spreadCards[2].name}\n${window.location.href}`;
    void navigator.clipboard?.writeText(summaryText);
    showToast('Đã sao chép liên kết & thông điệp quẻ bài!');
  }

  function handleSharePlatform(platform: string) {
    const summaryText = `Tarot Arcana · ${currentTopic.label}: ${spreadCards[0].name} → ${spreadCards[1].name} → ${spreadCards[2].name}`;
    if (navigator.share) {
      void navigator.share({
        title: 'Tarot Arcana — Trải Bài 3 Lá',
        text: summaryText,
        url: window.location.href,
      }).catch(() => {});
    } else {
      void navigator.clipboard?.writeText(`${summaryText} — ${window.location.href}`);
      showToast(`Đã sao chép nội dung để chia sẻ lên ${platform}!`);
    }
  }

  const cosmicAdviceHeadline =
    aiInterpretation?.soulLessonTitle ?? currentTopic.cosmicOpening;

  const cosmicAdviceBody =
    aiInterpretation?.soulLessonBody ??
    `Bộ ba bài kết hợp (${spreadCards[0].name} → ${spreadCards[1].name} → ${spreadCards[2].name}) mở ra dòng chuyển hóa sâu sắc cho chủ đề ${currentTopic.label}. Bạn đang đi từ bài học của ${spreadCards[0].viName.toLowerCase()}, chạm vào tâm điểm ${spreadCards[1].viName.toLowerCase()} ở hiện tại và sẵn sàng đón nhận năng lượng ${spreadCards[2].viName.toLowerCase()} trong tương lai gần.`;

  const stepNumber = ritualStep === 'intention' ? 1 : ritualStep === 'drawing' ? 2 : 3;

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface min-h-screen flex flex-col relative selection:bg-primary selection:text-on-primary">
      {/* Optional Celestial Starfield Overlay */}
      {starfieldEnabled && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-45" aria-hidden="true">
          <div className="absolute top-16 left-[12%] w-1 h-1 rounded-full bg-primary animate-pulse" />
          <div className="absolute top-32 right-[18%] w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
          <div className="absolute top-[42%] left-[8%] w-1 h-1 rounded-full bg-secondary animate-pulse" />
          <div className="absolute top-[55%] right-[9%] w-1 h-1 rounded-full bg-primary animate-pulse" />
          <div className="absolute bottom-28 left-[24%] w-1.5 h-1.5 rounded-full bg-tertiary/80 animate-pulse" />
          <div className="absolute bottom-40 right-[28%] w-1 h-1 rounded-full bg-primary/80 animate-pulse" />
        </div>
      )}

      {/* DESKTOP & MOBILE ADAPTIVE HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 pt-safe bg-surface/85 backdrop-blur-xl border-b border-surface-container-high/40 shadow-[0_4px_24px_rgba(0,0,0,0.28)]">
        <div className="h-16 xl:h-20 max-w-7xl mx-auto px-4 sm:px-margin flex items-center justify-between gap-4">
          <div className="flex items-center gap-space-lg shrink-0">
            <div className="flex items-center gap-2.5">
              {(showDetailedResult || activeNav !== 'boc-bai-3-la' || ritualStep !== 'intention') && (
                <button
                  type="button"
                  aria-label="Quay lại bước trước"
                  onClick={() => {
                    if (showDetailedResult) {
                      setShowDetailedResult(false);
                    } else if (activeNav !== 'boc-bai-3-la') {
                      setActiveNav('boc-bai-3-la');
                    } else if (ritualStep === 'reading') {
                      setRitualStep('drawing');
                    } else if (ritualStep === 'drawing') {
                      setRitualStep('intention');
                    }
                  }}
                  className="xl:hidden w-9 h-9 flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container-high/60 transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setActiveNav('boc-bai-3-la');
                  setShowDetailedResult(false);
                }}
                className="group flex items-center gap-2.5 text-left"
              >
                {!logoError ? (
                  <img
                    src={LOGO_URL}
                    alt="Tarot Arcana Logo"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-7 w-7 rounded-full object-cover xl:hidden"
                  />
                ) : (
                  <span className="material-symbols-outlined text-primary text-[24px] xl:hidden">
                    auto_awesome
                  </span>
                )}
                <span className="material-symbols-outlined text-primary text-[28px] hidden xl:inline transition-transform group-hover:scale-105 duration-300">
                  auto_awesome
                </span>
                <span className="hidden sm:inline font-headline-md text-headline-md tracking-wider text-primary whitespace-nowrap">
                  Tarot Arcana
                </span>
              </button>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-space-md ml-space-lg" aria-label="Điều hướng chính">
              {(
                [
                  { id: 'boc-bai-3-la', label: 'Bốc Bài 3 Lá' },
                  { id: 'tra-cuu-bai', label: 'Tra Cứu Bài' },
                  { id: 'nhat-ky-trai-bai', label: 'Nhật Ký Trải Bài' },
                  { id: 'huong-dan-y-nghia', label: 'Hướng Dẫn Ý Nghĩa' },
                ] as const
              ).map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveNav(item.id);
                      if (item.id !== 'boc-bai-3-la') setShowDetailedResult(false);
                    }}
                    className={`px-space-md py-space-sm font-label-lg text-label-lg uppercase tracking-wider rounded-lg whitespace-nowrap shrink-0 transition-colors duration-200 ${
                      isActive
                        ? 'bg-surface-container text-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Mobile Center Title */}
          <div className="sm:hidden flex flex-col items-center justify-center text-center px-1 flex-1 min-w-0">
            <h1 className="font-headline-md text-[15px] leading-tight font-semibold text-primary tracking-wide truncate w-full">
              {showDetailedResult ? 'Luận Giải Chi Tiết 3 Lá' : 'Trải Bài Tarot 3 Lá'}
            </h1>
            <span className="font-label-md text-[10px] leading-tight text-on-surface-variant tracking-wider uppercase truncate w-full">
              {ritualStep === 'intention'
                ? 'Bước 1 · Chọn Chủ Đề & Câu Hỏi'
                : ritualStep === 'drawing'
                  ? `Bước 2 · Lật Bài (${revealedCount}/3)`
                  : `Bước 3 · Luận Giải ${currentTopic.label}`}
            </span>
          </div>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2 sm:gap-space-md shrink-0">
            <div className="flex items-center bg-surface-container-low/70 rounded-full p-1">
              <button
                type="button"
                onClick={handleToggleSound}
                aria-label="Bật tắt âm thanh thiền định"
                title={soundEnabled ? 'Tắt âm thanh thiền định' : 'Bật âm thanh thiền định 432 Hz'}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors duration-200 ${
                  soundEnabled
                    ? 'text-primary bg-surface-container-high'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {soundEnabled ? 'volume_up' : 'volume_off'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setStarfieldEnabled((v) => !v);
                  showToast(starfieldEnabled ? 'Đã ẩn ánh sao nền' : 'Đã bật bầu trời sao huyền bí');
                }}
                aria-label="Chọn chế độ trời sao"
                title="Bật/tắt chế độ trời sao"
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors duration-200 ${
                  starfieldEnabled
                    ? 'text-primary bg-surface-container-high'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">nights_stay</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveNav('nhat-ky-trai-bai');
                setShowDetailedResult(false);
              }}
              aria-label="Mở Nhật Ký Trải Bài"
              title={`Nhật ký (${journalEntries.length})`}
              className="relative w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-[0_0_12px_rgba(230,198,135,0.25)] hover:scale-105 transition-transform"
            >
              <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
              {journalEntries.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-tertiary text-on-tertiary text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {journalEntries.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Compact Mobile Navigation Strip (< xl) */}
        <nav
          className="xl:hidden border-t border-surface-container-high/40 bg-surface-container-lowest/90 px-3 py-1.5 flex items-center justify-around gap-1 overflow-x-auto"
          aria-label="Điều hướng di động"
        >
          {(
            [
              { id: 'boc-bai-3-la', label: 'Bốc Bài', icon: 'style' },
              { id: 'tra-cuu-bai', label: 'Tra Cứu', icon: 'menu_book' },
              { id: 'nhat-ky-trai-bai', label: 'Nhật Ký', icon: 'bookmark' },
              { id: 'huong-dan-y-nghia', label: 'Hướng Dẫn', icon: 'auto_awesome' },
            ] as const
          ).map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveNav(item.id);
                  if (item.id !== 'boc-bai-3-la') setShowDetailedResult(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-label-md text-[11px] whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-surface-container-high text-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[15px]">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main className="w-full pt-28 xl:pt-20 bg-surface flex-1 relative z-10">
        {activeNav === 'tra-cuu-bai' && <CardEncyclopediaView />}

        {activeNav === 'nhat-ky-trai-bai' && (
          <JournalView
            entries={journalEntries}
            onLoadReading={(entry) => {
              setSelectedTopicId(entry.topicId);
              setSpreadIds(entry.cardIds);
              setUserQuestion(entry.question ?? '');
              setFaceUpSlots([true, true, true]);
              invalidateAiReading();
              setRitualStep('reading');
              setActiveNav('boc-bai-3-la');
              setShowDetailedResult(true);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onUpdateNote={(id, note) => {
              setJournalEntries((prev) =>
                prev.map((item) => (item.id === id ? { ...item, note } : item))
              );
              showToast('Đã cập nhật ghi chú nhật ký!');
            }}
            onDeleteEntry={(id) => {
              setJournalEntries((prev) => prev.filter((item) => item.id !== id));
              showToast('Đã xóa mục khỏi nhật ký');
            }}
            onGoToSpread={() => {
              setActiveNav('boc-bai-3-la');
              setShowDetailedResult(false);
            }}
          />
        )}

        {activeNav === 'huong-dan-y-nghia' && (
          <GuideView
            onStartSpread={() => {
              setActiveNav('boc-bai-3-la');
              setShowDetailedResult(false);
            }}
          />
        )}

        {activeNav === 'boc-bai-3-la' && showDetailedResult && (
          <DetailedResultView
            topic={currentTopic}
            cards={spreadCards}
            userQuestion={userQuestion.trim() || undefined}
            aiInterpretation={aiInterpretation}
            isInterpreting={isAutoInterpreting}
            interpretError={interpretError}
            onRetryInterpret={() => void handleUnlockReading(true)}
            onBackToSpread={() => setShowDetailedResult(false)}
            onReshuffle={handleRestartNewReading}
            onSaveToJournal={handleSaveToJournal}
            onDownloadStory={handleDownloadStory}
            onCopyLink={handleCopyReadingLink}
            onOpenAiOracle={() => setIsOracleOpen(true)}
            onSharePlatform={handleSharePlatform}
          />
        )}

        {activeNav === 'boc-bai-3-la' && !showDetailedResult && (
          <div className="flex flex-col w-full pb-space-xl relative overflow-hidden">
            {/* Ambient Glow Orbs */}
            <div className="absolute -top-40 left-1/4 w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-60 right-10 w-[30rem] h-[30rem] bg-tertiary-container/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary-container/10 rounded-full blur-[80px] pointer-events-none" />

            {/* RITUAL STEPPER BAR (Unified Desktop + Mobile) */}
            <div className="max-w-7xl mx-auto w-full px-5 md:px-8 lg:px-12 pt-5 relative z-10">
              <div className="flex items-center justify-between gap-2 sm:gap-4 px-4 py-3 rounded-xl bg-surface-container-lowest/80 border border-outline-variant/25">
                {[
                  { num: 1, key: 'intention' as const, label: 'Chọn Chủ Đề & Câu Hỏi' },
                  { num: 2, key: 'drawing' as const, label: 'Rút & Lật 3 Lá Bài' },
                  { num: 3, key: 'reading' as const, label: 'Xem Luận Giải' },
                ].map((s, idx) => {
                  const isCurrent = stepNumber === s.num;
                  const isDone = stepNumber > s.num;
                  const canJump =
                    s.num === 1 ||
                    (s.num === 2 && ritualStep !== 'intention') ||
                    (s.num === 3 && allCardsRevealed && ritualStep === 'reading');

                  return (
                    <React.Fragment key={s.key}>
                      <button
                        type="button"
                        disabled={!canJump}
                        onClick={() => {
                          if (s.num === 1) {
                            setRitualStep('intention');
                            setShowDetailedResult(false);
                          } else if (s.num === 2 && ritualStep !== 'intention') {
                            setRitualStep('drawing');
                          }
                        }}
                        className={`flex items-center gap-2 text-left transition-colors min-w-0 ${
                          isCurrent
                            ? 'text-primary'
                            : isDone
                              ? 'text-tertiary hover:text-primary'
                              : 'text-outline cursor-default'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums border ${
                            isCurrent
                              ? 'bg-primary text-on-primary border-primary shadow-[0_0_12px_rgba(255,227,174,0.4)]'
                              : isDone
                                ? 'bg-tertiary/20 text-tertiary border-tertiary/50'
                                : 'bg-surface-container text-outline border-outline-variant/40'
                          }`}
                        >
                          {isDone ? '✓' : s.num}
                        </span>
                        <span className="font-label-md text-[11px] sm:text-[12px] tracking-wide truncate">
                          {s.label}
                        </span>
                      </button>
                      {idx < 2 && (
                        <div className="flex-1 h-px bg-outline-variant/30 hidden sm:block max-w-[80px]" />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* ================= STEP 1: CHOOSE TOPIC & ENTER QUESTION ================= */}
            {ritualStep === 'intention' && (
              <div className="max-w-5xl mx-auto w-full px-5 md:px-8 py-6 md:py-8 space-y-6 relative z-10">
                <section className="rounded-2xl bg-surface-container-low/95 border border-primary/25 p-5 sm:p-8 shadow-2xl space-y-6">
                  <div className="text-center max-w-2xl mx-auto space-y-2">
                    <span className="font-label-md text-label-md uppercase tracking-widest text-tertiary block">
                      Bước 1 · Khởi Tạo Ý Niệm Trước Khi Lật Bài
                    </span>
                    <h2 className="font-headline-lg md:font-headline-xl md:text-headline-xl text-headline-lg text-primary">
                      Chọn Chủ Đề &amp; Gửi Câu Hỏi
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Hãy hít thở sâu, chọn lĩnh vực bạn muốn soi chiếu và viết ra điều đang trăn trở trước khi chạm vào 3 lá bài ẩn mật.
                    </p>
                  </div>

                  {/* Topic Selection */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="font-label-md text-label-md uppercase tracking-wider text-primary flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px]">temp_preferences_custom</span>
                        1. Chọn Chủ Đề Trải Bài
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant tabular-nums">
                        {currentTopic.frequency} · {currentTopic.dominantElement} · {currentTopic.harmony}% hài hòa
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                      {TOPICS.map((t) => {
                        const active = t.id === selectedTopicId;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => handleSelectTopic(t.id)}
                            className={`px-3.5 py-3 rounded-xl font-label-lg text-label-lg transition-all duration-200 flex items-center justify-center gap-2 whitespace-nowrap ${
                              active
                                ? 'bg-primary text-on-primary shadow-[0_0_18px_rgba(255,227,174,0.35)]'
                                : 'bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high border border-outline-variant/25'
                            }`}
                          >
                            <span className="text-base leading-none">{t.emoji}</span>
                            <span>{t.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Question Input */}
                  <div className="space-y-3">
                    <label
                      htmlFor="tarot-question-input"
                      className="font-label-md text-label-md uppercase tracking-wider text-primary flex items-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-[16px]">edit_note</span>
                      2. Nhập Câu Hỏi Của Bạn (Không Bắt Buộc)
                    </label>
                    <textarea
                      id="tarot-question-input"
                      rows={3}
                      value={userQuestion}
                      onChange={(e) => setUserQuestion(e.target.value)}
                      placeholder={`Ví dụ: "${currentTopic.sampleQuestions[0]}"`}
                      className="w-full rounded-xl bg-surface-container-lowest/90 border border-outline-variant/40 focus:border-primary px-4 py-3 text-body-md text-on-surface placeholder:text-outline focus:outline-none transition-colors resize-none"
                    />

                    {/* Quick Suggested Questions */}
                    <div className="space-y-2">
                      <span className="font-body-sm text-[12px] text-on-surface-variant block">
                        Hoặc chạm để chọn nhanh câu hỏi gợi ý cho chủ đề {currentTopic.label}:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {currentTopic.sampleQuestions.map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => setUserQuestion(q)}
                            className={`text-left px-3 py-1.5 rounded-lg text-[12px] transition-colors border ${
                              userQuestion === q
                                ? 'bg-secondary-container/40 border-secondary text-secondary'
                                : 'bg-surface-container hover:bg-surface-container-high border-outline-variant/30 text-on-surface-variant hover:text-on-surface'
                            }`}
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Step 1 Primary CTA */}
                  <div className="pt-2 flex flex-col items-center gap-3">
                    <button
                      type="button"
                      onClick={handleStartDrawingStep}
                      className="w-full sm:w-auto sm:min-w-[320px] h-14 px-8 rounded-full bg-gradient-to-r from-primary via-primary-container to-primary-fixed text-on-primary font-title-lg text-title-lg flex items-center justify-center gap-2.5 shadow-[0_0_28px_rgba(230,198,135,0.45)] hover:shadow-[0_0_38px_rgba(230,198,135,0.7)] active:scale-[0.98] transition-all"
                    >
                      <span className={`material-symbols-outlined text-[22px] ${isShufflingDeck ? 'animate-spin' : ''}`}>
                        {isShufflingDeck ? 'sync' : 'style'}
                      </span>
                      <span>
                        {isShufflingDeck
                          ? 'Đang Tráo Bộ Ẩn Chính...'
                          : 'Tráo Bài & Bắt Đầu Bốc 3 Lá'}
                      </span>
                    </button>
                    <span className="font-body-sm text-[12px] text-on-surface-variant text-center">
                      Tất cả 3 lá bài đang được úp kín · Bạn sẽ tự tay lật mở từng lá ở bước tiếp theo
                    </span>
                  </div>
                </section>

                {/* Preview of the 3 Face-Down Cards Waiting */}
                <section className="rounded-xl bg-surface-container-lowest/60 border border-outline-variant/20 p-5 flex flex-col items-center gap-4 opacity-85">
                  <span className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">
                    Ba Vị Trí Đang Chờ Khai Mở
                  </span>
                  <div className="grid grid-cols-3 gap-3 sm:gap-6 w-full max-w-md">
                    {['Quá Khứ', 'Hiện Tại', 'Tương Lai'].map((pos, idx) => (
                      <div
                        key={pos}
                        className="aspect-[1/1.55] rounded-xl bg-surface-container-low border border-primary/25 p-2 flex flex-col items-center justify-center text-center gap-2"
                      >
                        <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary/70 border border-primary/20">
                          <span className="material-symbols-outlined text-[18px]">
                            {idx === 0 ? 'nightlight_round' : idx === 1 ? 'sparkles' : 'flight_takeoff'}
                          </span>
                        </div>
                        <span className="font-label-md text-[10px] uppercase tracking-wider text-on-surface-variant">
                          {pos}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* ================= STEP 2 & STEP 3: MOBILE SPREAD VIEW (< md) ================= */}
            {ritualStep !== 'intention' && (
              <div className="md:hidden flex flex-col w-full px-5 pt-4 pb-8 relative z-10">
                {/* Active Topic & Question Summary */}
                <div className="w-full rounded-xl bg-surface-container-low p-3.5 mb-space-md border border-outline-variant/30 flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-primary font-label-md text-[11px] uppercase tracking-wider">
                      <span>{currentTopic.emoji}</span>
                      <span>{currentTopic.fullTitle}</span>
                    </div>
                    {userQuestion.trim() && (
                      <p className="font-body-sm text-[12px] text-on-surface-variant truncate mt-0.5 italic">
                        “{userQuestion.trim()}”
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setRitualStep('intention')}
                    className="shrink-0 px-2.5 py-1.5 rounded-lg bg-surface-container text-primary font-label-md text-[11px]"
                  >
                    Đổi chủ đề
                  </button>
                </div>

                {/* Guidance Header */}
                <div className="w-full text-center mb-space-md px-1">
                  <h2 className="font-headline-lg text-headline-lg text-primary tracking-wide mb-space-xs">
                    {allCardsRevealed ? '3 Lá Bài Đã Khai Mở' : 'Chạm Từng Lá Để Lật Mở'}
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mx-auto leading-relaxed">
                    {allCardsRevealed
                      ? 'Bạn đã hoàn tất trải bài 3 lá. Nhấn nút bên dưới để xem luận giải chi tiết.'
                      : 'Chạm trực tiếp vào từng lá bài úp hoặc rút từ bộ bài bên dưới để mở khóa thông điệp.'}
                  </p>
                </div>

                {/* Mobile 3-Card Spread Slots */}
                <div className="w-full grid grid-cols-3 gap-gutter-sm mb-space-lg perspective-800">
                  {([0, 1, 2] as const).map((slotIdx) => (
                    <TarotFlipCard3D
                      key={`mobile-slot-${slotIdx}`}
                      card={spreadCards[slotIdx]}
                      slotIndex={slotIdx}
                      isFaceUp={faceUpSlots[slotIdx]}
                      shimmerKey={shimmerKeys[slotIdx]}
                      onFlip={() => handleFlipSlot(slotIdx)}
                      variant="compact"
                    />
                  ))}
                </div>

                {/* Mobile Sacred Deck Arc Fan */}
                <div className="w-full flex flex-col items-center mb-space-md relative">
                  <div className="flex items-center justify-between w-full mb-space-xs px-1">
                    <span className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px] text-primary">style</span>
                      Bộ Ẩn Chính ({deckRemaining} lá)
                    </span>
                    <div className="flex items-center gap-3">
                      {!allCardsRevealed && (
                        <button
                          type="button"
                          onClick={handleRevealAllRemaining}
                          className="font-label-md text-label-md text-tertiary font-semibold"
                        >
                          Lật nhanh
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleShuffleReset}
                        className="font-label-md text-label-md text-primary font-semibold flex items-center gap-1"
                      >
                        <span className={`material-symbols-outlined text-[14px] ${isShufflingDeck ? 'animate-spin' : ''}`}>
                          sync
                        </span>
                        <span>Tráo lại</span>
                      </button>
                    </div>
                  </div>

                  <div className="relative w-full h-44 flex items-end justify-center overflow-hidden py-2">
                    {FAN_CARDS.map((fan, idx) => {
                      const angles = [-24, -16, -8, 0, 8, 16, 24];
                      const offsetsX = [-85, -55, -25, 0, 25, 55, 85];
                      const offsetsY = [-5, -12, -18, -20, -18, -12, -5];
                      return (
                        <button
                          key={fan.roman}
                          type="button"
                          aria-label={`Rút lá bài ${idx + 1}`}
                          onClick={() => handleDrawFromDeck(idx)}
                          style={{
                            transform: `rotate(${angles[idx]}deg) translateX(${offsetsX[idx]}px) translateY(${offsetsY[idx]}px)`,
                          }}
                          className={`absolute w-24 h-36 rounded-xl bg-surface-container-high shadow-xl cursor-pointer transition-all duration-300 hover:-translate-y-6 active:scale-95 origin-bottom border ${
                            idx === 3 ? 'border-primary/40' : 'border-outline-variant/50'
                          } ${animatingFanIdx === idx ? 'card-draw-anim' : ''}`}
                        >
                          <div className="w-full h-full rounded-lg bg-surface-container-lowest p-1.5 flex flex-col items-center justify-between">
                            <span className="material-symbols-outlined text-outline-variant text-[14px]">
                              bedtime
                            </span>
                            <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center">
                              <span
                                className={`material-symbols-outlined text-[16px] ${
                                  fan.accent === 'tertiary'
                                    ? 'text-tertiary'
                                    : fan.accent === 'secondary'
                                      ? 'text-secondary'
                                      : 'text-primary'
                                }`}
                              >
                                {fan.icon}
                              </span>
                            </div>
                            <span className="material-symbols-outlined text-outline-variant text-[14px]">
                              star
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Progress Banner */}
                <div className="w-full rounded-xl bg-surface-container-low p-4 mb-space-md shadow-sm border border-surface-container-high flex items-center justify-between gap-3">
                  <div className="flex items-center gap-space-sm min-w-0 flex-1">
                    <div className="w-11 h-11 rounded-full bg-secondary-container flex items-center justify-center shrink-0 shadow-inner">
                      <span className="material-symbols-outlined text-secondary text-[22px]">
                        psychology_alt
                      </span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title-lg text-body-md text-on-surface truncate">
                        {allCardsRevealed ? 'Đã Đủ 3 Lá Khai Thị' : 'Năng Lượng Liên Kết'}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                        {!allCardsRevealed
                          ? `Hãy lật mở ${3 - revealedCount} lá còn lại để mở khóa luận giải`
                          : `${spreadCards[0].name} → ${spreadCards[1].name} → ${spreadCards[2].name}`}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-tertiary font-label-md text-label-md border border-tertiary/20 shadow-sm tabular-nums">
                    <span>{revealedCount}/3 Lá</span>
                  </div>
                </div>

                {/* Interpret CTA ONLY unlocked after all 3 cards flipped */}
                <div className="w-full pb-4 pt-1">
                  {allCardsRevealed ? (
                    <button
                      type="button"
                      disabled={isAutoInterpreting}
                      onClick={() => void handleUnlockReading(true)}
                      className="w-full h-14 rounded-full bg-gradient-to-r from-primary via-primary-container to-primary-fixed text-on-primary font-title-lg text-title-lg flex items-center justify-center gap-space-sm shadow-[0_0_28px_rgba(230,198,135,0.5)] hover:shadow-[0_0_36px_rgba(230,198,135,0.75)] active:scale-[0.98] transition-all px-4 disabled:opacity-80"
                    >
                      <span className={`material-symbols-outlined text-[24px] ${isAutoInterpreting ? 'animate-spin' : ''}`}>
                        {isAutoInterpreting ? 'sync' : 'auto_stories'}
                      </span>
                      <span>{isAutoInterpreting ? 'AI Oracle đang luận giải...' : 'Xem Luận Giải Chi Tiết'}</span>
                    </button>
                  ) : (
                    <div className="w-full h-14 rounded-full bg-surface-container text-on-surface-variant border border-outline-variant/30 font-label-lg text-label-lg flex items-center justify-center gap-2 px-4">
                      <span className="material-symbols-outlined text-[20px] text-outline">lock</span>
                      <span>Lật đủ 3 lá bài để mở nút Luận Giải ({revealedCount}/3)</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ================= STEP 2 & STEP 3: DESKTOP VIEW (md+) ================= */}
            {ritualStep !== 'intention' && (
              <div className="hidden md:flex max-w-7xl mx-auto px-8 lg:px-12 py-6 flex-col gap-space-xl relative z-10 w-full">
                {/* ACTIVE INTENTION & FREQUENCY SUMMARY BAR */}
                <section className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-lg bg-surface-container-lowest/80 backdrop-blur-md p-space-lg rounded-xl shadow-xl border border-outline-variant/20">
                  <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-lg leading-none">{currentTopic.emoji}</span>
                      <span className="font-title-lg text-title-lg text-primary">
                        Chủ đề: {currentTopic.fullTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => setRitualStep('intention')}
                        className="ml-2 px-2.5 py-1 rounded-md bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-primary font-label-md text-[11px] transition-colors flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-[14px]">edit</span>
                        <span>Đổi chủ đề / câu hỏi</span>
                      </button>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {userQuestion.trim() ? (
                        <>
                          <strong className="text-tertiary font-medium">Câu hỏi của bạn: </strong>
                          <span className="italic text-on-surface">“{userQuestion.trim()}”</span>
                        </>
                      ) : (
                        'Trải bài tổng quan theo năng lượng chủ đề đã chọn.'
                      )}
                    </p>
                  </div>

                  {/* Cosmic Frequency Indicators */}
                  <div className="flex items-center justify-between lg:justify-start gap-space-lg bg-surface-container-high/60 px-space-lg py-space-md rounded-xl shadow-inner shrink-0">
                    <div className="flex items-center gap-space-sm">
                      <div className="w-10 h-10 rounded-full bg-secondary-container/40 flex items-center justify-center text-secondary">
                        <span className="material-symbols-outlined text-[20px]">graphic_eq</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-md text-label-md text-on-surface-variant uppercase">
                          Tần Số
                        </span>
                        <span className="font-title-lg text-title-lg text-primary tracking-wide tabular-nums">
                          {currentTopic.frequency}
                        </span>
                      </div>
                    </div>

                    <div className="w-px h-10 bg-surface-variant" />

                    <div className="flex items-center gap-space-sm">
                      <div className="w-10 h-10 rounded-full bg-tertiary-container/20 flex items-center justify-center text-tertiary">
                        <span className="material-symbols-outlined text-[20px]">water_drop</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-md text-label-md text-on-surface-variant uppercase">
                          Nguyên Tố
                        </span>
                        <span className="font-title-lg text-title-lg text-tertiary tracking-wide whitespace-nowrap">
                          {currentTopic.dominantElement}
                        </span>
                      </div>
                    </div>

                    <div className="w-px h-10 bg-surface-variant" />

                    <div className="flex items-center gap-space-sm">
                      <div className="relative w-10 h-10 flex items-center justify-center">
                        <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                          <path
                            className="text-surface-container-highest stroke-current"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            strokeWidth="3"
                          />
                          <path
                            className="text-primary stroke-current"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            strokeDasharray={`${currentTopic.harmony}, 100`}
                            strokeLinecap="round"
                            strokeWidth="3"
                          />
                        </svg>
                        <span className="material-symbols-outlined absolute text-[16px] text-primary">
                          auto_mode
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-md text-label-md text-on-surface-variant uppercase">
                          Hài Hòa
                        </span>
                        <span className="font-title-lg text-title-lg text-primary tracking-wide tabular-nums">
                          {currentTopic.harmony}%
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* SACRED ALTAR: 3-CARD SPREAD DISPLAY WITH 3D FLIP */}
                <section className="relative w-full bg-surface-container-low/90 rounded-xl p-space-xl shadow-2xl flex flex-col items-center">
                  <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-space-xl">
                    <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-high text-primary font-label-md text-label-md uppercase tracking-widest shadow-sm">
                      <span className="material-symbols-outlined text-[16px]">stars</span>
                      Bước 2 · {allCardsRevealed ? 'Đã Lật Đủ 3 Lá' : `Đã Lật ${revealedCount}/3 Lá`}
                    </div>
                    <h2 className="font-headline-xl text-headline-xl text-primary mt-space-sm mb-space-xs">
                      Quá Khứ • Hiện Tại • Tương Lai
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {allCardsRevealed
                        ? 'Cả 3 lá bài đã hiển lộ. Nhấn “Xem Luận Giải Chi Tiết” bên dưới để khám phá thông điệp dành riêng cho bạn.'
                        : 'Nhấp vào từng lá bài đang úp để lật mở 3D, hoặc chọn lá từ Bộ Ẩn Chính bên dưới.'}
                    </p>
                  </div>

                  {/* 3 Cards Landscape Altar */}
                  <div className="grid grid-cols-3 gap-space-lg lg:gap-space-xl w-full max-w-5xl justify-items-center">
                    {([0, 1, 2] as const).map((slotIdx) => (
                      <TarotFlipCard3D
                        key={`desktop-slot-${slotIdx}`}
                        card={spreadCards[slotIdx]}
                        slotIndex={slotIdx}
                        isFaceUp={faceUpSlots[slotIdx]}
                        shimmerKey={shimmerKeys[slotIdx]}
                        onFlip={() => handleFlipSlot(slotIdx)}
                        variant="desktop"
                      />
                    ))}
                  </div>

                  {/* Unlock Reading Action Bar (Appears/Unlocks ONLY after all 3 cards are flipped!) */}
                  <div className="mt-8 w-full max-w-xl flex flex-col items-center gap-3">
                    {allCardsRevealed ? (
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          disabled={isAutoInterpreting}
                          onClick={() => void handleUnlockReading(false)}
                          className="px-8 py-3.5 rounded-full bg-gradient-to-r from-primary via-primary-container to-primary-fixed text-on-primary font-title-lg text-title-lg flex items-center justify-center gap-2.5 shadow-[0_0_28px_rgba(230,198,135,0.5)] hover:shadow-[0_0_38px_rgba(230,198,135,0.75)] active:scale-[0.98] transition-all disabled:opacity-80"
                        >
                          <span className={`material-symbols-outlined text-[22px] ${isAutoInterpreting ? 'animate-spin' : ''}`}>
                            {isAutoInterpreting ? 'sync' : 'auto_stories'}
                          </span>
                          <span>
                            {isAutoInterpreting
                              ? 'AI Oracle đang luận giải...'
                              : ritualStep === 'reading' && aiInterpretation
                                ? 'Đang Hiển Thị Luận Giải Bên Dưới'
                                : interpretError
                                  ? 'Thử Luận Giải AI Lại'
                                  : 'Xem Luận Giải Chi Tiết'}
                          </span>
                        </button>

                        {ritualStep === 'reading' && (
                          <button
                            type="button"
                            onClick={handleRestartNewReading}
                            className="px-5 py-3.5 rounded-full bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-lg text-label-lg flex items-center gap-2 border border-outline-variant/30 transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px] text-secondary">refresh</span>
                            <span>Bốc Quẻ Mới</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <div className="px-6 py-3 rounded-full bg-surface-container border border-outline-variant/30 text-on-surface-variant font-label-lg text-label-lg flex items-center gap-2">
                          <span className="material-symbols-outlined text-[18px] text-outline">lock</span>
                          <span>Lật đủ 3 lá bài để mở nút Luận Giải ({revealedCount}/3)</span>
                        </div>
                        <button
                          type="button"
                          onClick={handleRevealAllRemaining}
                          className="px-4 py-3 rounded-full bg-surface-container-high hover:bg-surface-bright text-tertiary font-label-md text-label-md transition-colors flex items-center gap-1.5"
                        >
                          <span className="material-symbols-outlined text-[16px]">flip</span>
                          <span>Lật Mở Nhanh</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* ARC OF CARDS READY TO BE DRAWN / RE-SHUFFLED */}
                  <div className="w-full max-w-4xl mt-space-xl pt-space-lg border-t border-outline-variant/20 flex flex-col items-center">
                    <div className="flex items-center justify-between w-full mb-space-md px-space-sm gap-4">
                      <span className="font-label-lg text-label-lg uppercase tracking-wider text-on-surface-variant flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-[18px]">style</span>
                        Bộ Ẩn Chính ({deckRemaining} lá) • Nhấp để rút và lật lá bài
                      </span>
                      <button
                        type="button"
                        onClick={handleShuffleReset}
                        className="group flex items-center gap-space-xs font-label-md text-label-md text-primary hover:text-tertiary uppercase tracking-wider transition-colors whitespace-nowrap shrink-0"
                      >
                        <span
                          className={`material-symbols-outlined text-[16px] transition-transform duration-500 ${
                            isShufflingDeck ? 'rotate-[360deg]' : 'group-hover:rotate-180'
                          }`}
                        >
                          sync
                        </span>
                        <span>Tráo Lại Bộ Bài</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-center -space-x-6 hover:-space-x-2 transition-all duration-500 py-space-md w-full overflow-x-auto perspective-1200">
                      {FAN_CARDS.map((fan, idx) => {
                        const rotations = ['-rotate-12', '-rotate-6', '-rotate-3', '', 'rotate-3', 'rotate-6', 'rotate-12'];
                        const slotTargets: (0 | 1 | 2)[] = [0, 1, 2, 1, 0, 2, 1];
                        const isCenterFan = idx === 3;
                        return (
                          <button
                            key={fan.roman}
                            type="button"
                            onClick={() => handleDrawFromDeck(idx, slotTargets[idx])}
                            style={
                              isShufflingDeck
                                ? { transform: 'translateY(-24px) scale(0.95)' }
                                : undefined
                            }
                            aria-label={`Rút lá bài ${fan.roman}`}
                            className={`w-20 h-32 rounded-lg shadow-lg transform transition-all duration-300 cursor-pointer p-1 ${
                              isCenterFan
                                ? 'bg-primary/40 shadow-[0_0_20px_rgba(255,227,174,0.35)] hover:-translate-y-6 hover:scale-110 hover:z-30'
                                : `bg-surface-container-high ${rotations[idx]} hover:-translate-y-5 hover:rotate-0 hover:z-20`
                            } ${animatingFanIdx === idx ? 'card-draw-anim' : ''}`}
                          >
                            <div
                              className={`w-full h-full rounded flex flex-col items-center justify-center relative overflow-hidden group ${
                                isCenterFan
                                  ? 'bg-surface-container border border-primary'
                                  : 'bg-surface-container-lowest border border-primary/20'
                              }`}
                            >
                              <span
                                className={`material-symbols-outlined text-primary transition-transform group-hover:scale-125 ${
                                  isCenterFan ? 'text-[24px] animate-pulse' : 'text-[20px] opacity-65'
                                }`}
                              >
                                {fan.icon}
                              </span>
                              <span
                                className={`text-[9px] mt-1 font-label-md ${
                                  isCenterFan ? 'text-primary font-bold' : 'text-on-surface-variant'
                                }`}
                              >
                                {fan.roman}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>

                {/* STEP 3: DETAILED 3-COLUMN INTERPRETATION PANEL (Shown ONLY after clicking "Xem Luận Giải Chi Tiết") */}
                {ritualStep === 'reading' && allCardsRevealed && (
                  <>
                    <section ref={readingSectionRef} className="flex flex-col gap-space-lg">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-space-sm">
                          <span className="material-symbols-outlined text-primary text-[24px]">menu_book</span>
                          <h3 className="font-headline-lg text-headline-lg text-on-surface tracking-wide">
                            Luận Giải Chi Tiết Trải Bài
                          </h3>
                          {isAutoInterpreting && (
                            <span className="inline-flex items-center gap-1.5 text-xs text-tertiary ml-2">
                              <span className="material-symbols-outlined text-[15px] animate-spin">sync</span>
                              AI Oracle đang viết luận giải...
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest tabular-nums">
                            Thời khắc giải mã: {currentTimeStr} • Trăng Thượng Huyền
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowDetailedResult(true)}
                            className="px-3.5 py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-bright text-primary font-label-md text-label-md transition-colors flex items-center gap-1.5"
                          >
                            <span className="material-symbols-outlined text-[16px]">open_in_full</span>
                            <span>Chế Độ Đọc &amp; Chia Sẻ</span>
                          </button>
                        </div>
                      </div>

                      {isAutoInterpreting && !aiInterpretation ? (
                        <AiReadingPending />
                      ) : (
                      <>
                      {interpretError && !aiInterpretation && (
                        <AiReadingError
                          message={interpretError}
                          onRetry={() => void handleUnlockReading(false)}
                        />
                      )}
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg">
                        {/* Col 1: Past */}
                        <div className="bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between shadow-xl transition-all duration-300 hover:bg-surface-container">
                          <div className="flex flex-col gap-space-md">
                            <div className="flex items-center justify-between">
                              <span className="px-space-md py-space-xs rounded bg-surface-container-high font-label-md text-label-md text-secondary uppercase tracking-wider">
                                Quá Khứ • {spreadCards[0].roman}
                              </span>
                              <span className="material-symbols-outlined text-secondary text-[20px]">
                                {spreadCards[0].icon}
                              </span>
                            </div>
                            <h4 className="font-headline-md text-headline-md text-primary">
                              {aiInterpretation?.pastTitle ?? spreadCards[0].pastHeading}
                            </h4>
                            <p className="font-body-md text-body-md text-on-surface-variant">
                              {aiInterpretation?.pastAnalysis ?? spreadCards[0].topicInsights[selectedTopicId].past}
                            </p>
                            <div className="bg-surface-container-lowest/60 p-space-md rounded-lg flex flex-col gap-space-xs">
                              <span className="font-label-md text-label-md text-secondary uppercase">
                                {aiInterpretation?.pastKeyLabel ?? 'Khóa Năng Lượng'}
                              </span>
                              <p className="font-body-sm text-body-sm text-on-surface">
                                {aiInterpretation?.pastKeyText ?? spreadCards[0].energyKey}
                              </p>
                            </div>
                          </div>
                          <div className="pt-space-md flex items-center gap-space-sm text-on-surface-variant font-label-md text-label-md">
                            <span className="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
                            <span>{aiInterpretation?.pastStatus ?? 'Đã hoàn tất thanh lọc năng lượng'}</span>
                          </div>
                        </div>

                        {/* Col 2: Present */}
                        <div className="bg-surface-container rounded-xl p-space-lg flex flex-col justify-between shadow-2xl relative overflow-hidden">
                          <div className="absolute -top-12 -right-12 w-28 h-28 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
                          <div className="flex flex-col gap-space-md relative z-10">
                            <div className="flex items-center justify-between">
                              <span className="px-space-md py-space-xs rounded bg-primary/20 font-label-md text-label-md text-primary uppercase tracking-wider">
                                Hiện Tại • {spreadCards[1].roman}
                              </span>
                              <span className="material-symbols-outlined text-primary text-[20px]">
                                {spreadCards[1].icon}
                              </span>
                            </div>
                            <h4 className="font-headline-md text-headline-md text-primary">
                              {aiInterpretation?.presentTitle ?? spreadCards[1].presentHeading}
                            </h4>
                            <p className="font-body-md text-body-md text-on-surface-variant">
                              {aiInterpretation?.presentAnalysis ?? spreadCards[1].topicInsights[selectedTopicId].present}
                            </p>
                            <div className="bg-surface-container-lowest/60 p-space-md rounded-lg flex flex-col gap-space-xs">
                              <span className="font-label-md text-label-md text-primary uppercase">
                                {aiInterpretation?.presentKeyLabel ?? 'Thần Chú Hiện Tại'}
                              </span>
                              <p className="font-body-sm text-body-sm text-on-surface">
                                {aiInterpretation?.presentKeyText ?? spreadCards[1].mantra}
                              </p>
                            </div>
                          </div>
                          <div className="pt-space-md flex items-center gap-space-sm text-primary font-label-md text-label-md relative z-10">
                            <span className="material-symbols-outlined text-[16px]">verified</span>
                            <span>{aiInterpretation?.presentStatus ?? 'Trạng thái tiếp nhận cao độ'}</span>
                          </div>
                        </div>

                        {/* Col 3: Future */}
                        <div className="bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between shadow-xl transition-all duration-300 hover:bg-surface-container">
                          <div className="flex flex-col gap-space-md">
                            <div className="flex items-center justify-between">
                              <span className="px-space-md py-space-xs rounded bg-surface-container-high font-label-md text-label-md text-tertiary uppercase tracking-wider">
                                Tương Lai • {spreadCards[2].roman}
                              </span>
                              <span className="material-symbols-outlined text-tertiary text-[20px]">
                                {spreadCards[2].icon}
                              </span>
                            </div>
                            <h4 className="font-headline-md text-headline-md text-primary">
                              {aiInterpretation?.futureTitle ?? spreadCards[2].futureHeading}
                            </h4>
                            <p className="font-body-md text-body-md text-on-surface-variant">
                              {aiInterpretation?.futureAnalysis ?? spreadCards[2].topicInsights[selectedTopicId].future}
                            </p>
                            <div className="bg-surface-container-lowest/60 p-space-md rounded-lg flex flex-col gap-space-xs">
                              <span className="font-label-md text-label-md text-tertiary uppercase">
                                {aiInterpretation?.futureKeyLabel ?? 'Hành Động Khuyên Nhủ'}
                              </span>
                              <p className="font-body-sm text-body-sm text-on-surface">
                                {aiInterpretation?.futureKeyText ?? spreadCards[2].actionAdvice}
                              </p>
                            </div>
                          </div>
                          <div className="pt-space-md flex items-center gap-space-sm text-on-surface-variant font-label-md text-label-md">
                            <span className="material-symbols-outlined text-[16px] text-tertiary">upcoming</span>
                            <span>{aiInterpretation?.futureStatus ?? 'Tiềm năng vô cực chưa giới hạn'}</span>
                          </div>
                        </div>
                      </div>
                      </>
                      )}
                    </section>

                    {/* SACRED ADVICE & SOUL LESSON BANNER */}
                    {!(isAutoInterpreting && !aiInterpretation) && (
                    <>
                    <section className="w-full bg-gradient-to-r from-surface-container-lowest via-surface-container-low to-surface-container-lowest p-space-xl rounded-xl shadow-xl flex flex-col lg:flex-row items-center justify-between gap-space-xl">
                      <div className="flex items-start gap-space-lg max-w-3xl">
                        <div className="w-14 h-14 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center text-primary shadow-[0_0_20px_rgba(255,227,174,0.3)]">
                          <span className="material-symbols-outlined text-[28px]">psychology_alt</span>
                        </div>
                        <div className="flex flex-col gap-space-xs">
                          <div className="flex items-center gap-space-xs text-primary font-label-md text-label-md uppercase tracking-widest">
                            <span className="material-symbols-outlined text-[16px]">tips_and_updates</span>
                            Lời Khuyên Vũ Trụ &amp; Bài Học Linh Hồn
                          </div>
                          <h4 className="font-headline-md text-headline-md text-on-surface">
                            {cosmicAdviceHeadline}
                          </h4>
                          <p className="font-body-md text-body-md text-on-surface-variant">
                            {cosmicAdviceBody}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row lg:flex-col gap-space-sm w-full lg:w-auto flex-shrink-0">
                        <button
                          type="button"
                          onClick={handleSaveToJournal}
                          className="px-space-lg py-space-md rounded-lg font-label-lg text-label-lg uppercase tracking-wider bg-primary text-on-primary font-semibold hover:shadow-[0_0_25px_rgba(255,227,174,0.4)] transition-all duration-300 flex items-center justify-center gap-space-xs whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined text-[20px]">bookmark</span>
                          <span>Lưu Vào Nhật Ký</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsOracleOpen(true)}
                          className="px-space-lg py-space-md rounded-lg font-label-lg text-label-lg uppercase tracking-wider bg-surface-container-high text-on-surface hover:bg-surface-bright transition-all duration-300 flex items-center justify-center gap-space-xs whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined text-[20px]">forum</span>
                          <span>Hỏi Thấu Đáo AI Oracle</span>
                        </button>
                      </div>
                    </section>

                    {/* SOCIAL SHARING & ACTION TRAY */}
                    <section className="flex flex-col sm:flex-row items-center justify-between gap-space-md p-space-md bg-surface-container-lowest/60 rounded-xl">
                      <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">
                        <span className="material-symbols-outlined text-[18px]">share</span>
                        Lan Tỏa Tần Số Tích Cực Này:
                      </div>
                      <div className="flex flex-wrap items-center gap-space-sm">
                        <button
                          type="button"
                          onClick={handleDownloadStory}
                          className="px-space-md py-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md uppercase tracking-wider transition-colors flex items-center gap-space-xs shadow-sm whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined text-[16px]">file_download</span>
                          <span>Tải Ảnh HD</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSharePlatform('Facebook')}
                          className="px-space-md py-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md uppercase tracking-wider transition-colors flex items-center gap-space-xs shadow-sm whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined text-[16px]">public</span>
                          <span>Facebook</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSharePlatform('Zalo')}
                          className="px-space-md py-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md uppercase tracking-wider transition-colors flex items-center gap-space-xs shadow-sm whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined text-[16px]">chat</span>
                          <span>Zalo</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleCopyReadingLink}
                          className="px-space-md py-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-tertiary font-label-md text-label-md uppercase tracking-wider transition-colors flex items-center gap-space-xs shadow-sm whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined text-[16px]">link</span>
                          <span>Sao Chép Quẻ</span>
                        </button>
                      </div>
                    </section>
                    </>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="w-full bg-surface-container-lowest/80 py-space-xl mt-space-lg relative z-10 border-t border-surface-container-high/30">
        <div className="max-w-7xl mx-auto px-margin flex flex-col md:flex-row items-center justify-between gap-space-lg">
          <div className="flex flex-col items-center md:items-start gap-space-xs">
            <div className="flex items-center gap-space-xs text-primary">
              <span className="material-symbols-outlined text-[18px]">stars</span>
              <span className="font-title-lg text-title-lg tracking-wide">Tarot Arcana</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Nơi tâm trí hướng về thế giới tinh tú và sự thấu suốt nội tâm.
            </p>
          </div>

          <div className="flex items-center gap-space-lg text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">
            <button
              type="button"
              onClick={() => {
                setActiveNav('huong-dan-y-nghia');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-tertiary transition-colors whitespace-nowrap"
            >
              Biểu Tượng Học
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveNav('tra-cuu-bai');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-tertiary transition-colors whitespace-nowrap"
            >
              22 Lá Ẩn Chính
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveNav('nhat-ky-trai-bai');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-tertiary transition-colors whitespace-nowrap"
            >
              Bảo Mật Nhật Ký
            </button>
          </div>

          <div className="font-body-sm text-body-sm text-on-surface-variant text-center md:text-right">
            © 2026 Tarot Arcana. Di sản huyền học tinh tú và tĩnh lặng.
          </div>
        </div>
      </footer>

      {/* AI Oracle Modal */}
      <AiOracleModal
        isOpen={isOracleOpen}
        onClose={() => setIsOracleOpen(false)}
        topic={currentTopic}
        cards={spreadCards}
        initialQuestion={userQuestion.trim()}
        onApplyAiInterpretation={(data) => {
          setAiInterpretation(data);
          showToast('AI Oracle đã cập nhật luận giải chuyên sâu cho 3 lá bài!');
        }}
      />

      {/* Notification Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-surface-container-highest border border-primary text-primary text-xs font-semibold shadow-2xl flex items-center gap-2 max-w-[90vw]"
        >
          <span className="material-symbols-outlined text-[16px] shrink-0">auto_awesome</span>
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
