import { TarotCard, TopicConfig } from '../data/tarotData';

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

export function exportTarotStoryPng(
  topic: TopicConfig,
  cards: [TarotCard, TarotCard, TarotCard],
  quote: string
): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Midnight Indigo Gradient Background
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 1920);
  bgGrad.addColorStop(0, '#0f0c1d');
  bgGrad.addColorStop(0.5, '#141122');
  bgGrad.addColorStop(1, '#1c192b');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 1920);

  // Subtle Ambient Orbs
  const orb1 = ctx.createRadialGradient(540, 320, 40, 540, 320, 480);
  orb1.addColorStop(0, 'rgba(255, 227, 174, 0.18)');
  orb1.addColorStop(1, 'rgba(20, 17, 34, 0)');
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, 1080, 900);

  const orb2 = ctx.createRadialGradient(840, 1300, 20, 840, 1300, 460);
  orb2.addColorStop(0, 'rgba(128, 249, 249, 0.12)');
  orb2.addColorStop(1, 'rgba(20, 17, 34, 0)');
  ctx.fillStyle = orb2;
  ctx.fillRect(200, 800, 880, 1120);

  // Outer Gilded Border
  ctx.strokeStyle = 'rgba(230, 198, 135, 0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, 984, 1824);
  ctx.strokeStyle = 'rgba(199, 191, 255, 0.18)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(64, 64, 952, 1792);

  // Brand Header
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe3ae';
  ctx.font = '600 42px "Playfair Display", Georgia, serif';
  ctx.fillText('TAROT ARCANA', 540, 155);

  ctx.fillStyle = '#d0c5b5';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `CHỦ ĐỀ ${topic.label.toUpperCase()}  •  QUÁ KHỨ · HIỆN TẠI · TƯƠNG LAI`,
    540,
    205
  );

  // Main Headline
  ctx.fillStyle = '#ffe3ae';
  ctx.font = '600 60px "Playfair Display", Georgia, serif';
  ctx.fillText('Thông Điệp Vũ Trụ', 540, 310);

  // Aura Metric Strip
  ctx.fillStyle = 'rgba(32, 29, 47, 0.9)';
  ctx.beginPath();
  ctx.roundRect(110, 360, 860, 110, 20);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 227, 174, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const metrics = [
    { label: 'TẦN SỐ', value: topic.frequency, color: '#80f9f9', x: 255 },
    { label: 'NGUYÊN TỐ', value: topic.dominantElement, color: '#ffe3ae', x: 540 },
    { label: 'HÀI HÒA', value: `${topic.harmony}%`, color: '#c7bfff', x: 825 },
  ];
  metrics.forEach((m) => {
    ctx.fillStyle = '#998f81';
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(m.label, m.x, 405);
    ctx.fillStyle = m.color;
    ctx.font = '700 28px "Playfair Display", Georgia, serif';
    ctx.fillText(m.value, m.x, 445);
  });

  // 3 Tarot Card Panels
  const positions = ['VỊ TRÍ I • QUÁ KHỨ', 'VỊ TRÍ II • HIỆN TẠI', 'VỊ TRÍ III • TƯƠNG LAI'];
  const cardWidth = 276;
  const cardHeight = 450;
  const startX = 96;
  const gap = 30;

  cards.forEach((card, idx) => {
    const x = startX + idx * (cardWidth + gap);
    const y = idx === 1 ? 545 : 575;

    ctx.fillStyle = idx === 1 ? '#2b283a' : '#1c192b';
    ctx.beginPath();
    ctx.roundRect(x, y, cardWidth, cardHeight, 22);
    ctx.fill();

    ctx.strokeStyle =
      idx === 1 ? 'rgba(255, 227, 174, 0.85)' : 'rgba(199, 191, 255, 0.4)';
    ctx.lineWidth = idx === 1 ? 3 : 1.5;
    ctx.stroke();

    // Inner sacred geometry circle
    ctx.strokeStyle =
      idx === 1 ? 'rgba(255, 227, 174, 0.45)' : 'rgba(128, 249, 249, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x + cardWidth / 2, y + 175, 68, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x + cardWidth / 2, y + 175, 48, 0, Math.PI * 2);
    ctx.stroke();

    // Roman numeral inside emblem
    ctx.fillStyle = idx === 1 ? '#ffe3ae' : '#80f9f9';
    ctx.font = '700 34px "Playfair Display", Georgia, serif';
    ctx.fillText(card.roman, x + cardWidth / 2, y + 187);

    // Position tag
    ctx.fillStyle = idx === 1 ? '#ffe3ae' : '#c7bfff';
    ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(positions[idx], x + cardWidth / 2, y + 52);

    // Card Name
    ctx.fillStyle = '#ffe3ae';
    ctx.font = '600 30px "Playfair Display", Georgia, serif';
    ctx.fillText(card.name, x + cardWidth / 2, y + 315);

    ctx.fillStyle = '#e6dff8';
    ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(card.viName, x + cardWidth / 2, y + 350);

    ctx.fillStyle = '#d0c5b5';
    ctx.font = '400 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(card.keywords, x + cardWidth / 2, y + 392);
  });

  // Cosmic Advice Card
  ctx.fillStyle = 'rgba(28, 25, 43, 0.95)';
  ctx.beginPath();
  ctx.roundRect(100, 1120, 880, 520, 28);
  ctx.fill();
  ctx.strokeStyle = 'rgba(230, 198, 135, 0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#80f9f9';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('LỜI KHUYÊN VŨ TRỤ & BÀI HỌC LINH HỒN', 540, 1190);

  ctx.fillStyle = '#ffe3ae';
  ctx.font = 'italic 32px "Playfair Display", Georgia, serif';
  const nextY = wrapText(ctx, `“${quote}”`, 540, 1275, 760, 48);

  ctx.fillStyle = '#d0c5b5';
  ctx.font = '400 23px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `${cards[0].name}  →  ${cards[1].name}  →  ${cards[2].name}`,
    540,
    Math.max(nextY + 45, 1560)
  );

  // Footer watermark
  ctx.fillStyle = '#998f81';
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Tarot Arcana • Di sản huyền học tinh tú và tĩnh lặng', 540, 1790);

  const link = document.createElement('a');
  link.download = `tarot-arcana-${topic.id}-story.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
