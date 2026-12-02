import React, { useState } from 'react';
import { TarotCard, TopicConfig } from '../data/tarotData';

export interface AiInterpretationData {
  pastTitle: string;
  pastAnalysis: string;
  pastKeyLabel: string;
  pastKeyText: string;
  pastStatus: string;
  presentTitle: string;
  presentAnalysis: string;
  presentKeyLabel: string;
  presentKeyText: string;
  presentStatus: string;
  futureTitle: string;
  futureAnalysis: string;
  futureKeyLabel: string;
  futureKeyText: string;
  futureStatus: string;
  soulLessonTitle: string;
  soulLessonQuote: string;
  soulLessonBody: string;
  ritualTitle: string;
  ritualDescription: string;
}

interface AiOracleModalProps {
  isOpen: boolean;
  onClose: () => void;
  topic: TopicConfig;
  cards: [TarotCard, TarotCard, TarotCard];
  initialQuestion?: string;
  onApplyAiInterpretation: (data: AiInterpretationData, question?: string) => void;
}

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

const SUGGESTED_QUESTIONS = [
  'Thông điệp quan trọng nhất từ 3 lá bài này đối với tôi là gì?',
  'Tôi nên làm gì trong 7 ngày tới để đón nhận năng lượng tích cực?',
  'Có rào cản tiềm ẩn nào tôi cần buông bỏ ở thời điểm hiện tại?',
];

