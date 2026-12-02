import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

const OPENROUTER_ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';
const OPENROUTER_FREE_MODELS = [
  'google/gemma-2-9b-it:free',
  'liquid/lfm-2.5-2.6b:free',
];

app.use(express.json({ limit: '1mb' }));

function getOpenRouterApiKey(): string | null {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_OPENROUTER_API_KEY') {
    return null;
  }
  return apiKey;
}

interface OpenRouterMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface OpenRouterResponse {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
  error?: {
    message?: string;
    code?: number | string;
  };
}

async function callOpenRouter(
  apiKey: string,
  messages: OpenRouterMessage[],
  temperature = 0.7
): Promise<string> {
  const preferred = process.env.OPENROUTER_MODEL?.trim();
  const modelsToTry = preferred
    ? [preferred, ...OPENROUTER_FREE_MODELS.filter((m) => m !== preferred)]
    : OPENROUTER_FREE_MODELS;

  const referer = process.env.APP_URL || `http://localhost:${PORT}`;
  let lastError = 'Không thể kết nối OpenRouter API.';

  for (const model of modelsToTry) {
    const response = await fetch(OPENROUTER_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': referer,
        'X-Title': 'Tarot Arcana',
      },
      body: JSON.stringify({
        model,
        messages,
        temperature,
      }),
    });

    const data = (await response.json().catch(() => ({}))) as OpenRouterResponse;

    if (response.ok) {
      const text = data.choices?.[0]?.message?.content?.trim();
      if (text) {
        return text;
      }
      lastError = `Model ${model} không trả về nội dung.`;
      continue;
    }

    lastError = data.error?.message || `OpenRouter lỗi HTTP ${response.status} (${model})`;

    // Retry with fallback free model only on model-not-found / provider-rate-limit / upstream transient errors
    if (response.status === 401 || response.status === 403) {
      throw new Error(`OPENROUTER_API_KEY không hợp lệ hoặc bị từ chối: ${lastError}`);
    }
  }

  throw new Error(lastError);
}

function extractJsonObject(rawText: string): Record<string, unknown> {
  const stripped = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();

  const firstBrace = stripped.indexOf('{');
  const lastBrace = stripped.lastIndexOf('}');
  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    throw new Error('Phản hồi từ AI Oracle không đúng định dạng JSON.');
  }

  const jsonCandidate = stripped.slice(firstBrace, lastBrace + 1);
  return JSON.parse(jsonCandidate) as Record<string, unknown>;
}

interface SpreadCardInput {
  position: string;
  name: string;
  roman: string;
  viName: string;
  keywords: string;
  element: string;
}

interface InterpretRequest {
  topic: string;
  question?: string;
  cards: SpreadCardInput[];
}

interface OracleChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface OracleChatRequest {
  topic: string;
  cards: SpreadCardInput[];
  messages: OracleChatMessage[];
  userMessage: string;
}

