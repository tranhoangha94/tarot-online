import React, { useState } from 'react';
import { TarotCard, TopicConfig } from '../data/tarotData';
import { TarotCardArtwork } from './TarotCardArtwork';
import { AiInterpretationData } from './AiOracleModal';

export function AiReadingPending() {
  return (
    <div className="rounded-2xl border border-primary/30 bg-surface-container-low p-8 mb-space-xl flex flex-col items-center text-center gap-3 shadow-[0_0_28px_rgba(230,198,135,0.12)]">
      <span className="material-symbols-outlined text-primary text-[36px] animate-spin">sync</span>
      <h3 className="font-headline-md text-headline-md text-primary">AI Oracle đang luận giải</h3>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
        Ba lá bài, chủ đề và câu hỏi của bạn đang được viết thành một luận giải riêng. Hãy giữ trang này mở trong giây lát.
      </p>
    </div>
  );
}

export function AiReadingError({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="rounded-2xl border border-tertiary/40 bg-surface-container p-5 mb-space-md flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex-1 min-w-0">
        <p className="font-title-lg text-title-lg text-tertiary">Chưa nhận được luận giải từ AI</p>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{message}</p>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
          Ý nghĩa sẵn của từng lá vẫn ở bên dưới để bạn đọc tiếp.
        </p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="shrink-0 px-4 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg"
        >
          Thử lại
        </button>
      )}
    </div>
  );
}

interface DetailedResultViewProps {
  topic: TopicConfig;
  cards: [TarotCard, TarotCard, TarotCard];
  userQuestion?: string;
  aiInterpretation: AiInterpretationData | null;
  isInterpreting?: boolean;
  interpretError?: string | null;
  onRetryInterpret?: () => void;
  onBackToSpread: () => void;
  onReshuffle: () => void;
  onSaveToJournal: () => void;
  onDownloadStory: () => void;
  onCopyLink: () => void;
  onOpenAiOracle: () => void;
  onSharePlatform: (platform: string) => void;
}