export const AiOracleModal: React.FC<AiOracleModalProps> = ({
  isOpen,
  onClose,
  topic,
  cards,
  initialQuestion = '',
  onApplyAiInterpretation,
}) => {
  const [questionInput, setQuestionInput] = useState(initialQuestion);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [isGeneratingSpread, setIsGeneratingSpread] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  React.useEffect(() => {
    if (isOpen && initialQuestion) {
      setQuestionInput((prev) => (prev.trim() ? prev : initialQuestion));
    }
  }, [isOpen, initialQuestion]);

  if (!isOpen) return null;

  const spreadPayload = cards.map((card, idx) => ({
    position: idx === 0 ? 'Quá Khứ' : idx === 1 ? 'Hiện Tại' : 'Tương Lai',
    name: card.name,
    roman: card.roman,
    viName: card.viName,
    keywords: card.keywords,
    element: card.element,
  }));

  async function handleSendQuestion(promptText?: string) {
    const query = (promptText ?? questionInput).trim();
    if (!query || isSending) return;

    setErrorMsg(null);
    const nextMessages: ChatMessage[] = [...messages, { role: 'user', text: query }];
    setMessages(nextMessages);
    if (!promptText) setQuestionInput('');
    setIsSending(true);

    try {
      const res = await fetch('/api/oracle/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topic.fullTitle,
          cards: spreadPayload,
          messages,
          userMessage: query,
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        throw new Error(data.error ?? 'Không thể kết nối với AI Oracle lúc này.');
      }
      setMessages([...nextMessages, { role: 'model', text: data.reply }]);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Đã xảy ra lỗi khi hỏi AI Oracle.');
    } finally {
      setIsSending(false);
    }
  }

  async function handleDeepInterpret() {
    if (isGeneratingSpread) return;
    setErrorMsg(null);
    setIsGeneratingSpread(true);
    try {
      const res = await fetch('/api/oracle/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topic.fullTitle,
          question: questionInput.trim() || undefined,
          cards: spreadPayload,
        }),
      });
      const data = (await res.json()) as {
        interpretation?: AiInterpretationData;
        error?: string;
      };
      if (!res.ok || !data.interpretation) {
        throw new Error(data.error ?? 'Không thể tạo luận giải chuyên sâu từ AI Oracle.');
      }
      onApplyAiInterpretation(data.interpretation, questionInput.trim() || undefined);
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi kết nối AI Oracle.');
    } finally {
      setIsGeneratingSpread(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-oracle-title"
    >
      <div className="w-full max-w-2xl rounded-2xl bg-surface-container-low border border-primary/30 shadow-[0_24px_80px_rgba(0,0,0,0.75)] flex flex-col max-h-[88vh] overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-surface-container-lowest/90 border-b border-outline-variant/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined text-[22px]">psychology_alt</span>
            </div>
            <div className="min-w-0">
              <h3 id="ai-oracle-title" className="font-headline-md text-headline-md text-primary truncate">
                AI Oracle • Thấu Đáo Trải Bài
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                {topic.label} · {cards[0].name} → {cards[1].name} → {cards[2].name}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng AI Oracle"
            className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Deep Interpretation Action Card */}
          <div className="p-4 rounded-xl bg-surface-container border border-primary/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-label-md text-label-md uppercase tracking-wider text-tertiary">
                Luận Giải Cá Nhân Hóa
              </span>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Tổng hợp sâu sắc mối liên kết giữa 3 lá bài theo chủ đề <strong className="text-primary">{topic.label}</strong> và cập nhật trực tiếp lên bảng luận giải.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDeepInterpret}
              disabled={isGeneratingSpread}
              className="shrink-0 px-4 py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg whitespace-nowrap hover:shadow-[0_0_20px_rgba(255,227,174,0.4)] disabled:opacity-60 transition-all flex items-center justify-center gap-2"
            >
              <span className={`material-symbols-outlined text-[18px] ${isGeneratingSpread ? 'animate-spin' : ''}`}>
                {isGeneratingSpread ? 'sync' : 'auto_stories'}
              </span>
              <span>{isGeneratingSpread ? 'Đang kết nối...' : 'Luận Giải Chuyên Sâu'}</span>
            </button>
          </div>

          {/* Suggested Prompts */}
          {messages.length === 0 && (
            <div className="space-y-2.5">
              <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant block">
                Câu hỏi gợi ý cho quẻ bài này
              </span>
              <div className="flex flex-col gap-2">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void handleSendQuestion(q)}
                    className="text-left px-4 py-3 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-body-sm text-on-surface hover:text-primary transition-colors flex items-center justify-between gap-3"
                  >
                    <span>{q}</span>
                    <span className="material-symbols-outlined text-[18px] text-primary shrink-0">arrow_forward</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Conversation History */}
          {messages.length > 0 && (
            <div className="space-y-3">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl ${
                    msg.role === 'user'
                      ? 'bg-secondary-container/35 border border-secondary/30 ml-8 text-on-surface'
                      : 'bg-surface-container border border-primary/25 mr-4 text-on-surface'
                  }`}
                >
                  <span
                    className={`font-label-md text-[10px] uppercase tracking-wider block mb-1 ${
                      msg.role === 'user' ? 'text-secondary' : 'text-primary'
                    }`}
                  >
                    {msg.role === 'user' ? 'Câu hỏi của bạn' : 'AI Oracle'}
                  </span>
                  <p className="font-body-md text-body-md leading-relaxed whitespace-pre-line">
                    {msg.text}
                  </p>
                </div>
              ))}
              {isSending && (
                <div className="p-4 rounded-xl bg-surface-container border border-primary/20 mr-4 text-on-surface-variant flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-primary animate-spin">sync</span>
                  <span className="font-body-sm">AI Oracle đang lắng nghe rung cảm của 3 lá bài...</span>
                </div>
              )}
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-error-container/40 border border-error/40 text-error text-body-sm flex items-start gap-2.5">
              <span className="material-symbols-outlined text-[18px] shrink-0 mt-0.5">error</span>
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Input Footer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSendQuestion();
          }}
          className="p-4 bg-surface-container-lowest/90 border-t border-outline-variant/30 flex items-center gap-3"
        >
          <input
            type="text"
            value={questionInput}
            onChange={(e) => setQuestionInput(e.target.value)}
            placeholder="Đặt câu hỏi riêng về tình huống của bạn..."
            className="flex-1 bg-surface-container border border-outline-variant/40 rounded-xl px-4 py-2.5 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            disabled={!questionInput.trim() || isSending}
            className="px-4 py-2.5 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg whitespace-nowrap disabled:opacity-50 hover:shadow-[0_0_16px_rgba(255,227,174,0.4)] transition-all flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">send</span>
            <span>Gửi</span>
          </button>
        </form>
      </div>
    </div>
  );
};