app.post('/api/oracle/interpret', async (req, res) => {
  try {
    const body = req.body as InterpretRequest;
    if (!body?.topic || !Array.isArray(body?.cards) || body.cards.length !== 3) {
      res.status(400).json({ error: 'Vui lòng cung cấp đủ chủ đề và 3 lá bài.' });
      return;
    }

    const apiKey = getOpenRouterApiKey();
    if (!apiKey) {
      res.status(503).json({
        error: 'Chưa cấu hình OPENROUTER_API_KEY trong phần Secrets / biến môi trường của ứng dụng.',
      });
      return;
    }

    const cardsSummary = body.cards
      .map(
        (c, idx) =>
          `Vị trí ${idx + 1} (${c.position}): ${c.roman} - ${c.name} (${c.viName}) | Nguyên tố: ${c.element} | Từ khóa: ${c.keywords}`
      )
      .join('\n');

    const prompt = `Bạn là bậc thầy Tarot Arcana tinh thông chiêm tinh học và tâm lý học chiều sâu. Luôn trả lời bằng tiếng Việt trang nhã, giàu chất thơ, sâu sắc, tôn trọng sự tự chủ của người hỏi và mang tính chữa lành.

Chủ đề trải bài: ${body.topic}
${body.question ? `Câu hỏi riêng của người xem: "${body.question}"` : 'Người xem muốn lắng nghe thông điệp tổng quan theo chủ đề.'}

Ba lá bài đã rút:
${cardsSummary}

Hãy trả về DUY NHẤT một đối tượng JSON hợp lệ (không kèm markdown \`\`\` hay văn bản giải thích bên ngoài) với đúng 20 khóa chuỗi sau:
{
  "pastTitle": "tiêu đề ngắn cho lá Quá Khứ",
  "pastAnalysis": "luận giải 2-3 câu về Quá Khứ gắn với chủ đề và câu hỏi",
  "pastKeyLabel": "Khóa Năng Lượng",
  "pastKeyText": "1 câu thông điệp cốt lõi từ quá khứ",
  "pastStatus": "trạng thái ngắn (3-6 từ)",
  "presentTitle": "tiêu đề ngắn cho lá Hiện Tại",
  "presentAnalysis": "luận giải 2-3 câu về Hiện Tại gắn với chủ đề và câu hỏi",
  "presentKeyLabel": "Thần Chú Hiện Tại",
  "presentKeyText": "1 câu thần chú tích cực trong ngoặc kép",
  "presentStatus": "trạng thái ngắn (3-6 từ)",
  "futureTitle": "tiêu đề ngắn cho lá Tương Lai",
  "futureAnalysis": "luận giải 2-3 câu về Tương Lai gắn với chủ đề và câu hỏi",
  "futureKeyLabel": "Hành Động Khuyên Nhủ",
  "futureKeyText": "1 gợi ý hành động thực tế",
  "futureStatus": "trạng thái ngắn (3-6 từ)",
  "soulLessonTitle": "tiêu đề ngắn gọn (8-12 từ) cho Lời Khuyên Vũ Trụ & Bài Học Linh Hồn",
  "soulLessonQuote": "1-2 câu thông điệp chiêm nghiệm sâu sắc",
  "soulLessonBody": "2-3 câu tổng hợp sự chuyển hóa giữa 3 lá bài",
  "ritualTitle": "tên nghi thức thanh tẩy & thiền ngắn",
  "ritualDescription": "hướng dẫn nghi thức thiền 2 phút + câu khẳng định tích cực"
}`;

    const rawReply = await callOpenRouter(
      apiKey,
      [{ role: 'user', content: prompt }],
      0.7
    );

    const parsed = extractJsonObject(rawReply);
    res.json({ interpretation: parsed });
  } catch (err) {
    console.error('Oracle interpret error (OpenRouter):', err);
    const message =
      err instanceof Error ? err.message : 'Không thể kết nối AI Oracle lúc này.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/oracle/chat', async (req, res) => {
  try {
    const body = req.body as OracleChatRequest;
    if (!body?.userMessage || !Array.isArray(body?.cards)) {
      res.status(400).json({ error: 'Thiếu câu hỏi hoặc thông tin trải bài.' });
      return;
    }

    const apiKey = getOpenRouterApiKey();
    if (!apiKey) {
      res.status(503).json({
        error: 'Chưa cấu hình OPENROUTER_API_KEY trong phần Secrets / biến môi trường của ứng dụng.',
      });
      return;
    }

    const cardsText = body.cards
      .map((c) => `${c.position}: ${c.roman} ${c.name} (${c.viName})`)
      .join(' → ');

    const contextHeader = `Bạn là AI Oracle của Tarot Arcana. Hãy trả lời bằng tiếng Việt tinh tế, đồng cảm, rõ ràng, giàu biểu tượng Tarot (khoảng 90-140 từ), liên hệ trực tiếp vào 3 lá bài dưới đây và gợi mở hướng hành động thực tế.\nBối cảnh trải bài 3 lá (${body.topic}): ${cardsText}`;

    const historyMessages: OpenRouterMessage[] = (body.messages ?? [])
      .slice(-6)
      .map((m) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.text,
      }));

    const messages: OpenRouterMessage[] = [
      {
        role: 'user',
        content:
          historyMessages.length === 0
            ? `${contextHeader}\n\nCâu hỏi của người xem: "${body.userMessage}"`
            : `${contextHeader}\n\nHãy tiếp tục giải đáp dựa trên hội thoại sau:`,
      },
      ...historyMessages,
      ...(historyMessages.length > 0
        ? [{ role: 'user' as const, content: body.userMessage }]
        : []),
    ];

    const reply = await callOpenRouter(apiKey, messages, 0.75);
    res.json({ reply });
  } catch (err) {
    console.error('Oracle chat error (OpenRouter):', err);
    const message =
      err instanceof Error ? err.message : 'Lỗi kết nối với AI Oracle.';
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tarot Arcana server running at http://localhost:${PORT}`);
  });
}

startServer();
