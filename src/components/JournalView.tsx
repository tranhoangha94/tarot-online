import React, { useState } from 'react';
import { getCardById, getTopicById, SavedReading } from '../data/tarotData';

interface JournalViewProps {
  entries: SavedReading[];
  onLoadReading: (entry: SavedReading) => void;
  onUpdateNote: (id: string, note: string) => void;
  onDeleteEntry: (id: string) => void;
  onGoToSpread: () => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  entries,
  onLoadReading,
  onUpdateNote,
  onDeleteEntry,
  onGoToSpread,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState('');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-6">
      <section className="bg-surface-container-lowest/80 backdrop-blur-md p-6 rounded-xl shadow-xl border border-outline-variant/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-label-md text-label-md uppercase tracking-widest text-secondary block mb-1">
            Lưu Trữ Nội Tâm · Riêng Tư Trên Thiết Bị
          </span>
          <h2 className="font-headline-lg text-headline-lg text-primary">
            Nhật Ký Trải Bài Tarot
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Xem lại những quẻ bài đã rút, ghi chú cảm nhận cá nhân và theo dõi hành trình chuyển hóa của bạn.
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToSpread}
          className="shrink-0 px-4 py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg whitespace-nowrap hover:shadow-[0_0_20px_rgba(255,227,174,0.35)] transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px]">style</span>
          <span>Bốc Quẻ Mới</span>
        </button>
      </section>

      {entries.length === 0 ? (
        <div className="rounded-xl bg-surface-container-low p-12 text-center border border-outline-variant/25 space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-surface-container flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[28px]">bookmark_border</span>
          </div>
          <h3 className="font-headline-md text-headline-md text-on-surface">
            Nhật ký trải bài đang trống
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
            Sau khi rút và lật mở 3 lá bài ở màn hình chính, nhấn “Lưu Vào Nhật Ký” để lưu lại thông điệp vũ trụ tại đây.
          </p>
          <button
            type="button"
            onClick={onGoToSpread}
            className="px-5 py-2.5 rounded-lg bg-surface-container-high text-primary font-label-lg text-label-lg hover:bg-surface-bright transition-colors"
          >
            Trở Về Bàn Trải Bài
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry) => {
            const topic = getTopicById(entry.topicId);
            const cards = entry.cardIds.map((id) => getCardById(id));
            const dateLabel = new Date(entry.createdAt).toLocaleString('vi-VN', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <article
                key={entry.id}
                className="rounded-xl bg-surface-container-low border border-outline-variant/30 p-5 shadow-lg space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-lg leading-none">{topic.emoji}</span>
                    <span className="font-title-lg text-title-lg text-primary">
                      {entry.topicLabel}
                    </span>
                    <span className="text-on-surface-variant font-body-sm">·</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant tabular-nums">
                      {dateLabel}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onLoadReading(entry)}
                      className="px-3.5 py-1.5 rounded-lg bg-primary/15 hover:bg-primary/25 text-primary font-label-md text-label-md border border-primary/30 transition-colors flex items-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-[16px]">auto_stories</span>
                      <span>Mở Lại Quẻ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(entry.id)}
                      aria-label="Xóa mục nhật ký"
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/30 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  </div>
                </div>

                {/* 3 Cards Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {cards.map((card, idx) => (
                    <div
                      key={`${entry.id}-${card.id}-${idx}`}
                      className="p-3 rounded-lg bg-surface-container border border-outline-variant/25 flex items-center gap-3"
                    >
                      <div className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[18px]">{card.icon}</span>
                      </div>
                      <div className="min-w-0">
                        <span className="font-label-md text-[10px] uppercase text-tertiary block">
                          {idx === 0 ? 'Quá Khứ' : idx === 1 ? 'Hiện Tại' : 'Tương Lai'} · {card.roman}
                        </span>
                        <span className="font-title-lg text-[15px] text-primary block truncate">
                          {card.name}
                        </span>
                        <span className="font-body-sm text-[11px] text-on-surface-variant block truncate">
                          {card.viName}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {entry.aiSummary && (
                  <p className="font-body-sm text-body-sm text-on-surface-variant italic">
                    “{entry.aiSummary}”
                  </p>
                )}

                {/* Personal Note Editor */}
                {editingId === entry.id ? (
                  <div className="space-y-2 pt-1">
                    <textarea
                      value={draftNote}
                      onChange={(e) => setDraftNote(e.target.value)}
                      rows={2}
                      placeholder="Ghi lại cảm nhận hoặc sự kiện thực tế liên quan đến quẻ bài này..."
                      className="w-full rounded-lg bg-surface-container-lowest border border-primary/40 p-3 text-body-sm text-on-surface focus:outline-none"
                    />
                    <div className="flex items-center gap-2 justify-end">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-3 py-1.5 rounded-lg text-body-sm text-on-surface-variant hover:text-on-surface"
                      >
                        Hủy
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateNote(entry.id, draftNote.trim());
                          setEditingId(null);
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md"
                      >
                        Lưu Ghi Chú
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3 pt-1 border-t border-outline-variant/20">
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {entry.note ? (
                        <>
                          <strong className="text-secondary font-medium">Ghi chú: </strong>
                          {entry.note}
                        </>
                      ) : (
                        'Chưa có ghi chú cá nhân cho lần trải bài này.'
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(entry.id);
                        setDraftNote(entry.note ?? '');
                      }}
                      className="shrink-0 text-xs text-primary hover:underline font-label-md flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-[14px]">edit</span>
                      <span>{entry.note ? 'Sửa ghi chú' : 'Thêm ghi chú'}</span>
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
