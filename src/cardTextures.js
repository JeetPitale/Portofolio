import * as THREE from 'three';

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapLines(ctx, text, x, y, maxW, lineH) {
  const words = text.split(' ');
  let line = '';
  let curY = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, curY);
      curY += lineH;
      line = word;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineH;
  }
  return curY;
}

function drawEmblem(ctx, type, cx, cy, theme) {
  ctx.save();
  ctx.strokeStyle = theme.accent;
  ctx.fillStyle = hexToRgba(theme.accent, 0.16);
  ctx.lineWidth = 2.5;

  if (type === 'terminal') {
    roundRectPath(ctx, cx - 72, cy - 48, 144, 96, 12);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 42, cy - 12);
    ctx.lineTo(cx - 20, cy + 4);
    ctx.lineTo(cx - 42, cy + 20);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 6, cy + 20);
    ctx.lineTo(cx + 36, cy + 20);
    ctx.stroke();
  } else if (type === 'shield') {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 58);
    ctx.lineTo(cx + 50, cy - 36);
    ctx.quadraticCurveTo(cx + 48, cy + 24, cx, cy + 60);
    ctx.quadraticCurveTo(cx - 48, cy + 24, cx - 50, cy - 36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy - 2, 18, 0, Math.PI * 2);
    ctx.stroke();
  } else if (type === 'radar') {
    [58, 38, 18].forEach((r) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(cx - 64, cy);
    ctx.lineTo(cx + 64, cy);
    ctx.moveTo(cx, cy - 64);
    ctx.lineTo(cx, cy + 64);
    ctx.strokeStyle = hexToRgba(theme.accent, 0.45);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 42, cy - 38);
    ctx.strokeStyle = theme.textPrimary;
    ctx.stroke();
    ctx.fillStyle = theme.textPrimary;
    ctx.beginPath();
    ctx.arc(cx + 26, cy - 24, 5, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === 'nodes') {
    const pts = [
      [cx - 48, cy + 22],
      [cx - 12, cy - 32],
      [cx + 36, cy - 18],
      [cx + 52, cy + 32],
      [cx - 4, cy + 38],
    ];
    ctx.strokeStyle = hexToRgba(theme.accent, 0.65);
    ctx.beginPath();
    pts.forEach(([px, py], i) => {
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.moveTo(pts[1][0], pts[1][1]);
    ctx.lineTo(pts[4][0], pts[4][1]);
    ctx.stroke();
    pts.forEach(([px, py], i) => {
      ctx.fillStyle = i % 2 === 0 ? theme.textPrimary : theme.accent;
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (type === 'crest') {
    ctx.beginPath();
    ctx.arc(cx, cy - 6, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy - 6, 32, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy + 36);
    ctx.lineTo(cx - 24, cy + 72);
    ctx.lineTo(cx, cy + 60);
    ctx.lineTo(cx + 24, cy + 72);
    ctx.lineTo(cx + 16, cy + 36);
    ctx.stroke();
  } else if (type === 'timeline') {
    ctx.beginPath();
    ctx.moveTo(cx - 44, cy - 48);
    ctx.lineTo(cx - 44, cy + 48);
    ctx.stroke();
    [-34, 0, 34].forEach((dy, idx) => {
      ctx.fillStyle = idx === 0 ? theme.textPrimary : theme.accent;
      ctx.beginPath();
      ctx.arc(cx - 44, cy + dy, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = hexToRgba(theme.accent, idx === 0 ? 0.85 : 0.4);
      roundRectPath(ctx, cx - 22, cy + dy - 7, 86 - idx * 14, 14, 5);
      ctx.fill();
    });
  } else if (type === 'envelope') {
    roundRectPath(ctx, cx - 64, cy - 40, 128, 80, 10);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 60, cy - 36);
    ctx.lineTo(cx, cy + 8);
    ctx.lineTo(cx + 60, cy - 36);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Renders a crisp high-DPI futuristic glass interface face onto an existing
 * Canvas (and marks its Three.js CanvasTexture for GPU upload).
 */
export function renderCardFace(canvas, card, theme, index) {
  const W = canvas.width;
  const H = canvas.height;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, W, H);

  const borderHex = theme.borderTone || theme.accent;

  // Dark atmospheric glass backdrop strictly using active theme palette
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, hexToRgba(theme.surfaceCard, 0.88));
  bg.addColorStop(0.55, hexToRgba(theme.bgSecondary, 0.94));
  bg.addColorStop(1, hexToRgba(theme.bgPrimary, 0.96));
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle radial warm luminescence behind artwork
  const rad = ctx.createRadialGradient(W * 0.5, H * 0.34, 16, W * 0.5, H * 0.34, W * 0.58);
  rad.addColorStop(0, hexToRgba(theme.accent, 0.14));
  rad.addColorStop(0.55, hexToRgba(theme.surfaceCard, 0.35));
  rad.addColorStop(1, hexToRgba(theme.bgPrimary, 0));
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, W, H);

  // Top floating digital window chrome bar
  ctx.fillStyle = hexToRgba(theme.bgPrimary, 0.58);
  ctx.fillRect(0, 0, W, 72);
  ctx.strokeStyle = hexToRgba(borderHex, 0.45);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 72);
  ctx.lineTo(W, 72);
  ctx.stroke();

  // Status dot + window index + category
  ctx.fillStyle = theme.accent;
  ctx.beginPath();
  ctx.arc(40, 36, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = theme.textPrimary;
  ctx.font = '600 18px "SF Mono", "Fira Code", Menlo, monospace';
  ctx.fillText(`0${index + 1} // ${card.category.toUpperCase()}`, 62, 42);

  // Artwork well
  const wellX = 38;
  const wellY = 104;
  const wellW = W - 76;
  const wellH = 310;
  roundRectPath(ctx, wellX, wellY, wellW, wellH, 20);
  ctx.fillStyle = hexToRgba(theme.bgPrimary, 0.58);
  ctx.fill();
  ctx.strokeStyle = hexToRgba(borderHex, 0.36);
  ctx.lineWidth = 2;
  ctx.stroke();

  // Subtle horizontal scanlines in well
  ctx.fillStyle = hexToRgba(theme.accent, 0.045);
  for (let y = wellY + 14; y < wellY + wellH - 10; y += 12) {
    ctx.fillRect(wellX + 12, y, wellW - 24, 1.5);
  }

  // Deterministic ambient geometry accent
  drawEmblem(ctx, card.emblem, W / 2, wellY + wellH / 2, theme);

  // Title & subtitle
  ctx.fillStyle = theme.textPrimary;
  ctx.font = '700 44px -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif';
  ctx.fillText(card.title, 42, 488);

  ctx.fillStyle = theme.accent;
  ctx.font = '500 21px "SF Mono", "Fira Code", Menlo, monospace';
  ctx.fillText(card.subtitle.toUpperCase(), 44, 526);

  // Divider
  const divGrad = ctx.createLinearGradient(42, 0, W - 42, 0);
  divGrad.addColorStop(0, hexToRgba(borderHex, 0.72));
  divGrad.addColorStop(1, hexToRgba(borderHex, 0.08));
  ctx.fillStyle = divGrad;
  ctx.fillRect(42, 550, W - 84, 2);

  // Preview lines
  ctx.fillStyle = hexToRgba(theme.textPrimary, 0.90);
  ctx.font = '400 22px -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif';
  let curY = 602;
  for (const line of card.previewLines) {
    curY = wrapLines(ctx, line, 44, curY, W - 88, 32) + 14;
  }

  // Footer CTA strip
  roundRectPath(ctx, 38, H - 96, W - 76, 54, 14);
  ctx.fillStyle = hexToRgba(theme.surfaceCard, 0.65);
  ctx.fill();
  ctx.strokeStyle = hexToRgba(borderHex, 0.50);
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = theme.textPrimary;
  ctx.font = '600 18px "SF Mono", "Fira Code", Menlo, monospace';
  ctx.fillText(card.actionLabel.toUpperCase(), 62, H - 62);
  ctx.fillStyle = theme.accent;
  ctx.fillText('PLUCK →', W - 150, H - 62);

  // Crisp inner hairline border
  roundRectPath(ctx, 4, 4, W - 8, H - 8, 28);
  ctx.strokeStyle = hexToRgba(borderHex, 0.56);
  ctx.lineWidth = 3;
  ctx.stroke();
}

export function createCardTextureBundle(card, theme, index) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 960;
  renderCardFace(canvas, card, theme, index);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  return {
    canvas,
    texture,
    updateTheme(nextTheme) {
      renderCardFace(canvas, card, nextTheme, index);
      texture.needsUpdate = true;
    },
  };
}
