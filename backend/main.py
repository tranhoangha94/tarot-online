from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field

from backend.oracle import OracleConfigError, active_provider_label, complete_oracle, extract_json_object

load_dotenv(Path(__file__).resolve().parents[1] / ".env")

app = FastAPI(title="Tarot Arcana Oracle")


@app.get("/health")
def health() -> dict[str, bool]:
    return {"ok": True}

INTERPRET_PROMPT = """Bạn là bậc thầy Tarot Arcana tinh thông chiêm tinh học và tâm lý học chiều sâu. Luôn trả lời bằng tiếng Việt trang nhã, giàu chất thơ, sâu sắc, tôn trọng sự tự chủ của người hỏi và mang tính chữa lành.

Chủ đề trải bài: {topic}
{question_line}

Ba lá bài đã rút:
{cards_summary}

Hãy trả về DUY NHẤT một đối tượng JSON hợp lệ (không kèm markdown ``` hay văn bản giải thích bên ngoài) với đúng 20 khóa chuỗi sau:
{{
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
}}"""


class SpreadCard(BaseModel):
    position: str
    name: str
    roman: str
    viName: str
    keywords: str
    element: str


class InterpretRequest(BaseModel):
    topic: str
    question: str | None = None
    cards: list[SpreadCard] = Field(min_length=3, max_length=3)


class ChatTurn(BaseModel):
    role: str
    text: str


class ChatRequest(BaseModel):
    topic: str = ""
    cards: list[SpreadCard]
    messages: list[ChatTurn] = []
    userMessage: str


def _error(status_code: int, message: str) -> JSONResponse:
    return JSONResponse(status_code=status_code, content={"error": message})


@app.post("/api/oracle/interpret")
async def interpret(body: InterpretRequest):
    cards_summary = "\n".join(
        f"Vị trí {index} ({card.position}): {card.roman} - {card.name} ({card.viName}) | Nguyên tố: {card.element} | Từ khóa: {card.keywords}"
        for index, card in enumerate(body.cards, start=1)
    )
    question_line = (
        f'Câu hỏi riêng của người xem: "{body.question}"'
        if body.question
        else "Người xem muốn lắng nghe thông điệp tổng quan theo chủ đề."
    )
    prompt = INTERPRET_PROMPT.format(
        topic=body.topic,
        question_line=question_line,
        cards_summary=cards_summary,
    )
    try:
        raw_reply = await complete_oracle([{"role": "user", "content": prompt}], 0.7)
        return {"interpretation": extract_json_object(raw_reply)}
    except OracleConfigError as exc:
        return _error(503, str(exc))
    except Exception as exc:
        print("Oracle interpret error:", exc)
        return _error(500, str(exc) or "Không thể kết nối AI Oracle lúc này.")


@app.post("/api/oracle/chat")
async def chat(body: ChatRequest):
    if not body.userMessage.strip():
        return _error(400, "Thiếu câu hỏi hoặc thông tin trải bài.")

    cards_text = " → ".join(
        f"{card.position}: {card.roman} {card.name} ({card.viName})" for card in body.cards
    )
    context_header = (
        "Bạn là AI Oracle của Tarot Arcana. Hãy trả lời bằng tiếng Việt tinh tế, đồng cảm, rõ ràng, "
        "giàu biểu tượng Tarot (khoảng 90-140 từ), liên hệ trực tiếp vào 3 lá bài dưới đây và gợi mở hướng hành động thực tế.\n"
        f"Bối cảnh trải bài 3 lá ({body.topic}): {cards_text}"
    )
    history = [
        {
            "role": "user" if turn.role == "user" else "assistant",
            "content": turn.text,
        }
        for turn in body.messages[-6:]
    ]
    if not history:
        messages = [
            {
                "role": "user",
                "content": f'{context_header}\n\nCâu hỏi của người xem: "{body.userMessage}"',
            }
        ]
    else:
        messages = [
            {
                "role": "user",
                "content": f"{context_header}\n\nHãy tiếp tục giải đáp dựa trên hội thoại sau:",
            },
            *history,
            {"role": "user", "content": body.userMessage},
        ]

    try:
        reply = await complete_oracle(messages, 0.75)
        return {"reply": reply}
    except OracleConfigError as exc:
        return _error(503, str(exc))
    except Exception as exc:
        print("Oracle chat error:", exc)
        return _error(500, str(exc) or "Lỗi kết nối với AI Oracle.")


@app.on_event("startup")
async def log_provider() -> None:
    print(f"AI Oracle provider: {active_provider_label()}")