export const DetailedResultView: React.FC<DetailedResultViewProps> = ({
  topic,
  cards,
  userQuestion,
  aiInterpretation,
  isInterpreting = false,
  interpretError = null,
  onRetryInterpret,
  onBackToSpread,
  onReshuffle,
  onSaveToJournal,
  onDownloadStory,
  onCopyLink,
  onOpenAiOracle,
  onSharePlatform,
}) => {
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [copiedFeedback, setCopiedFeedback] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const [pastCard, presentCard, futureCard] = cards;

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedId(id);
      setTimeout(() => setHighlightedId(null), 1500);
    }
  }

  function handleSaveClick() {
    onSaveToJournal();
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2400);
  }

  function handleDownloadClick() {
    setDownloading(true);
    setTimeout(() => {
      onDownloadStory();
      setDownloading(false);
    }, 350);
  }

  function handleCopyClick() {
    onCopyLink();
    setCopiedFeedback(true);
    setTimeout(() => setCopiedFeedback(false), 2000);
  }

  const quote =
    aiInterpretation?.soulLessonQuote ??
    'Bóng đêm của hoài nghi đã hoàn toàn khép lại. Thời điểm này, hãy tiếp nhận ân sủng từ các vì sao để tái tạo nguồn năng lượng thuần khiết. Can đảm bước chân ra thế giới với tâm thế hồn nhiên nhất — bởi vũ trụ luôn chuẩn bị những điều kỳ diệu cho linh hồn dám tin tưởng.';

  const ritualText =
    aiInterpretation?.ritualDescription ?? presentCard.ritualSuggestion;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 flex flex-col w-full">
      {/* Top Return Navigation Strip */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={onBackToSpread}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-primary font-label-md text-label-md transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          <span>Quay Lại Bàn Trải Bài 3D</span>
        </button>

        <button
          type="button"
          onClick={onOpenAiOracle}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/15 hover:bg-primary/25 text-primary font-label-md text-label-md transition-colors border border-primary/30"
        >
          <span className="material-symbols-outlined text-[16px]">forum</span>
          <span>Hỏi AI Oracle</span>
        </button>
      </div>

      {/* Arcane Subject Badge & Title */}
      <div className="flex flex-col items-center text-center mb-space-lg relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-high/90 border border-primary/20 shadow-[0_0_16px_rgba(230,198,135,0.15)] mb-space-sm">
          <span className="text-sm leading-none">{topic.emoji}</span>
          <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-semibold">
            Chủ Đề {topic.label}
          </span>
          <span className="w-1 h-1 rounded-full bg-primary/60" />
          <span className="font-label-md text-[10px] uppercase tracking-widest text-tertiary">
            Quá Khứ • Hiện Tại • Tương Lai
          </span>
        </div>

        <h2 className="font-headline-xl-mobile sm:font-headline-xl sm:text-headline-xl text-headline-xl-mobile text-primary tracking-wide">
          Thông Điệp Vũ Trụ
        </h2>
        {userQuestion ? (
          <div className="mt-2 px-4 py-2 rounded-xl bg-surface-container border border-primary/25 max-w-lg">
            <span className="font-label-md text-[10px] uppercase tracking-wider text-tertiary block">
              Câu hỏi của bạn
            </span>
            <p className="font-body-md text-body-md text-on-surface italic mt-0.5">
              “{userQuestion}”
            </p>
          </div>
        ) : null}
        <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md mt-2 leading-relaxed">
          {topic.subtitle}
        </p>

        {/* Live Aura Metric Pills */}
        <div className="grid grid-cols-3 gap-2 w-full max-w-md mt-space-md p-2 rounded-xl bg-surface-container-low/70 border border-outline-variant/30 backdrop-blur-sm">
          <div className="flex flex-col items-center justify-center py-1.5 px-1 rounded-lg bg-surface-container/60 text-center">
            <div className="flex items-center gap-1 text-tertiary mb-0.5">
              <span className="material-symbols-outlined text-[15px]">graphic_eq</span>
              <span className="font-label-md text-[10px] uppercase tracking-wider text-on-surface-variant font-semibold">
                Tần số
              </span>
            </div>
            <span className="font-headline-md text-[14px] text-tertiary font-bold tabular-nums">
              {topic.frequency}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center py-1.5 px-1 rounded-lg bg-surface-container/60 text-center">
            <div className="flex items-center gap-1 text-primary mb-0.5">
              <span className="material-symbols-outlined text-[15px]">waves</span>
              <span className="font-label-md text-[10px] uppercase tracking-wider text-on-surface-variant font-semibold">
                Nguyên tố
              </span>
            </div>
            <span className="font-title-lg text-[13px] text-primary font-bold">
              {topic.dominantElement}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center py-1.5 px-1 rounded-lg bg-surface-container/60 text-center">
            <div className="flex items-center gap-1 text-secondary mb-0.5">
              <span className="material-symbols-outlined text-[15px]">all_inclusive</span>
              <span className="font-label-md text-[10px] uppercase tracking-wider text-on-surface-variant font-semibold">
                Thuận dòng
              </span>
            </div>
            <span className="font-headline-md text-[14px] text-secondary font-bold tabular-nums">
              {topic.harmony}% Hài hòa
            </span>
          </div>
        </div>
      </div>

      {/* 3 Cards Spread Row */}
      <div className="w-full flex items-center justify-between gap-gutter-sm sm:gap-5 mb-space-lg">
        {/* Card 1: Past */}
        <button
          type="button"
          onClick={() => scrollToSection('detail-card-past')}
          className="flex-1 flex flex-col items-center group cursor-pointer text-left"
        >
          <div className="w-full aspect-[1/1.64] rounded-lg p-[3px] bg-gradient-to-b from-primary/30 via-surface-container-highest to-surface-container-low shadow-lg transition-transform duration-300 group-hover:-translate-y-1 relative">
            <div className="w-full h-full rounded-md overflow-hidden relative flex flex-col justify-end p-1.5 bg-surface-container-lowest">
              <div className="absolute inset-0">
                <TarotCardArtwork card={pastCard} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/30 to-transparent" />
              <div className="relative z-10 text-center">
                <span className="font-label-md text-[9px] uppercase tracking-wider text-primary/80 block">
                  {pastCard.roman}
                </span>
                <span className="font-title-lg text-[12px] leading-tight text-on-surface block font-semibold truncate">
                  {pastCard.name}
                </span>
              </div>
            </div>
          </div>
          <span className="font-label-md text-[10px] text-on-surface-variant mt-1.5 tracking-wider uppercase font-medium">
            Quá Khứ
          </span>
        </button>

        {/* Card 2: Present (Focal Center Card) */}
        <button
          type="button"
          onClick={() => scrollToSection('detail-card-present')}
          className="flex-1 flex flex-col items-center group cursor-pointer -translate-y-2 text-left"
        >
          <div className="w-full aspect-[1/1.64] rounded-lg p-[3px] bg-gradient-to-b from-primary via-tertiary/40 to-secondary-container shadow-[0_0_24px_rgba(230,198,135,0.35)] transition-transform duration-300 group-hover:-translate-y-1 relative ring-1 ring-primary/40">
            <div className="w-full h-full rounded-md overflow-hidden relative flex flex-col justify-end p-1.5 bg-surface-container-lowest">
              <div className="absolute inset-0">
                <TarotCardArtwork card={presentCard} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/20 to-transparent" />
              <div className="relative z-10 text-center">
                <span className="font-label-md text-[10px] uppercase tracking-wider text-primary block">
                  {presentCard.roman}
                </span>
                <span className="font-title-lg text-[13px] leading-tight text-primary font-bold truncate block">
                  {presentCard.name}
                </span>
              </div>
            </div>
          </div>
          <span className="font-label-md text-[10px] text-primary font-bold tracking-wider uppercase mt-1.5">
            Hiện Tại
          </span>
        </button>

        {/* Card 3: Future */}
        <button
          type="button"
          onClick={() => scrollToSection('detail-card-future')}
          className="flex-1 flex flex-col items-center group cursor-pointer text-left"
        >
          <div className="w-full aspect-[1/1.64] rounded-lg p-[3px] bg-gradient-to-b from-primary/30 via-surface-container-highest to-surface-container-low shadow-lg transition-transform duration-300 group-hover:-translate-y-1 relative">
            <div className="w-full h-full rounded-md overflow-hidden relative flex flex-col justify-end p-1.5 bg-surface-container-lowest">
              <div className="absolute inset-0">
                <TarotCardArtwork card={futureCard} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/30 to-transparent" />
              <div className="relative z-10 text-center">
                <span className="font-label-md text-[9px] uppercase tracking-wider text-primary/80 block">
                  {futureCard.roman}
                </span>
                <span className="font-title-lg text-[12px] leading-tight text-on-surface block font-semibold truncate">
                  {futureCard.name}
                </span>
              </div>
            </div>
          </div>
          <span className="font-label-md text-[10px] text-on-surface-variant mt-1.5 tracking-wider uppercase font-medium">
            Tương Lai
          </span>
        </button>
      </div>

      {isInterpreting && !aiInterpretation ? (
        <AiReadingPending />
      ) : (
        <>
          {interpretError && !aiInterpretation && (
            <AiReadingError message={interpretError} onRetry={onRetryInterpret} />
          )}

      {/* In-Depth Interpretations */}
      <div className="space-y-space-md mb-space-xl">
        {/* Interpretation 1: Past */}
        <section
          id="detail-card-past"
          className={`rounded-xl bg-surface-container-low border border-outline-variant/30 p-4 sm:p-5 shadow-md relative overflow-hidden transition-all duration-300 ${
            highlightedId === 'detail-card-past' ? 'ring-2 ring-primary' : ''
          }`}
        >
          <div className="flex items-start justify-between mb-space-sm relative z-10">
            <div className="flex items-center gap-space-sm">
              <div className="w-9 h-9 rounded-lg bg-surface-container border border-outline-variant/40 flex items-center justify-center text-primary shadow-inner">
                <span className="material-symbols-outlined text-[19px]">{pastCard.icon}</span>
              </div>
              <div>
                <span className="font-label-md text-label-md text-on-surface-variant block uppercase font-medium">
                  1. Quá Khứ • {aiInterpretation?.pastTitle ?? pastCard.pastHeading}
                </span>
                <h3 className="font-title-lg text-title-lg text-primary">
                  {pastCard.roman} - {pastCard.name}
                </h3>
              </div>
            </div>
            <span className="font-label-md text-[11px] font-semibold text-tertiary bg-surface-container px-2.5 py-1 rounded-md border border-tertiary/20">
              {pastCard.element}
            </span>
          </div>
          <div className="space-y-2.5 relative z-10 text-on-surface">
            <p className="font-body-md text-body-md leading-relaxed text-on-surface/90">
              <strong className="text-primary font-medium">Bối cảnh &amp; Dấu ấn:</strong>{' '}
              {aiInterpretation?.pastAnalysis ?? pastCard.topicInsights[topic.id].past}
            </p>
            <p className="font-body-md text-body-md leading-relaxed text-on-surface/90">
              <strong className="text-tertiary font-medium">Chiêm tinh &amp; Bài học linh hồn:</strong>{' '}
              {pastCard.astrologyLesson}
            </p>
          </div>
        </section>

        {/* Interpretation 2: Present */}
        <section
          id="detail-card-present"
          className={`rounded-xl bg-surface-container-high border border-primary/30 p-4 sm:p-5 shadow-xl relative overflow-hidden transition-all duration-300 ring-1 ring-primary/20 ${
            highlightedId === 'detail-card-present' ? 'ring-2 ring-primary' : ''
          }`}
        >
          <div className="flex items-start justify-between mb-space-sm relative z-10">
            <div className="flex items-center gap-space-sm">
              <div className="w-9 h-9 rounded-lg bg-surface-container-lowest border border-tertiary/30 flex items-center justify-center text-tertiary shadow-[0_0_12px_rgba(128,249,249,0.2)]">
                <span className="material-symbols-outlined text-[19px]">{presentCard.icon}</span>
              </div>
              <div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-label-md text-label-md text-primary uppercase font-bold">
                    2. Hiện Tại • {aiInterpretation?.presentTitle ?? presentCard.presentHeading}
                  </span>
                  <span className="px-1.5 py-0.5 rounded text-[9px] bg-primary/20 text-primary font-bold uppercase">
                    Trọng Tâm
                  </span>
                </div>
                <h3 className="font-title-lg text-title-lg text-primary">
                  {presentCard.roman} - {presentCard.name}
                </h3>
              </div>
            </div>
            <span className="font-label-md text-[11px] font-bold text-primary bg-surface-container-lowest px-2.5 py-1 rounded-md border border-primary/30 shadow-sm">
              {presentCard.element}
            </span>
          </div>
          <div className="space-y-2.5 relative z-10 text-on-surface">
            <p className="font-body-md text-body-md leading-relaxed text-on-surface/90">
              <strong className="text-primary font-medium">Thực tại năng lượng:</strong>{' '}
              {aiInterpretation?.presentAnalysis ?? presentCard.topicInsights[topic.id].present}
            </p>
            <p className="font-body-md text-body-md leading-relaxed text-on-surface/90">
              <strong className="text-tertiary font-medium">Thần chú hiện tại:</strong>{' '}
              {aiInterpretation?.presentKeyText ?? presentCard.mantra}
            </p>
          </div>
        </section>

        {/* Interpretation 3: Future */}
        <section
          id="detail-card-future"
          className={`rounded-xl bg-surface-container-low border border-outline-variant/30 p-4 sm:p-5 shadow-md relative overflow-hidden transition-all duration-300 ${
            highlightedId === 'detail-card-future' ? 'ring-2 ring-primary' : ''
          }`}
        >
          <div className="flex items-start justify-between mb-space-sm relative z-10">
            <div className="flex items-center gap-space-sm">
              <div className="w-9 h-9 rounded-lg bg-surface-container border border-secondary/30 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[19px]">{futureCard.icon}</span>
              </div>
              <div>
                <span className="font-label-md text-label-md text-on-surface-variant block uppercase font-medium">
                  3. Tương Lai • {aiInterpretation?.futureTitle ?? futureCard.futureHeading}
                </span>
                <h3 className="font-title-lg text-title-lg text-primary">
                  {futureCard.roman} - {futureCard.name}
                </h3>
              </div>
            </div>
            <span className="font-label-md text-[11px] font-semibold text-secondary bg-surface-container px-2.5 py-1 rounded-md border border-secondary/20">
              {futureCard.element}
            </span>
          </div>
          <div className="space-y-2.5 relative z-10 text-on-surface">
            <p className="font-body-md text-body-md leading-relaxed text-on-surface/90">
              <strong className="text-primary font-medium">Bứt phá &amp; Cơ hội:</strong>{' '}
              {aiInterpretation?.futureAnalysis ?? futureCard.topicInsights[topic.id].future}
            </p>
            <p className="font-body-md text-body-md leading-relaxed text-on-surface/90">
              <strong className="text-secondary font-medium">Lời khuyên hành động:</strong>{' '}
              {aiInterpretation?.futureKeyText ?? futureCard.actionAdvice}
            </p>
          </div>
        </section>
      </div>

      {/* Oracle Summary & Soul Lesson Card */}
      <div className="rounded-2xl bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-lowest border border-primary/30 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.5)] mb-space-xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-3 relative z-10">
          <div className="flex items-center gap-space-sm">
            <span className="material-symbols-outlined text-primary text-[24px]">flare</span>
            <h4 className="font-headline-md text-headline-md text-primary">
              Lời Khuyên Vũ Trụ &amp; Bài Học Linh Hồn
            </h4>
          </div>
          <span className="font-label-md text-[10px] text-tertiary bg-surface-container-lowest px-2 py-0.5 rounded-full border border-tertiary/30 uppercase tracking-widest font-semibold">
            Ascension
          </span>
        </div>

        <blockquote className="font-body-md text-body-md text-on-surface leading-relaxed italic pl-1 my-3 relative z-10 font-serif">
          “{quote}”
        </blockquote>

        {/* Ritual / Meditation Suggestion */}
        <div className="mt-4 p-3 rounded-xl bg-surface-container-lowest/80 border border-outline-variant/30 relative z-10">
          <div className="flex items-center gap-2 text-primary mb-1">
            <span className="material-symbols-outlined text-[16px]">self_improvement</span>
            <span className="font-label-md text-[11px] font-semibold uppercase tracking-wider">
              {aiInterpretation?.ritualTitle ?? 'Nghi thức thanh tẩy & thiền gợi ý'}
            </span>
          </div>
          <p className="font-body-sm text-[12px] leading-relaxed text-on-surface-variant">
            {ritualText}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-outline-variant/30 flex items-center justify-between text-on-surface-variant relative z-10">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-tertiary text-[16px]">water_drop</span>
            <span className="font-label-md text-[11px]">Nguyên tố: {topic.dominantElement}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary text-[16px]">wb_twilight</span>
            <span className="font-label-md text-[11px] tabular-nums">Độ hòa hợp: {topic.harmony}%</span>
          </div>
        </div>
      </div>
        </>
      )}

      {/* Social Sharing Suite */}
      <div className="rounded-2xl bg-surface-container-low border border-primary/20 p-4 sm:p-5 mb-space-lg shadow-lg relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">share</span>
            <h4 className="font-title-lg text-[16px] text-primary font-semibold">
              Chia Sẻ Quẻ Bài Linh Ứng
            </h4>
          </div>
          <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">
            Story &amp; Social
          </span>
        </div>

        <p className="font-body-sm text-[12px] text-on-surface-variant mb-4">
          Lan tỏa năng lượng may mắn và lưu giữ trải bài kỳ diệu cùng bạn bè trên mạng xã hội:
        </p>

        <div className="grid grid-cols-4 gap-2.5 mb-4">
          {[
            { name: 'IG Story', icon: 'photo_camera', bg: 'from-primary-container via-surface-container-highest to-primary', text: 'text-on-primary' },
            { name: 'Facebook', icon: 'public', bg: 'from-secondary-container via-surface-container-highest to-secondary', text: 'text-on-secondary' },
            { name: 'TikTok', icon: 'play_circle', bg: 'from-tertiary-container via-surface-container-highest to-tertiary', text: 'text-on-tertiary' },
            { name: 'Zalo', icon: 'forum', bg: 'from-primary-fixed-dim via-surface-container-highest to-surface-tint', text: 'text-on-primary' },
          ].map((platform) => (
            <button
              key={platform.name}
              type="button"
              onClick={() => onSharePlatform(platform.name)}
              className="group flex flex-col items-center justify-center p-2.5 rounded-xl bg-surface-container border border-outline-variant/30 hover:border-primary/50 hover:bg-surface-container-high transition-all active:scale-95"
            >
              <div
                className={`w-10 h-10 rounded-full bg-gradient-to-tr ${platform.bg} flex items-center justify-center shadow-md mb-1.5 group-hover:scale-105 transition-transform`}
              >
                <span className={`material-symbols-outlined ${platform.text} text-[20px]`}>
                  {platform.icon}
                </span>
              </div>
              <span className="font-label-md text-[11px] text-on-surface group-hover:text-primary transition-colors">
                {platform.name}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-1 border-t border-outline-variant/20">
          <button
            type="button"
            onClick={handleDownloadClick}
            className="flex-1 py-2.5 px-3 rounded-lg bg-surface-container-high hover:bg-surface-variant border border-primary/20 text-primary text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-all"
          >
            <span className={`material-symbols-outlined text-[16px] ${downloading ? 'animate-spin' : ''}`}>
              {downloading ? 'refresh' : 'file_download'}
            </span>
            <span>{downloading ? 'Đang xuất ảnh...' : 'Tải Ảnh Story HD'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyClick}
            className="flex-1 py-2.5 px-3 rounded-lg bg-surface-container-high hover:bg-surface-variant border border-outline-variant/30 text-on-surface text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-all"
          >
            <span className="material-symbols-outlined text-[16px]">
              {copiedFeedback ? 'check' : 'content_copy'}
            </span>
            <span>{copiedFeedback ? 'Đã Sao Chép!' : 'Sao Chép Link Quẻ'}</span>
          </button>
        </div>
      </div>

      {/* Bottom Ritual Action Bar */}
      <div className="w-full flex items-center gap-space-sm mb-space-lg">
        <button
          type="button"
          onClick={onReshuffle}
          className="flex-1 h-12 rounded-xl bg-surface-container-high hover:bg-surface-variant active:scale-[0.98] transition-all flex items-center justify-center gap-space-xs text-on-surface shadow-md border border-outline-variant/30"
        >
          <span className="material-symbols-outlined text-[20px] text-secondary">cached</span>
          <span className="font-label-lg text-label-lg tracking-wider font-semibold">
            Trải Lại Quẻ Mới
          </span>
        </button>

        <button
          type="button"
          onClick={handleSaveClick}
          className="flex-1 h-12 rounded-xl bg-gradient-to-r from-primary-container via-primary to-primary-fixed-dim hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-space-xs text-on-primary shadow-[0_0_24px_rgba(230,198,135,0.35)]"
        >
          <span className="material-symbols-outlined text-[20px]">
            {savedFeedback ? 'check_circle' : 'bookmark'}
          </span>
          <span className="font-label-lg text-label-lg tracking-wider font-bold">
            {savedFeedback ? 'Đã Ghi Lại Nhật Ký' : 'Lưu Vào Nhật Ký'}
          </span>
        </button>
      </div>
    </div>
  );
};
