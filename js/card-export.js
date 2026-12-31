/**
 * Xuất ảnh "Lá Quẻ Đầu Năm" phiên bản US Tarot House (1080x1600px PNG)
 * Đính kèm logo chính thức của US Tarot House + kết quả luận sát tình huống khách chọn
 */

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function renderFortuneCardBlob({ hexagram, movingLine, tailored, visitorName }) {
  const W = 1080;
  const H = 1720;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const logoImg = await loadImage('./assets/us-tarot-logo.jpg');

  // Nền giấy kem sữa ấm đồng bộ website
  ctx.fillStyle = '#F6EFE4';
  ctx.fillRect(0, 0, W, H);

  // Dải lì xì đỏ mảnh trên cùng & dưới cùng
  ctx.fillStyle = '#C93B4B';
  ctx.fillRect(0, 0, W, 16);
  ctx.fillRect(0, H - 16, W, 16);

  // Thẻ lá quẻ trắng kem chính
  const cardX = 56;
  const cardY = 64;
  const cardW = W - 112;
  const cardH = H - 128;

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.fillStyle = '#FDFAF3';
  ctx.fill();
  ctx.strokeStyle = 'rgba(53, 33, 36, 0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Header thương hiệu US Tarot House với logo thật
  const headerY = cardY + 52;
  if (logoImg) {
    ctx.save();
    drawRoundedRect(ctx, cardX + 52, headerY, 84, 84, 20);
    ctx.clip();
    ctx.drawImage(logoImg, cardX + 52, headerY, 84, 84);
    ctx.restore();
    ctx.strokeStyle = 'rgba(53, 33, 36, 0.12)';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, cardX + 52, headerY, 84, 84, 20);
    ctx.stroke();
  }

  ctx.textAlign = 'left';
  ctx.fillStyle = '#352124';
  ctx.font = '600 34px "Quicksand", "Be Vietnam Pro", sans-serif';
  ctx.fillText('US Tarot House', cardX + 158, headerY + 38);

  ctx.fillStyle = '#7F676B';
  ctx.font = '500 24px "Be Vietnam Pro", sans-serif';
  const contextLine = visitorName
    ? `${visitorName} · ${tailored.topic.label} (${tailored.situation.label})`
    : `Gieo quẻ đầu năm · ${tailored.topic.label} (${tailored.situation.label})`;
  ctx.fillText(contextLine, cardX + 158, headerY + 74);

  // Đường kẻ mảnh phân cách header
  ctx.strokeStyle = 'rgba(53, 33, 36, 0.10)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cardX + 52, headerY + 114);
  ctx.lineTo(cardX + cardW - 52, headerY + 114);
  ctx.stroke();

  // Số quẻ + nhãn Cát Hung
  const titleBaseY = headerY + 174;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#7F676B';
  ctx.font = '500 24px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`Quẻ ${hexagram.code} / 64 · ${hexagram.han} · ${hexagram.ratingMeta.label}`, W / 2, titleBaseY);

  // Tên quẻ lớn
  ctx.fillStyle = '#352124';
  ctx.font = '600 62px "Quicksand", "Be Vietnam Pro", sans-serif';
  ctx.fillText(hexagram.name, W / 2, titleBaseY + 76);

  // Nét gạch chân vẽ tay nhẹ màu vàng bơ
  ctx.strokeStyle = '#D4941A';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(W / 2 - 110, titleBaseY + 98);
  ctx.quadraticCurveTo(W / 2, titleBaseY + 86, W / 2 + 110, titleBaseY + 96);
  ctx.stroke();

  // 6 hào Kinh Dịch gọn gàng ở giữa
  const hexStartY = titleBaseY + 132;
  const barW = 200;
  const barH = 14;
  const gapY = 24;
  const barX = W / 2 - barW / 2;

  for (let i = 0; i < 6; i++) {
    const idx = 5 - i;
    const isYang = hexagram.lines[idx] === 1;
    const isMoving = movingLine && movingLine.pos === idx + 1;
    const y = hexStartY + i * gapY;

    ctx.fillStyle = isMoving ? '#C93B4B' : '#352124';
    if (isYang) {
      drawRoundedRect(ctx, barX, y, barW, barH, 5);
      ctx.fill();
    } else {
      const half = (barW - 28) / 2;
      drawRoundedRect(ctx, barX, y, half, barH, 5);
      ctx.fill();
      drawRoundedRect(ctx, barX + half + 28, y, half, barH, 5);
      ctx.fill();
    }
    if (isMoving) {
      ctx.beginPath();
      ctx.arc(barX + barW + 22, y + barH / 2, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#C93B4B';
      ctx.fill();
    }
  }

  // Khối lời quẻ chốt thẳng tình huống
  const verdictY = hexStartY + 178;
  ctx.font = '400 28px "Be Vietnam Pro", sans-serif';
  const verdictLines = wrapText(ctx, tailored.verdict, cardW - 180).slice(0, 5);
  const verdictBoxH = 96 + verdictLines.length * 42;

  drawRoundedRect(ctx, cardX + 52, verdictY, cardW - 104, verdictBoxH, 22);
  ctx.fillStyle = '#FCEBEF';
  ctx.fill();
  ctx.strokeStyle = 'rgba(201, 59, 75, 0.30)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#9E2434';
  ctx.font = '600 24px "Be Vietnam Pro", sans-serif';
  ctx.fillText('Lời quẻ dành riêng cho bạn', cardX + 86, verdictY + 50);

  ctx.fillStyle = '#352124';
  ctx.font = '400 28px "Be Vietnam Pro", sans-serif';
  verdictLines.forEach((line, idx) => {
    ctx.fillText(line, cardX + 86, verdictY + 96 + idx * 42);
  });

  // Nên làm & Nên tránh
  let cursorY = verdictY + verdictBoxH + 40;
  const tips = [
    { dot: '#16A34A', title: 'Nên làm', text: tailored.doNow },
    { dot: '#C93B4B', title: 'Nên tránh', text: tailored.avoid },
    { dot: '#D4941A', title: tailored.timingLabel, text: tailored.timingNote },
  ];

  tips.forEach((tip) => {
    ctx.fillStyle = tip.dot;
    ctx.beginPath();
    ctx.arc(cardX + 70, cursorY + 12, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#352124';
    ctx.font = '600 24px "Be Vietnam Pro", sans-serif';
    ctx.fillText(tip.title, cardX + 96, cursorY + 20);

    ctx.fillStyle = '#664E52';
    ctx.font = '400 25px "Be Vietnam Pro", sans-serif';
    const lines = wrapText(ctx, tip.text, cardW - 180).slice(0, 2);
    lines.forEach((l, i) => {
      ctx.fillText(l, cardX + 96, cursorY + 56 + i * 36);
    });
    cursorY += 56 + lines.length * 36 + 22;
  });

  // Thơ quẻ gọn trong hộp vàng bơ (luôn đặt phía dưới tips, tuyệt đối không chồng chữ)
  const poemH = 152;
  const luckyY = cardY + cardH - 122;
  const poemY = Math.min(cursorY + 14, luckyY - poemH - 22);
  drawRoundedRect(ctx, cardX + 52, poemY, cardW - 104, poemH, 18);
  ctx.fillStyle = '#FDF3D7';
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#352124';
  ctx.font = '500 25px "Quicksand", "Be Vietnam Pro", sans-serif';
  hexagram.tho.forEach((line, idx) => {
    ctx.fillText(line, W / 2, poemY + 38 + idx * 33);
  });

  // Hàng cát lành 3 cột gọn phía đáy
  const colW = (cardW - 104) / 3;
  const luckyCols = [
    ['Màu hợp', hexagram.lucky.color],
    ['Hướng tốt', hexagram.lucky.direction],
    ['Số may mắn', hexagram.lucky.numbers],
  ];

  luckyCols.forEach(([label, val], idx) => {
    const bx = cardX + 52 + idx * colW;
    drawRoundedRect(ctx, bx + (idx > 0 ? 8 : 0), luckyY, colW - (idx > 0 ? 8 : 4), 84, 14);
    ctx.fillStyle = '#F1E8DC';
    ctx.fill();

    const cx = bx + colW / 2;
    ctx.fillStyle = '#7F676B';
    ctx.font = '500 20px "Be Vietnam Pro", sans-serif';
    ctx.fillText(label, cx, luckyY + 32);

    ctx.fillStyle = '#352124';
    ctx.font = '600 24px "Be Vietnam Pro", sans-serif';
    ctx.fillText(val, cx, luckyY + 66);
  });

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 0.94);
  });
}
