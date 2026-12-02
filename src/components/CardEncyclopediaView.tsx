import React, { useMemo, useState } from 'react';
import { ElementType, MAJOR_ARCANA, TarotCard } from '../data/tarotData';
import { TarotCardArtwork } from './TarotCardArtwork';

const ELEMENTS: ('Tất Cả' | ElementType)[] = ['Tất Cả', 'Lửa', 'Nước', 'Khí', 'Đất'];

export const CardEncyclopediaView: React.FC = () => {
  const [search, setSearch] = useState('');
  const [elementFilter, setElementFilter] = useState<'Tất Cả' | ElementType>('Tất Cả');
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);
  const [showReversed, setShowReversed] = useState(false);

  const filteredCards = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MAJOR_ARCANA.filter((card) => {
      const matchElement = elementFilter === 'Tất Cả' || card.element === elementFilter;
      if (!matchElement) return false;
      if (!q) return true;
      return (
        card.name.toLowerCase().includes(q) ||
        card.viName.toLowerCase().includes(q) ||
        card.roman.toLowerCase().includes(q) ||
        card.keywords.toLowerCase().includes(q) ||
        card.astrology.toLowerCase().includes(q)
      );
    });
  }, [search, elementFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-8">
      {/* Header & Controls */}
      <section className="bg-surface-container-lowest/80 backdrop-blur-md p-6 rounded-xl shadow-xl border border-outline-variant/25 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <span className="font-label-md text-label-md uppercase tracking-widest text-tertiary block mb-1">
            Thư Viện Bộ Ẩn Chính · 22 Lá Major Arcana
          </span>
          <h2 className="font-headline-lg text-headline-lg text-primary">
            Tra Cứu Ý Nghĩa &amp; Biểu Tượng Tarot
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Khám phá thông điệp xuôi, ngược, chiêm tinh học và thần chú của từng lá bài.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <span className="material-symbols-outlined text-[18px] text-outline absolute left-3 top-1/2 -translate-y-1/2">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm tên lá bài, từ khóa..."
              className="w-full sm:w-64 pl-9 pr-4 py-2 rounded-lg bg-surface-container border border-outline-variant/40 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-container">
            {ELEMENTS.map((el) => (
              <button
                key={el}
                type="button"
                onClick={() => setElementFilter(el)}
                className={`px-3 py-1.5 rounded-md font-label-md text-label-md whitespace-nowrap transition-colors ${
                  elementFilter === el
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {el}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      {filteredCards.length === 0 ? (
        <div className="rounded-xl bg-surface-container-low p-12 text-center border border-outline-variant/25">
          <span className="material-symbols-outlined text-primary text-[36px] mb-2">search_off</span>
          <h3 className="font-headline-md text-headline-md text-on-surface">
            Không tìm thấy lá bài phù hợp
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Thử xóa bộ lọc nguyên tố hoặc tìm với từ khóa khác.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
          {filteredCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                setSelectedCard(card);
                setShowReversed(false);
              }}
              className="group text-left flex flex-col rounded-xl bg-surface-container-low p-2 border border-outline-variant/25 hover:border-primary/50 hover:-translate-y-1.5 transition-all duration-300 shadow-lg hover:shadow-[0_0_24px_rgba(255,227,174,0.2)]"
            >
              <div className="w-full aspect-[3/4] rounded-lg overflow-hidden relative bg-surface-container-lowest">
                <TarotCardArtwork card={card} />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent" />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-surface-container-lowest/85 text-primary font-label-md text-[10px]">
                  {card.roman}
                </span>
              </div>
              <div className="pt-2.5 px-1 pb-1">
                <h3 className="font-title-lg text-[15px] text-primary group-hover:text-primary-fixed truncate">
                  {card.name}
                </h3>
                <p className="font-body-sm text-[12px] text-on-surface-variant truncate">
                  {card.viName} · {card.element}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Card Detail Inspection Modal */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-surface-container-low border border-primary/30 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Artwork */}
            <div className="md:w-72 shrink-0 bg-surface-container-lowest p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-outline-variant/25">
              <div
                className={`w-48 aspect-[3/4] rounded-xl overflow-hidden border border-primary/40 shadow-[0_0_30px_rgba(255,227,174,0.25)] transition-transform duration-500 ${
                  showReversed ? 'rotate-180' : ''
                }`}
              >
                <TarotCardArtwork card={selectedCard} />
              </div>

              <button
                type="button"
                onClick={() => setShowReversed((v) => !v)}
                className="mt-4 px-4 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md flex items-center gap-1.5 border border-primary/25 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">rotate_right</span>
                <span>{showReversed ? 'Xem Lá Xuôi (Upright)' : 'Xem Lá Ngược (Reversed)'}</span>
              </button>
            </div>

            {/* Right Lore Content */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-label-md text-label-md uppercase tracking-widest text-tertiary">
                    Arcana {selectedCard.roman} · {selectedCard.element} · {selectedCard.astrology}
                  </span>
                  <h3 className="font-headline-lg text-headline-lg text-primary mt-1">
                    {selectedCard.name} — {selectedCard.viName}
                  </h3>
                  <p className="font-body-sm text-body-sm text-secondary mt-0.5">
                    {selectedCard.keywords}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  aria-label="Đóng chi tiết lá bài"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-high"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              <div className="p-4 rounded-xl bg-surface-container border border-outline-variant/30 space-y-2">
                <span className="font-label-md text-label-md uppercase text-primary block">
                  {showReversed ? 'Ý Nghĩa Ngược (Reversed)' : 'Ý Nghĩa Xuôi (Upright)'}
                </span>
                <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                  {showReversed ? selectedCard.reversedMeaning : selectedCard.coreMeaning}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/25 space-y-1.5">
                <span className="font-label-md text-label-md uppercase text-tertiary block">
                  Chiêm Tinh &amp; Bài Học Linh Hồn
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {selectedCard.astrologyLesson}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-surface-container-lowest/60 border border-outline-variant/25">
                  <span className="font-label-md text-[10px] uppercase text-secondary block mb-1">
                    Thần Chú Năng Lượng
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface">{selectedCard.mantra}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-surface-container-lowest/60 border border-outline-variant/25">
                  <span className="font-label-md text-[10px] uppercase text-primary block mb-1">
                    Hành Động Khuyên Nhủ
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface">{selectedCard.actionAdvice}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
