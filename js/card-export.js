/**
 * Xuất ảnh "Lá Quẻ Đầu Năm" phiên bản US Tarot House (1080x1720px PNG)
 * Gồm logo US Tarot House, tên & cung hoàng đạo, 6 hào, tổng quan năm mới, 4 mặt chính & thơ quẻ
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

export async function renderFortuneCardBlob({ hexagram, movingLine, overviewData }) {
  const W = 1080;
  const H = 1760;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const logoImg = await loadImage('./assets/us-tarot-logo.jpg');

  // Nền giấy kem sữa ấm
  ctx.fillStyle = '#F6EFE4';
  ctx.fillRect(0, 0, W, H);

  // Dải lì xì đỏ mảnh trên cùng & dưới cùng
  ctx.fillStyle = '#C93B4B';
  ctx.fillRect(0, 0, W, 16);
  ctx.fillRect(0, H - 16, W, 16);

  // Thẻ lá quẻ trắng kem chính
  const cardX = 56;
  const cardY = 60;
  const cardW = W - 112;
  const cardH = H - 120;

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.fillStyle = '#FDFAF3';
  ctx.fill();
  ctx.strokeStyle = 'rgba(53, 33, 36, 0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Header US Tarot House với logo chính thức
  const headerY = cardY + 48;
  if (logoImg) {
    ctx.save();
    drawRoundedRect(ctx, cardX + 52, headerY, 80, 80, 18);
    ctx.clip();
    ctx.drawImage(logoImg, cardX + 52, headerY, 80, 80);
    ctx.restore();
    ctx.strokeStyle = 'rgba(53, 33, 36, 0.12)';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, cardX + 52, headerY, 80, 80, 18);
    ctx.stroke();
  }

  ctx.textAlign = 'left';
  ctx.fillStyle = '#352124';
  ctx.font = '600 34px "Quicksand", "Be Vietnam Pro", sans-serif';
  ctx.fillText('US Tarot House', cardX + 152, headerY + 36);

  ctx.fillStyle = '#7F676B';
  ctx.font = '500 23px "Be Vietnam Pro", sans-serif';
  ctx.fillText(overviewData.contextLine, cardX + 152, headerY + 70);

  // Đường kẻ phân cách
  ctx.strokeStyle = 'rgba(53, 33, 36, 0.10)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cardX + 52, headerY + 108);
  ctx.lineTo(cardX + cardW - 52, headerY + 108);
  ctx.stroke();

  // Số quẻ & Tên quẻ
  const titleBaseY = headerY + 162;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#7F676B';
  ctx.font = '500 23px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`Quẻ ${hexagram.code} / 64 · ${hexagram.han} · ${hexagram.ratingMeta.label}`, W / 2, titleBaseY);

  ctx.fillStyle = '#352124';
  ctx.font = '600 58px "Quicksand", "Be Vietnam Pro", sans-serif';
  ctx.fillText(hexagram.name, W / 2, titleBaseY + 70);

  // Nét gạch chân vẽ tay nhẹ
  ctx.strokeStyle = '#D4941A';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(W / 2 - 104, titleBaseY + 90);
  ctx.quadraticCurveTo(W / 2, titleBaseY + 80, W / 2 + 104, titleBaseY + 88);
  ctx.stroke();

  // 6 hào Kinh Dịch
  const hexStartY = titleBaseY + 120;
  const barW = 192;
  const barH = 13;
  const gapY = 22;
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
      const half = (barW - 26) / 2;
      drawRoundedRect(ctx, barX, y, half, barH, 5);
      ctx.fill();
      drawRoundedRect(ctx, barX + half + 26, y, half, barH, 5);
      ctx.fill();
    }
    if (isMoving) {
      ctx.beginPath();
      ctx.arc(barX + barW + 20, y + barH / 2, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#C93B4B';
      ctx.fill();
    }
  }

  // Khối Tổng quan đầu năm
  const overviewY = hexStartY + 160;
  ctx.font = '400 25px "Be Vietnam Pro", sans-serif';
  const ovLines = wrapText(ctx, overviewData.overview, cardW - 170).slice(0, 4);
  const ovBoxH = 82 + ovLines.length * 36;

  drawRoundedRect(ctx, cardX + 52, overviewY, cardW - 104, ovBoxH, 20);
  ctx.fillStyle = '#FCEBEF';
  ctx.fill();
  ctx.strokeStyle = 'rgba(201, 59, 75, 0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#9E2434';
  ctx.font = '600 22px "Be Vietnam Pro", sans-serif';
  ctx.fillText('Tổng quan năm mới', cardX + 82, overviewY + 44);

  ctx.fillStyle = '#352124';
  ctx.font = '400 25px "Be Vietnam Pro", sans-serif';
  ovLines.forEach((l, i) => {
    ctx.fillText(l, cardX + 82, overviewY + 84 + i * 36);
  });

  // 4 phương diện súc tích
  const dotColors = {
    career: '#2563EB',
    money: '#D4941A',
    love: '#C93B4B',
    health: '#16A34A',
  };
  let cursorY = overviewY + ovBoxH + 34;

  overviewData.aspects.forEach((asp) => {
    ctx.fillStyle = dotColors[asp.key] || '#C93B4B';
    ctx.beginPath();
    ctx.arc(cardX + 68, cursorY + 10, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#352124';
    ctx.font = '600 23px "Be Vietnam Pro", sans-serif';
    ctx.fillText(asp.title, cardX + 92, cursorY + 18);

    ctx.fillStyle = '#664E52';
    ctx.font = '400 23px "Be Vietnam Pro", sans-serif';
    const lines = wrapText(ctx, asp.text, cardW - 165).slice(0, 2);
    lines.forEach((l, i) => {
      ctx.fillText(l, cardX + 92, cursorY + 50 + i * 33);
    });
    cursorY += 50 + lines.length * 33 + 18;
  });

  // Hộp thơ quẻ 4 câu
  const poemH = 148;
  const luckyY = cardY + cardH - 118;
  const poemY = Math.min(cursorY + 10, luckyY - poemH - 20);
  drawRoundedRect(ctx, cardX + 52, poemY, cardW - 104, poemH, 18);
  ctx.fillStyle = '#FDF3D7';
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#352124';
  ctx.font = '500 24px "Quicksand", "Be Vietnam Pro", sans-serif';
  hexagram.tho.forEach((line, idx) => {
    ctx.fillText(line, W / 2, poemY + 36 + idx * 32);
  });

  // Hàng cát lành 3 cột phía đáy
  const colW = (cardW - 104) / 3;
  const luckyCols = [
    ['Màu hợp', hexagram.lucky.color],
    ['Hướng tốt', hexagram.lucky.direction],
    ['Số may mắn', hexagram.lucky.numbers],
  ];

  luckyCols.forEach(([label, val], idx) => {
    const bx = cardX + 52 + idx * colW;
    drawRoundedRect(ctx, bx + (idx > 0 ? 8 : 0), luckyY, colW - (idx > 0 ? 8 : 4), 82, 14);
    ctx.fillStyle = '#F1E8DC';
    ctx.fill();

    const cx = bx + colW / 2;
    ctx.fillStyle = '#7F676B';
    ctx.font = '500 19px "Be Vietnam Pro", sans-serif';
    ctx.fillText(label, cx, luckyY + 30);

    ctx.fillStyle = '#352124';
    ctx.font = '600 23px "Be Vietnam Pro", sans-serif';
    ctx.fillText(val, cx, luckyY + 63);
  });

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 0.94);
  });
}
