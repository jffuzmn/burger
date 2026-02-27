// Shared burger ingredient drawing code
// Used by both the main app and the PNG generator

const INGREDIENTS = {
  'bottom-bun': {
    label: 'Bottom Bun', color: '#D4952A', h: 60,
    draw(ctx, x, y, w, h) {
      const r = h * 0.4;
      ctx.fillStyle = '#D4952A';
      ctx.beginPath();
      ctx.moveTo(x + 6, y);
      ctx.lineTo(x + w - 6, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + 6);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + 6);
      ctx.quadraticCurveTo(x, y, x + 6, y);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#E0AD40';
      ctx.beginPath();
      ctx.moveTo(x + 8, y);
      ctx.lineTo(x + w - 8, y);
      ctx.quadraticCurveTo(x + w - 2, y, x + w - 2, y + 5);
      ctx.lineTo(x + 2, y + 5);
      ctx.quadraticCurveTo(x + 2, y, x + 8, y);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.fillRect(x + 4, y + h * 0.6, w - 8, h * 0.15);
    }
  },

  'patty': {
    label: 'Patty', color: '#5C3317', h: 44,
    draw(ctx, x, y, w, h) {
      const inset = w * 0.03;
      const r = h * 0.45;
      ctx.fillStyle = '#5C3317';
      roundRect(ctx, x + inset, y, w - inset * 2, h, r);
      ctx.fill();

      ctx.strokeStyle = 'rgba(0,0,0,0.25)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      for (let i = 0; i < 5; i++) {
        const gx = x + inset + 30 + i * ((w - inset * 2 - 60) / 4);
        ctx.beginPath();
        ctx.moveTo(gx, y + 8);
        ctx.lineTo(gx + 12, y + h - 8);
        ctx.stroke();
      }

      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      roundRect(ctx, x + inset + 4, y + 2, w - inset * 2 - 8, h * 0.35, r * 0.5);
      ctx.fill();
    }
  },

  'cheese': {
    label: 'Cheese', color: '#FFB300', h: 28,
    draw(ctx, x, y, w, h) {
      ctx.fillStyle = '#FFB300';
      ctx.beginPath();
      ctx.moveTo(x - 6, y);
      ctx.lineTo(x + w + 6, y);
      ctx.lineTo(x + w + 6, y + h * 0.5);
      ctx.quadraticCurveTo(x + w + 6, y + h + 10, x + w - 8, y + h * 0.5);
      ctx.lineTo(x + w * 0.7, y + h * 0.5);
      ctx.quadraticCurveTo(x + w * 0.65, y + h + 14, x + w * 0.55, y + h * 0.5);
      ctx.lineTo(x + w * 0.35, y + h * 0.5);
      ctx.quadraticCurveTo(x + w * 0.28, y + h + 8, x + w * 0.2, y + h * 0.5);
      ctx.lineTo(x - 6, y + h * 0.5);
      ctx.quadraticCurveTo(x - 6, y + h + 6, x + 8, y + h * 0.5);
      ctx.lineTo(x - 6, y + h * 0.5);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,0.15)';
      ctx.fillRect(x, y + 2, w, 4);
    }
  },

  'tomato': {
    label: 'Tomato', color: '#E53935', h: 24,
    draw(ctx, x, y, w, h) {
      const inset = w * 0.04;
      ctx.fillStyle = '#E53935';
      roundRect(ctx, x + inset, y, w - inset * 2, h, 5);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.lineWidth = 1.5;
      const cx = x + w / 2;
      const cy = y + h / 2;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.ellipse(cx + i * 36, cy, 10, h * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(x + inset + 4, y + 2, w - inset * 2 - 8, 4);
    }
  },

  'lettuce': {
    label: 'Lettuce', color: '#43A047', h: 36,
    draw(ctx, x, y, w, h) {
      const overflow = 14;
      ctx.fillStyle = '#2E7D32';
      ctx.beginPath();
      ctx.moveTo(x - overflow, y + h);
      const waves = 10;
      for (let i = 0; i <= waves; i++) {
        const cp = x - overflow + (w + overflow * 2) * ((i + 0.5) / waves);
        const wy = y + (i % 2 === 0 ? 0 : h * 0.45);
        ctx.quadraticCurveTo(cp, wy, x - overflow + (w + overflow * 2) * ((i + 1) / waves), y + h * 0.3);
      }
      ctx.lineTo(x + w + overflow, y + h);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#43A047';
      ctx.beginPath();
      ctx.moveTo(x - overflow + 4, y + h);
      for (let i = 0; i <= waves; i++) {
        const cp = x - overflow + 4 + (w + overflow * 2 - 8) * ((i + 0.5) / waves);
        const wy = y + h * 0.2 + (i % 2 === 0 ? h * 0.3 : 0);
        ctx.quadraticCurveTo(cp, wy, x - overflow + 4 + (w + overflow * 2 - 8) * ((i + 1) / waves), y + h * 0.45);
      }
      ctx.lineTo(x + w + overflow - 4, y + h);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        const vx = x + 20 + i * (w - 40) / 5;
        ctx.beginPath();
        ctx.moveTo(vx, y + h);
        ctx.lineTo(vx + (i % 2 ? 5 : -5), y + h * 0.4);
        ctx.stroke();
      }
    }
  },

  'onion': {
    label: 'Onion', color: '#CE93D8', h: 20,
    draw(ctx, x, y, w, h) {
      const inset = w * 0.06;
      ctx.fillStyle = '#E1BEE7';
      roundRect(ctx, x + inset, y, w - inset * 2, h, 4);
      ctx.fill();

      ctx.strokeStyle = 'rgba(156, 39, 176, 0.25)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 6; i++) {
        const rx = x + inset + 20 + i * ((w - inset * 2 - 40) / 5);
        ctx.beginPath();
        ctx.ellipse(rx, y + h / 2, 8, h * 0.35, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  },

  'pickle': {
    label: 'Pickle', color: '#7CB342', h: 20,
    draw(ctx, x, y, w, h) {
      const slices = 5;
      const spacing = (w - 40) / (slices - 1);
      for (let i = 0; i < slices; i++) {
        const px = x + 20 + i * spacing;
        ctx.fillStyle = '#7CB342';
        ctx.beginPath();
        ctx.ellipse(px, y + h / 2, 16, h * 0.48, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#9CCC65';
        ctx.beginPath();
        ctx.ellipse(px, y + h / 2, 10, h * 0.3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#689F38';
        ctx.beginPath();
        ctx.ellipse(px, y + h / 2, 4, h * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  },

  'ketchup': {
    label: 'Ketchup', color: '#D32F2F', h: 14,
    draw(ctx, x, y, w, h) {
      ctx.strokeStyle = '#D32F2F';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x + 25, y + h / 2);
      const segs = 7;
      for (let i = 0; i < segs; i++) {
        const sx = x + 25 + (w - 50) * ((i + 1) / segs);
        const sy = y + (i % 2 === 0 ? h - 2 : 2);
        ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }
  },

  'mustard': {
    label: 'Mustard', color: '#FDD835', h: 14,
    draw(ctx, x, y, w, h) {
      ctx.strokeStyle = '#FDD835';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x + 25, y + h / 2);
      const segs = 7;
      for (let i = 0; i < segs; i++) {
        const sx = x + 25 + (w - 50) * ((i + 1) / segs);
        const sy = y + (i % 2 === 0 ? 2 : h - 2);
        ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }
  },

  'top-bun': {
    label: 'Top Bun', color: '#D4952A', h: 80,
    draw(ctx, x, y, w, h) {
      ctx.fillStyle = '#D4952A';
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x, y + h * 0.55);
      ctx.quadraticCurveTo(x, y, x + w * 0.15, y + h * 0.08);
      ctx.quadraticCurveTo(x + w * 0.5, y - h * 0.15, x + w * 0.85, y + h * 0.08);
      ctx.quadraticCurveTo(x + w, y, x + w, y + h * 0.55);
      ctx.lineTo(x + w, y + h);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.beginPath();
      ctx.ellipse(x + w * 0.45, y + h * 0.35, w * 0.28, h * 0.18, -0.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F5E6C8';
      const seeds = [
        [0.28, 0.28, -0.4],
        [0.45, 0.18, 0.2],
        [0.65, 0.22, 0.5],
        [0.38, 0.42, -0.1],
        [0.58, 0.38, 0.35],
        [0.75, 0.35, -0.3],
      ];
      seeds.forEach(([sx, sy, angle]) => {
        ctx.save();
        ctx.translate(x + w * sx, y + h * sy);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, 4.5, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      ctx.fillStyle = '#C88520';
      ctx.fillRect(x + 4, y + h - 6, w - 8, 6);
    }
  }
};

function roundRect(ctx, x, y, w, h, r) {
  if (typeof r === 'number') r = { tl: r, tr: r, bl: r, br: r };
  ctx.beginPath();
  ctx.moveTo(x + r.tl, y);
  ctx.lineTo(x + w - r.tr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r.tr);
  ctx.lineTo(x + w, y + h - r.br);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r.br, y + h);
  ctx.lineTo(x + r.bl, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r.bl);
  ctx.lineTo(x, y + r.tl);
  ctx.quadraticCurveTo(x, y, x + r.tl, y);
  ctx.closePath();
}

function drawBurger(ctx, size, layers, images) {
  ctx.clearRect(0, 0, size, size);

  const burgerWidth = size * 0.66;
  const baseX = (size - burgerWidth) / 2;
  const gap = 0;
  const scale = size / 512;

  // Calculate height for each layer (images use aspect ratio, code uses preset h)
  const layerHeights = layers.map(name => {
    if (images && images[name]) {
      const img = images[name];
      return burgerWidth * (img.height / img.width);
    }
    return INGREDIENTS[name].h * scale;
  });

  let totalH = layerHeights.reduce((sum, h) => sum + h + gap, 0) - gap;

  // If the stack is too tall, scale everything down to fit
  const maxH = size * 0.88;
  const fit = totalH > maxH ? maxH / totalH : 1;

  const scaledHeights = layerHeights.map(h => h * fit);
  const scaledGap = gap * fit;
  totalH = scaledHeights.reduce((sum, h) => sum + h + scaledGap, 0) - scaledGap;

  let startY = (size + totalH) / 2 + size * 0.04;

  // Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
  ctx.beginPath();
  ctx.ellipse(size / 2, startY + 12 * scale, burgerWidth * 0.42, 14 * scale, 0, 0, Math.PI * 2);
  ctx.fill();

  // Draw layers bottom to top
  let y = startY;
  layers.forEach((name, i) => {
    const h = scaledHeights[i];
    y -= h;
    if (images && images[name]) {
      ctx.drawImage(images[name], baseX, y, burgerWidth, h);
    } else {
      INGREDIENTS[name].draw(ctx, baseX, y, burgerWidth, h);
    }
    y -= scaledGap;
  });
}
