/**
 * Xuất ảnh "Lá Quẻ Đầu Xuân" độ phân giải cao (1080x1680px) bằng HTML5 Canvas
 * Tối ưu tỷ lệ dọc để khách lưu máy hoặc chia sẻ lên Zalo / Facebook / Story
 */

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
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

function drawCornerOrnament(ctx, cx, cy, sx, sy, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(sx, sy);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 38);
  ctx.lineTo(0, 0);
  ctx.lineTo(38, 0);
  ctx.moveTo(10, 28);
  ctx.lineTo(10, 10);
  ctx.lineTo(28, 10);
  ctx.stroke();
  ctx.restore();
}

function drawBlossom(ctx, x, y, r, petalColor, centerColor) {
  ctx.save();
  ctx.translate(x, y);
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    ctx.fillStyle = petalColor;
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.65, r * 0.42, r * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = centerColor;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export async function renderFortuneCardBlob({ hexagram, movingLine, visitorName, focusLabel }) {
  const W = 1080;
  const H = 1680;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Nền sơn mài đỏ son chuyển sắc ấm
  const bgGrad = ctx.createRadialGradient(W * 0.5, H * 0.18, 80, W * 0.5, H * 0.45, H * 0.85);
  bgGrad.addColorStop(0, '#A6171F');
  bgGrad.addColorStop(0.45, '#7A0C12');
  bgGrad.addColorStop(1, '#4A060A');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Họa tiết vòng tròn trống đồng mờ phía trên
  ctx.save();
  ctx.translate(W / 2, 260);
  ctx.strokeStyle = 'rgba(243, 211, 122, 0.12)';
  [120, 185, 250, 320].forEach((radius, idx) => {
    ctx.lineWidth = idx % 2 === 0 ? 2 : 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.restore();

  // Viền vàng kim ngoài cùng
  ctx.strokeStyle = '#E5BE67';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 32, 32, W - 64, H - 64, 28);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(229, 190, 103, 0.45)';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, 46, 46, W - 92, H - 92, 20);
  ctx.stroke();

  drawCornerOrnament(ctx, 64, 64, 1, 1, '#F3D37A');
  drawCornerOrnament(ctx, W - 64, 64, -1, 1, '#F3D37A');
  drawCornerOrnament(ctx, 64, H - 64, 1, -1, '#F3D37A');
  drawCornerOrnament(ctx, W - 64, H - 64, -1, -1, '#F3D37A');

  // Hoa mai vàng & hoa đào hồng điểm góc trên
  drawBlossom(ctx, 130, 130, 26, '#F7C948', '#B91C1C');
  drawBlossom(ctx, 182, 104, 16, '#FDE68A', '#B91C1C');
  drawBlossom(ctx, W - 130, 130, 26, '#F9A8B8', '#9F1239');
  drawBlossom(ctx, W - 182, 104, 16, '#FBCFE8', '#9F1239');

  // Tiêu đề khai xuân
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F5D98E';
  ctx.font = '600 26px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText('KHAI XUÂN NGHINH PHÚC  •  LÁ QUẺ ĐẦU NĂM', W / 2, 126);

  if (visitorName) {
    ctx.fillStyle = '#FFF7E6';
    ctx.font = '600 32px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText(`Kính tặng gia chủ: ${visitorName}`, W / 2, 178);
  } else {
    ctx.fillStyle = 'rgba(255, 247, 230, 0.85)';
    ctx.font = '500 26px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText(`Tâm nguyện cầu xin: ${focusLabel}`, W / 2, 176);
  }

  // Tờ giấy dó trung tâm
  const cardX = 76;
  const cardY = 216;
  const cardW = W - 152;
  const cardH = H - 332;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 28);
  ctx.fillStyle = '#FDF6E9';
  ctx.fill();
  ctx.strokeStyle = '#D4A13B';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Badge số quẻ & Cát Hung
  const badgeY = cardY + 62;
  ctx.fillStyle = '#8C151B';
  ctx.font = '700 26px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(`QUẺ SỐ ${hexagram.code} / 64  •  ${hexagram.ratingMeta.label.toUpperCase()}`, W / 2, badgeY);

  // Tên quẻ lớn
  ctx.fillStyle = '#2A1210';
  ctx.font = '700 66px "Playfair Display", Georgia, serif';
  ctx.fillText(hexagram.name, W / 2, badgeY + 84);

  // Chữ Hán & Bát quái
  ctx.fillStyle = '#8A5A00';
  ctx.font = '600 32px "Be Vietnam Pro", serif';
  ctx.fillText(
    `${hexagram.han}   •   Trên ${hexagram.upperTrigram.name} (${hexagram.upperTrigram.nature}) · Dưới ${hexagram.lowerTrigram.name} (${hexagram.lowerTrigram.nature})`,
    W / 2,
    badgeY + 136
  );

  // Vẽ 6 hào Kinh Dịch (từ hào 6 ở trên xuống hào 1 ở dưới)
  const hexBoxY = badgeY + 178;
  const barW = 240;
  const barH = 18;
  const gapY = 28;
  const startX = W / 2 - barW / 2;

  for (let i = 0; i < 6; i++) {
    const lineIdx = 5 - i; // 5 = hào 6 (trên cùng), 0 = hào 1 (dưới cùng)
    const isYang = hexagram.lines[lineIdx] === 1;
    const isMoving = movingLine && movingLine.pos === lineIdx + 1;
    const y = hexBoxY + i * gapY;

    ctx.fillStyle = isMoving ? '#B47B14' : '#9E131B';
    if (isYang) {
      drawRoundedRect(ctx, startX, y, barW, barH, 6);
      ctx.fill();
    } else {
      const partW = (barW - 36) / 2;
      drawRoundedRect(ctx, startX, y, partW, barH, 6);
      ctx.fill();
      drawRoundedRect(ctx, startX + partW + 36, y, partW, barH, 6);
      ctx.fill();
    }
    if (isMoving) {
      ctx.beginPath();
      ctx.arc(startX + barW + 26, y + barH / 2, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#D4A13B';
      ctx.fill();
    }
  }

  // Khung thơ 4 câu đầu xuân
  const poemY = hexBoxY + 195;
  drawRoundedRect(ctx, cardX + 54, poemY, cardW - 108, 224, 18);
  ctx.fillStyle = '#F7EAD2';
  ctx.fill();
  ctx.strokeStyle = 'rgba(180, 123, 20, 0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#4A1812';
  ctx.font = 'italic 600 32px "Playfair Display", Georgia, serif';
  hexagram.tho.forEach((line, idx) => {
    ctx.fillText(line, W / 2, poemY + 56 + idx * 44);
  });

  // Luận giải tổng quan
  const summaryY = poemY + 276;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#9E131B';
  ctx.font = '700 26px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText('LUẬN GIẢI ĐẦU XUÂN', cardX + 56, summaryY);

  ctx.fillStyle = '#2A1210';
  ctx.font = '400 26px "Be Vietnam Pro", system-ui, sans-serif';
  const summaryLines = wrapText(ctx, hexagram.tongQuan, cardW - 112).slice(0, 6);
  summaryLines.forEach((l, idx) => {
    ctx.fillText(l, cardX + 56, summaryY + 44 + idx * 38);
  });

  // Quẻ dạy
  const adviceY = summaryY + 44 + summaryLines.length * 38 + 30;
  ctx.fillStyle = '#8A5A00';
  ctx.font = '700 25px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText('QUẺ DẠY HÀNH ĐỘNG', cardX + 56, adviceY);

  ctx.fillStyle = '#3B1D19';
  ctx.font = '500 26px "Be Vietnam Pro", system-ui, sans-serif';
  const adviceLines = wrapText(ctx, hexagram.loiKhuyen, cardW - 112).slice(0, 4);
  adviceLines.forEach((l, idx) => {
    ctx.fillText(l, cardX + 56, adviceY + 40 + idx * 36);
  });

  // Thanh Cát Tường phía dưới giấy dó
  const luckyY = cardY + cardH - 134;
  drawRoundedRect(ctx, cardX + 54, luckyY, cardW - 108, 96, 16);
  ctx.fillStyle = '#8C151B';
  ctx.fill();

  const colW = (cardW - 108) / 3;
  const luckyItems = [
    ['MÀU CÁT LÀNH', hexagram.lucky.color],
    ['HƯỚNG XUẤT HÀNH', hexagram.lucky.direction],
    ['SỐ MAY MẮN', hexagram.lucky.numbers],
  ];
  ctx.textAlign = 'center';
  luckyItems.forEach(([label, value], i) => {
    const cx = cardX + 54 + colW * i + colW / 2;
    ctx.fillStyle = '#F5D98E';
    ctx.font = '600 18px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText(label, cx, luckyY + 34);
    ctx.fillStyle = '#FFFDF7';
    ctx.font = '700 24px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText(value, cx, luckyY + 70);
  });

  // Footer chúc mừng năm mới
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F5D98E';
  ctx.font = '600 24px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText('Chúc Mừng Năm Mới • An Khang Thịnh Vượng • Vạn Sự Như Ý', W / 2, H - 62);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 0.95);
  });
}
