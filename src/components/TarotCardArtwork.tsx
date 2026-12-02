import React, { useState } from 'react';
import { TarotCard } from '../data/tarotData';

interface ArtworkProps {
  card: TarotCard;
  className?: string;
}

export const TarotCardArtwork: React.FC<ArtworkProps> = ({ card, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const accentPalette =
    card.accentColor === 'primary'
      ? {
          ring: '#ffe3ae',
          glow: 'rgba(255, 227, 174, 0.35)',
          grad: 'from-[#2e2442] via-[#1b1630] to-[#0f0c1d]',
          text: 'text-primary',
        }
      : card.accentColor === 'tertiary'
        ? {
            ring: '#80f9f9',
            glow: 'rgba(128, 249, 249, 0.35)',
            grad: 'from-[#132b3b] via-[#171832] to-[#0f0c1d]',
            text: 'text-tertiary',
          }
        : {
            ring: '#c7bfff',
            glow: 'rgba(199, 191, 255, 0.35)',
            grad: 'from-[#271f4a] via-[#19152f] to-[#0f0c1d]',
            text: 'text-secondary',
          };

  if (card.imageUrl && !imgFailed) {
    return (
      <img
        src={card.imageUrl}
        alt={`Lá bài Tarot ${card.roman} ${card.name} - ${card.viName}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-b ${accentPalette.grad} relative flex flex-col items-center justify-center overflow-hidden select-none ${className}`}
    >
      {/* Celestial Starfield Backdrop */}
      <svg
        viewBox="0 0 240 320"
        className="w-full h-full opacity-95"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`halo-${card.id}`} cx="50%" cy="44%" r="48%">
            <stop offset="0%" stopColor={accentPalette.ring} stopOpacity="0.34" />
            <stop offset="60%" stopColor={accentPalette.ring} stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0f0c1d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="240" height="320" fill={`url(#halo-${card.id})`} />
        {/* Outer Filigree Frame */}
        <rect
          x="12"
          y="12"
          width="216"
          height="296"
          rx="10"
          fill="none"
          stroke={accentPalette.ring}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <rect
          x="18"
          y="18"
          width="204"
          height="284"
          rx="7"
          fill="none"
          stroke={accentPalette.ring}
          strokeOpacity="0.2"
          strokeDasharray="3 4"
          strokeWidth="1"
        />
        {/* Sacred Geometry Mandalas */}
        <circle
          cx="120"
          cy="142"
          r="72"
          fill="none"
          stroke={accentPalette.ring}
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <circle
          cx="120"
          cy="142"
          r="54"
          fill="none"
          stroke={accentPalette.ring}
          strokeOpacity="0.55"
          strokeDasharray="4 4"
          strokeWidth="1.2"
        />
        <polygon
          points="120,66 186,180 54,180"
          fill="none"
          stroke={accentPalette.ring}
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <polygon
          points="120,218 186,104 54,104"
          fill="none"
          stroke={accentPalette.ring}
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        {/* Corner Stars */}
        <circle cx="34" cy="34" r="2.2" fill={accentPalette.ring} fillOpacity="0.7" />
        <circle cx="206" cy="34" r="2.2" fill={accentPalette.ring} fillOpacity="0.7" />
        <circle cx="48" cy="78" r="1.4" fill="#e6dff8" fillOpacity="0.5" />
        <circle cx="192" cy="88" r="1.6" fill="#e6dff8" fillOpacity="0.6" />
        <circle cx="66" cy="222" r="1.5" fill={accentPalette.ring} fillOpacity="0.5" />
        <circle cx="176" cy="212" r="1.5" fill="#80f9f9" fillOpacity="0.55" />
      </svg>

      {/* Center Emblem */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pb-8 pointer-events-none">
        <div
          className="w-16 h-16 rounded-full bg-surface-container-lowest/85 border flex items-center justify-center shadow-lg"
          style={{
            borderColor: accentPalette.ring,
            boxShadow: `0 0 24px ${accentPalette.glow}`,
          }}
        >
          <span className={`material-symbols-outlined text-[30px] ${accentPalette.text}`}>
            {card.icon}
          </span>
        </div>
        <span className="mt-2 font-label-md text-[10px] uppercase tracking-[0.22em] text-on-surface-variant">
          {card.element} · {card.roman}
        </span>
      </div>
    </div>
  );
};

interface FlipCardProps {
  card: TarotCard;
  slotIndex: 0 | 1 | 2;
  isFaceUp: boolean;
  shimmerKey: number;
  onFlip: () => void;
  variant?: 'desktop' | 'compact';
}

const SLOT_META = [
  {
    positionLabel: 'Vị Trí I',
    timeLabel: 'Quá Khứ',
    backTitle: 'Cánh Cổng Quá Khứ',
    backSubtitle: 'Chạm để lật mở thông điệp tiền duyên',
    backIcon: 'nightlight_round',
    accentText: 'text-secondary',
    tagBg: 'bg-surface-container text-secondary',
    frameGrad: 'from-primary/40 via-secondary/30 to-surface-container-high',
    backGrad: 'from-primary/50 via-secondary/40 to-surface-container-highest',
    backBorder: 'border-primary/30',
    glowBg: 'from-secondary/40 via-primary/30 to-secondary/40',
    shadowClass: 'shadow-[0_10px_35px_rgba(67,45,178,0.25)] hover:shadow-[0_0_35px_rgba(199,191,255,0.4)]',
  },
  {
    positionLabel: 'Vị Trí II',
    timeLabel: 'Hiện Tại',
    backTitle: 'Tâm Điểm Hiện Tại',
    backSubtitle: 'Ánh sáng dẫn lối linh hồn đang hiển lộ',
    backIcon: 'sparkles',
    accentText: 'text-primary',
    tagBg: 'bg-primary/20 text-primary',
    frameGrad: 'from-primary via-tertiary/40 to-surface-container-highest',
    backGrad: 'from-primary via-tertiary to-secondary',
    backBorder: 'border-2 border-primary/50',
    glowBg: 'from-primary/50 via-tertiary/40 to-primary/50',
    shadowClass: 'shadow-[0_0_40px_rgba(255,227,174,0.4)] hover:shadow-[0_0_55px_rgba(128,249,249,0.6)]',
  },
  {
    positionLabel: 'Vị Trí III',
    timeLabel: 'Tương Lai',
    backTitle: 'Cánh Cổng Tương Lai',
    backSubtitle: 'Chạm để lật mở hướng đi định mệnh',
    backIcon: 'flight_takeoff',
    accentText: 'text-tertiary',
    tagBg: 'bg-surface-container text-tertiary',
    frameGrad: 'from-tertiary/40 via-primary/20 to-surface-container-high',
    backGrad: 'from-tertiary/50 via-primary/30 to-surface-container-highest',
    backBorder: 'border-tertiary/40',
    glowBg: 'from-tertiary/40 via-primary/30 to-tertiary/40',
    shadowClass: 'shadow-[0_10px_35px_rgba(97,220,220,0.2)] hover:shadow-[0_0_35px_rgba(128,249,249,0.45)]',
  },
] as const;

export const TarotFlipCard3D: React.FC<FlipCardProps> = ({
  card,
  slotIndex,
  isFaceUp,
  shimmerKey,
  onFlip,
  variant = 'desktop',
}) => {
  const meta = SLOT_META[slotIndex];
  const isCenter = slotIndex === 1;

  if (variant === 'compact') {
    return (
      <div
        className={`flex flex-col items-center group cursor-pointer ${isCenter ? '-translate-y-1' : ''}`}
        onClick={onFlip}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onFlip();
          }
        }}
        aria-label={`${meta.timeLabel}: ${isFaceUp ? card.name : 'Chạm lật lá bài'}`}
      >
        <div
          className={`w-full aspect-[1/1.64] relative transform-style-3d transition-transform duration-700 rounded-xl ${
            isFaceUp ? '' : 'rotate-y-180'
          } ${isCenter ? 'animate-celestial-glow' : 'shadow-[0_8px_24px_rgba(11,8,25,0.7)]'}`}
        >
          {/* Front Face */}
          <div
            className={`absolute inset-0 w-full h-full rounded-xl bg-surface-container-low p-1.5 backface-hidden flex flex-col border ${
              isCenter ? 'border-primary/50' : slotIndex === 2 ? 'border-tertiary/50' : 'border-secondary/35'
            }`}
          >
            <div className="relative w-full h-full rounded-lg overflow-hidden bg-surface-container-lowest flex flex-col">
              <div className="flex-1 relative overflow-hidden">
                <TarotCardArtwork card={card} />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/20 to-transparent" />
              </div>
              <div className="p-2 bg-surface-container-lowest/95 text-center relative z-10">
                <span className={`font-label-md text-[10px] tracking-wider uppercase block ${meta.accentText}`}>
                  {card.roman}
                </span>
                <span className="font-title-lg text-[12px] leading-tight text-primary block truncate">
                  {card.name}
                </span>
                <span className="font-body-sm text-[10px] text-on-surface-variant block truncate mt-0.5">
                  {isFaceUp ? (isCenter ? 'Khai mở' : slotIndex === 0 ? 'Đã định vị' : 'Đã hoàn tất') : ''}
                </span>
              </div>
            </div>
          </div>

          {/* Back Face */}
          <div className="absolute inset-0 w-full h-full rounded-xl bg-surface-container/90 p-1.5 backface-hidden rotate-y-180 flex flex-col items-center justify-center text-center border border-tertiary/40">
            <div className="relative w-full h-full rounded-lg bg-surface-container-lowest/85 flex flex-col items-center justify-center p-2 text-center border border-dashed border-tertiary/40">
              <div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center mb-1.5 shadow-[0_0_12px_rgba(128,249,249,0.3)]">
                <span className="material-symbols-outlined text-tertiary text-[18px]">touch_app</span>
              </div>
              <span className="font-label-md text-[10px] text-primary leading-tight font-medium">
                Chạm lật lá {slotIndex + 1}
              </span>
            </div>
          </div>
        </div>
        <span className={`mt-2 font-title-lg text-body-sm tracking-wide ${meta.accentText}`}>
          {meta.timeLabel}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`group flex flex-col items-center w-full max-w-xs transition-transform duration-300 hover:-translate-y-2 ${
        isCenter ? 'md:-mt-4' : ''
      }`}
    >
      <div className="flex items-center gap-space-xs mb-space-md">
        <span className={`font-label-lg text-label-lg uppercase tracking-wider ${meta.accentText}`}>
          {meta.positionLabel}
        </span>
        <span className="text-on-surface-variant font-label-md">•</span>
        <span
          className={`font-label-lg text-label-lg uppercase ${
            isCenter ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          {meta.timeLabel}
        </span>
      </div>

      {/* 3D Perspective Card Container */}
      <div
        className={`relative perspective-1200 w-64 h-96 cursor-pointer ${isCenter ? 'md:scale-105' : ''}`}
        onClick={onFlip}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onFlip();
          }
        }}
        aria-label={`${meta.positionLabel} (${meta.timeLabel}): ${isFaceUp ? card.name : 'Chạm để lật mở'}`}
      >
        {/* Shimmer burst container */}
        {shimmerKey > 0 && (
          <div
            key={shimmerKey}
            className={`absolute -inset-4 rounded-2xl bg-gradient-to-r ${meta.glowBg} blur-xl pointer-events-none shimmer-burst`}
          />
        )}

        <div
          className={`card-flip-inner w-full h-full transform-style-3d relative rounded-xl ${
            meta.shadowClass
          } ${isFaceUp ? '' : 'card-flipped'}`}
        >
          {/* CARD FRONT (Face side) */}
          <div
            className={`absolute inset-0 w-full h-full rounded-xl p-space-xs bg-gradient-to-b ${meta.frameGrad} backface-hidden`}
          >
            <div className="w-full h-full rounded-lg overflow-hidden relative flex flex-col bg-surface-container-lowest">
              <div className="w-full h-64 relative overflow-hidden">
                <TarotCardArtwork card={card} />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-black/20" />
              </div>

              <div className="p-space-md flex flex-col justify-end flex-grow relative z-10">
                <div className="flex items-center justify-between">
                  <span
                    className={`font-label-md text-label-md uppercase tracking-widest ${
                      isCenter ? 'text-primary' : 'text-tertiary'
                    }`}
                  >
                    Arcana {card.roman}
                  </span>
                  <span
                    className={`material-symbols-outlined text-[18px] ${
                      isCenter ? 'text-primary' : 'text-tertiary'
                    }`}
                  >
                    {card.icon}
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary mt-space-xs">
                  {card.name}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs truncate">
                  {card.viName} • {card.keywords}
                </p>
              </div>

              {/* Quick flip badge button */}
              <button
                aria-label="Lật úp bài"
                className={`absolute top-2 right-2 w-8 h-8 rounded-full backdrop-blur flex items-center justify-center hover:scale-110 transition-transform shadow-md ${
                  isCenter
                    ? 'bg-primary/30 text-primary'
                    : slotIndex === 2
                      ? 'bg-surface-container-highest/80 text-tertiary'
                      : 'bg-surface-container-highest/80 text-primary'
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  onFlip();
                }}
                type="button"
              >
                <span className="material-symbols-outlined text-[16px]">3d_rotation</span>
              </button>
            </div>
          </div>

          {/* CARD BACK (Mystical celestial reverse side) */}
          <div
            className={`absolute inset-0 w-full h-full rounded-xl p-space-xs bg-gradient-to-b ${meta.backGrad} rotate-y-180 backface-hidden`}
          >
            <div
              className={`w-full h-full rounded-lg bg-[#0e0b19] border ${meta.backBorder} flex flex-col items-center justify-between p-space-md relative overflow-hidden`}
            >
              {/* Sacred geometry background ornament */}
              <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
                <div
                  className="w-48 h-48 rounded-full border border-primary/40 border-dashed animate-spin"
                  style={{ animationDuration: '40s' }}
                />
                <div className="absolute w-36 h-36 border border-secondary rotate-45" />
                <div className="absolute w-36 h-36 border border-tertiary -rotate-45" />
              </div>

              <div className="flex items-center justify-between w-full relative z-10">
                <span className={`font-label-md text-label-md uppercase tracking-widest ${meta.accentText}`}>
                  TAROT ARCANA
                </span>
                <span className={`material-symbols-outlined text-[18px] ${meta.accentText}`}>
                  {isCenter ? 'flare' : 'auto_awesome'}
                </span>
              </div>

              <div className="flex flex-col items-center gap-space-xs text-center relative z-10">
                <div
                  className={`rounded-full bg-surface-container-high/80 border flex items-center justify-center ${
                    isCenter
                      ? 'w-20 h-20 border-2 border-primary shadow-[0_0_30px_rgba(255,227,174,0.5)]'
                      : 'w-16 h-16 border-primary/40 shadow-[0_0_20px_rgba(255,227,174,0.3)]'
                  }`}
                >
                  <span className={`material-symbols-outlined text-[32px] ${meta.accentText}`}>
                    {meta.backIcon}
                  </span>
                </div>
                <span className={`font-title-lg text-title-lg mt-space-xs ${meta.accentText}`}>
                  {meta.backTitle}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant max-w-[175px]">
                  {meta.backSubtitle}
                </span>
              </div>

              <div
                className={`w-full flex items-center justify-center gap-space-xs font-label-md text-label-md tracking-wider relative z-10 ${meta.accentText}`}
              >
                <span className="material-symbols-outlined text-[14px]">touch_app</span>
                <span>CHẠM ĐỂ KHAI MỞ</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Archetype Label & Flip Action */}
      <div className="mt-space-md flex flex-col items-center gap-space-xs">
        <span className={`inline-block px-space-md py-space-xs rounded-full text-label-md uppercase font-label-md tracking-wider ${meta.tagBg}`}>
          {isFaceUp ? card.archetypeTag : 'Chưa Khai Mở'}
        </span>
        <button
          type="button"
          className="text-xs text-primary/80 hover:text-primary flex items-center gap-1 mt-1 transition-colors"
          onClick={onFlip}
        >
          <span className="material-symbols-outlined text-[14px]">flip</span>
          <span className="font-label-md">{isFaceUp ? 'Lật / Xem mặt sau' : 'Khai mở lá bài'}</span>
        </button>
      </div>
    </div>
  );
};
