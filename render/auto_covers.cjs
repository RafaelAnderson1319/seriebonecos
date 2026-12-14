// ============================================================================
// AUTO-COVERS MODULE — Geração Automática de Capas Pós-Render
// Sempre que qualquer vídeo termina de renderizar, gera automaticamente:
//   - YouTube Shorts (9:16, 1080x1920) -> output/youtube/capa_youtube_<slug>.png
//   - TikTok         (3:4,  1080x1440) -> output/tiktok/capa_tiktok_<slug>.png
// Compatível com charStyle: 'blocky' e charStyle: 'chibi_round'!
// ============================================================================
const fs = require('fs');
const path = require('path');

async function renderCoverFormat(page, cfg, mode) {
  return await page.evaluate((spec, formatMode) => {
    const isTT = formatMode === 'tiktok';
    const isIG = formatMode === 'instagram';
    const W = 1080;
    const H = isTT ? 1440 : 1920;
    const INK = spec.charStyle === 'chibi_round' ? '#2C3144' : '#2A2633';

    const cv = document.getElementById('stage');
    const prevW = cv.width, prevH = cv.height;
    cv.width = W;
    cv.height = H;
    const c = cv.getContext('2d');
    c.clearRect(0, 0, W, H);

    // 1. Vibrant sunburst background
    c.save();
    const themes = {
      red:   ['#DC2626', '#991B1B'],
      blue:  ['#2563EB', '#1D4ED8'],
      green: ['#16A34A', '#15803D'],
      gold:  ['#D97706', '#B45309'],
      dark:  ['#1E2438', '#111626']
    };
    const bgCols = themes[spec.bgTheme] || themes.blue;
    c.fillStyle = bgCols[0];
    c.fillRect(0, 0, W, H);
    const cySun = isTT ? H * 0.56 : H * 0.48;
    const rays = 24;
    c.fillStyle = bgCols[1];
    for (let i = 0; i < rays; i += 2) {
      const a0 = (i / rays) * Math.PI * 2 + 0.15;
      const a1 = ((i + 1) / rays) * Math.PI * 2 + 0.15;
      c.beginPath();
      c.moveTo(W / 2, cySun);
      c.lineTo(W / 2 + Math.cos(a0) * 1800, cySun + Math.sin(a0) * 1800);
      c.lineTo(W / 2 + Math.cos(a1) * 1800, cySun + Math.sin(a1) * 1800);
      c.closePath(); c.fill();
    }
    if (spec.floatType === 'money') {
      for (let i = 0; i < 8; i++) {
        const bx = ((i * 173 + 80) % (W - 140)) + 70;
        const by = ((i * 239 + 60) % (H - 220)) + 70;
        if (by > (isTT ? 140 : 220) && by < (isTT ? 760 : 940) && bx > 140 && bx < W - 140) continue;
        c.save(); c.translate(bx, by); c.rotate((i % 2 ? 1 : -1) * 0.25);
        c.fillStyle = '#22C55E'; c.strokeStyle = INK; c.lineWidth = 6;
        c.beginPath(); c.roundRect(-48, -24, 96, 48, 8); c.fill(); c.stroke();
        c.fillStyle = '#14532D'; c.beginPath(); c.arc(0, 0, 12, 0, Math.PI * 2); c.fill();
        c.restore();
      }
    } else if (spec.floatType === 'hearts') {
      for (let i = 0; i < 7; i++) {
        const hx = ((i * 187 + 90) % (W - 160)) + 80;
        const hy = ((i * 221 + 110) % (H - 360)) + 110;
        if (hy > (isTT ? 150 : 240) && hy < (isTT ? 750 : 940) && hx > 180 && hx < W - 180) continue;
        drawHeart(c, hx, hy, 0.72, i % 2 ? '#FB7185' : '#F472B6');
      }
    } else {
      for (let i = 0; i < 10; i++) {
        const sx = ((i * 211 + 95) % (W - 120)) + 60;
        const sy = ((i * 197 + 120) % (H - 360)) + 120;
        drawSparkle(c, sx, sy, 16 + (i % 3) * 6, i * 0.7, i % 2 ? '#FDE047' : '#FFFFFF');
      }
    }
    c.restore();

    // Radial vignette
    const vig = c.createRadialGradient(W / 2, H * 0.50, 180, W / 2, H * 0.50, isTT ? 980 : 1180);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(12,10,22,0.56)');
    c.fillStyle = vig; c.fillRect(0, 0, W, H);

    // Ground floor band
    const floorY = isTT ? 1215 : (isIG ? 1445 : 1545);
    c.fillStyle = 'rgba(15,23,42,0.80)';
    c.fillRect(0, floorY, W, H - floorY);
    c.strokeStyle = INK; c.lineWidth = 10;
    c.beginPath(); c.moveTo(0, floorY); c.lineTo(W, floorY); c.stroke();

    // 2. Hero Prop centered between headline and characters
    const propY = isTT ? 575 : (isIG ? 775 : 745);
    if (spec.prop === 'counter_card') {
      const sc = isTT ? 0.78 : 0.96;
      c.save(); c.translate(W / 2, propY); c.scale(sc, sc);
      // Glowing digital word-counter display card (20 -> 0!)
      c.fillStyle = '#141824'; c.strokeStyle = '#FACC15'; c.lineWidth = 12;
      c.beginPath(); c.roundRect(-300, -135, 600, 270, 32); c.fill(); c.stroke();
      c.fillStyle = '#0B0F1A'; c.beginPath(); c.roundRect(-265, -98, 530, 150, 18); c.fill();
      c.fillStyle = '#EF4444'; c.font = '900 108px "Consolas", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(spec.propBig || '20 → 0', 0, -22, 490);
      c.fillStyle = '#FDE047'; c.font = '900 34px Arial';
      c.fillText(spec.propSub || 'CONTADOR DE PALAVRAS', 0, 94, 520);
      drawSparkle(c, -310, -125, 26, 0.5, '#FDE047');
      drawSparkle(c, 310, 115, 24, 1.1, '#FFFFFF');
      c.restore();
    } else if (spec.prop === 'blueprint') {
      const sc = isTT ? 0.64 : 0.80;
      c.save(); c.translate(W / 2, propY); c.scale(sc, sc); c.translate(-W / 2, -740);
      drawBlueprintProp(c, 1.0, 0.5, 'LAUDO OFICIAL • CREA', 'PILAR DA PISCINA NO LOTE');
      c.restore();
    } else if (spec.prop === 'boarding_pass') {
      const sc = isTT ? 0.66 : 0.82;
      c.save(); c.translate(W / 2, propY); c.scale(sc, sc); c.translate(-W / 2, -740);
      drawBoardingPassProp(c, 1.0, 0.5, '14A', 'COMANDANTE A BORDO!', 'BEATRIZ');
      c.restore();
    } else if (spec.prop === 'barbell') {
      const sc = isTT ? 0.62 : 0.78;
      c.save(); c.translate(W / 2, propY); c.scale(sc, sc); c.translate(-W / 2, -705);
      drawBarbellProp(c, 1.0, 0.5, '140 KG', 'SUBIU LISO SEM CARETA!');
      c.restore();
    } else if (spec.prop === 'watermark_photo') {
      const sc = isTT ? 0.58 : 0.75;
      c.save(); c.translate(W / 2, propY); c.scale(sc, sc); c.translate(-W / 2, -740);
      drawWatermarkPhotoProp(c, 1.0, 0.5, 'unpaid');
      c.restore();
    } else if (spec.prop === 'boleto_bomb') {
      const sc = isTT ? 0.62 : 0.78;
      c.save(); c.translate(W / 2, propY); c.scale(sc, sc); c.translate(-W / 2, -740);
      drawBoletoProp(c, 1.0, 0.2, 'bomb');
      c.restore();
    } else if (spec.prop === 'fita_isolante') {
      const sc = isTT ? 0.62 : 0.78;
      c.save(); c.translate(W / 2, propY); c.scale(sc, sc); c.translate(-W / 2, -740);
      drawFitaIsolanteProp(c, 1.0, 0.2, 'holy');
      c.restore();
    } else if (spec.prop === 'zap_bomdia') {
      const sc = isTT ? 0.62 : 0.78;
      c.save(); c.translate(W / 2, propY); c.scale(sc, sc); c.translate(-W / 2, -740);
      drawZapGroupProp(c, 1.0, 0.2, 'cover');
      c.restore();
    } else if (spec.prop === 'lie_hud') {
      const sc = isTT ? 0.62 : 0.78;
      c.save(); c.translate(W / 2, propY); c.scale(sc, sc); c.translate(-W / 2, -740);
      drawLieDetectorProp(c, 1.0, 0.2, 'hud');
      c.restore();
    } else if (spec.prop === 'lie_vault') {
      const sc = isTT ? 0.62 : 0.78;
      c.save(); c.translate(W / 2, propY); c.scale(sc, sc); c.translate(-W / 2, -740);
      drawLieDetectorProp(c, 1.0, 0.2, 'vault_cover');
      c.restore();
    } else if (spec.propBig) {
      // Generic clean impact card for any future video without custom prop!
      const sc = isTT ? 0.80 : 0.96;
      c.save(); c.translate(W / 2, propY); c.scale(sc, sc);
      c.fillStyle = '#0F172A'; c.strokeStyle = '#FACC15'; c.lineWidth = 11;
      c.beginPath(); c.roundRect(-290, -115, 580, 230, 28); c.fill(); c.stroke();
      c.fillStyle = '#4ADE80'; c.font = '900 92px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(spec.propBig, 0, -18, 520);
      if (spec.propSub) {
        c.fillStyle = '#FFFFFF'; c.font = '900 34px Arial';
        c.fillText(spec.propSub, 0, 68, 520);
      }
      c.restore();
    }

    // 3. Characters (supports BOTH 'chibi_round' and 'blocky', t: 0.1 = no blinking!)
    const charY = isTT ? 1245 : (isIG ? 1480 : 1585);
    const charScale = isTT ? 1.04 : (isIG ? 1.04 : 1.24);
    const xs = spec.chars.length === 1 ? [W / 2] : [285, 795];
    spec.chars.forEach((ch, idx) => {
      const st = ch.style || spec.charStyle || 'blocky';
      if (st === 'chibi_round') drawChibiChar(c, { ...ch, x: xs[idx], y: charY, scale: charScale, t: 0.1 });
      else drawBlockyChar(c, { ...ch, x: xs[idx], y: charY, scale: charScale, t: 0.1 });
    });

    // Center divider (Heart for emotional stories or Lightning VS!)
    if (spec.chars.length >= 2) {
      if (spec.divider === 'heart') {
        drawHeart(c, W / 2, isTT ? 1045 : (isIG ? 1275 : 1355), isTT ? 1.55 : 1.75, '#FB7185');
      } else {
        c.save();
        c.translate(W / 2, isTT ? 1055 : (isIG ? 1285 : 1365));
        c.scale(isTT || isIG ? 0.88 : 1.0, isTT || isIG ? 0.88 : 1.0);
        c.fillStyle = '#FACC15'; c.strokeStyle = INK; c.lineWidth = 10;
        c.beginPath();
        c.moveTo(16, -80); c.lineTo(-44, 8); c.lineTo(-2, 8); c.lineTo(-24, 84); c.lineTo(46, -10); c.lineTo(2, -10); c.closePath();
        c.fill(); c.stroke();
        c.restore();
      }
    }

    // 4. Top Badge + Giant 2-Line Impact Headline (IG sits cleanly inside y=240..1680 3:4 profile grid!)
    c.save();
    const badgeY = isTT ? 64 : (isIG ? 276 : 175);
    c.font = '900 36px "Segoe UI", "Arial Black", sans-serif';
    const bw = Math.min(860, c.measureText(spec.topBadge.text).width + 82);
    c.fillStyle = spec.topBadge.bg; c.strokeStyle = INK; c.lineWidth = 9;
    c.beginPath(); c.roundRect(W / 2 - bw / 2, badgeY, bw, 74, 37); c.fill(); c.stroke();
    c.fillStyle = spec.topBadge.fg; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(spec.topBadge.text, W / 2, badgeY + 39, bw - 48);

    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.lineJoin = 'round'; c.miterLimit = 2;
    const drawBigLine = (txt, y, fill) => {
      c.font = isIG ? '900 96px "Segoe UI", "Arial Black", sans-serif' : (isTT ? '900 104px "Segoe UI", "Arial Black", sans-serif' : '900 112px "Segoe UI", "Arial Black", sans-serif');
      const tw = c.measureText(txt).width;
      const maxW = isIG ? 880 : (W - 92);
      const sc = tw > maxW ? maxW / tw : 1;
      c.save(); c.translate(W / 2, y); c.scale(sc, sc);
      c.shadowColor = 'rgba(0,0,0,0.82)'; c.shadowBlur = 18; c.shadowOffsetY = 11;
      c.strokeStyle = '#111118'; c.lineWidth = 22;
      c.strokeText(txt, 0, 0);
      c.shadowBlur = 0; c.shadowOffsetY = 0;
      c.fillStyle = fill;
      c.fillText(txt, 0, 0);
      c.restore();
    };
    drawBigLine(spec.line1, isTT ? 228 : (isIG ? 426 : 355), '#FFFFFF');
    drawBigLine(spec.line2, isTT ? 344 : (isIG ? 534 : 480), spec.line2Color || '#FDE047');

    // 5. Bottom Hook Pill
    const pillY = isTT ? 1300 : (isIG ? 1525 : 1665);
    const pillH = isIG ? 90 : (isTT ? 92 : 98);
    c.font = isIG ? '900 40px "Segoe UI", "Arial Black", sans-serif' : (isTT ? '900 42px "Segoe UI", "Arial Black", sans-serif' : '900 44px "Segoe UI", "Arial Black", sans-serif');
    const pw = Math.min(isIG ? 880 : 940, c.measureText(spec.bottomPill.text).width + 86);
    c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 16; c.shadowOffsetY = 8;
    c.fillStyle = spec.bottomPill.bg;
    c.strokeStyle = spec.bottomPill.border || '#FFFFFF';
    c.lineWidth = 9;
    c.beginPath(); c.roundRect(W / 2 - pw / 2, pillY, pw, pillH, 26); c.fill(); c.stroke();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.fillStyle = spec.bottomPill.fg;
    c.fillText(spec.bottomPill.text, W / 2, pillY + pillH / 2 + 2, pw - 56);
    c.restore();

    const dataUrl = cv.toDataURL('image/png');
    cv.width = prevW; cv.height = prevH;
    return dataUrl;
  }, cfg, mode);
}

function deriveFallbackCover(proj) {
  const cleanTitle = (proj.title || proj.id).replace(/\s*\([^)]*\)\s*/g, '').trim().toUpperCase();
  const words = cleanTitle.split(/\s+/);
  const mid = Math.ceil(words.length / 2);
  const firstChars = [];
  for (const seg of (proj.segments || [])) {
    for (const sub of (seg.subs || [])) {
      if (sub.visual && sub.visual.chars && sub.visual.chars.length >= 2) {
        firstChars.push(sub.visual.chars[0], sub.visual.chars[1]);
        break;
      }
    }
    if (firstChars.length >= 2) break;
  }
  return {
    bgTheme: 'blue',
    floatType: 'stars',
    topBadge: { text: 'HISTÓRIA EM 1 MINUTO', bg: '#FACC15', fg: '#18181F' },
    line1: words.slice(0, mid).join(' ') || 'HISTÓRIA',
    line2: words.slice(mid).join(' ') || 'INCRÍVEL!',
    line2Color: '#4ADE80',
    bottomPill: { text: 'ASSISTA ATÉ O FINAL!', bg: '#0F172A', fg: '#FDE047', border: '#FDE047' },
    chars: firstChars.length ? firstChars : [{ skin: '#EBC09A', outfit: 'casual_red', hair: 'spiky', expr: 'shock', pose: 'hands_up' }]
  };
}

async function generateAutoCovers(page, proj, outDir) {
  const slug = proj.id.replace(/^video_/, '');
  const ytDir = path.join(outDir, 'youtube');
  const ttDir = path.join(outDir, 'tiktok');
  const igDir = path.join(outDir, 'instagram');
  fs.mkdirSync(ytDir, { recursive: true });
  fs.mkdirSync(ttDir, { recursive: true });
  fs.mkdirSync(igDir, { recursive: true });

  const cfg = { ...(proj.cover || deriveFallbackCover(proj)), charStyle: proj.charStyle || 'blocky' };

  const ttData = await renderCoverFormat(page, cfg, 'tiktok');
  const ttPath = path.join(ttDir, `capa_tiktok_${slug}.png`);
  fs.writeFileSync(ttPath, Buffer.from(ttData.replace(/^data:image\/png;base64,/, ''), 'base64'));

  // Instagram Reels uploads require 9:16 (1080x1920) with all content centered inside the 3:4 profile grid crop (y=240..1680)!
  const igData = await renderCoverFormat(page, cfg, 'instagram');
  const igPath = path.join(igDir, `capa_instagram_${slug}.png`);
  fs.writeFileSync(igPath, Buffer.from(igData.replace(/^data:image\/png;base64,/, ''), 'base64'));

  const ytData = await renderCoverFormat(page, cfg, 'youtube');
  const ytPath = path.join(ytDir, `capa_youtube_${slug}.png`);
  fs.writeFileSync(ytPath, Buffer.from(ytData.replace(/^data:image\/png;base64,/, ''), 'base64'));

  console.log(`  AUTO-COVERS ready -> Instagram (9:16 grid-safe): ${igPath} | TikTok (3:4): ${ttPath} | YouTube (9:16): ${ytPath}`);
  return { igPath, ttPath, ytPath };
}

async function generateInstagramAvatar(page, outPath, charSpec) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const dataUrl = await page.evaluate((ch) => {
    const W = 1080, H = 1080;
    const cv = document.getElementById('stage');
    const prevW = cv.width, prevH = cv.height;
    cv.width = W; cv.height = H;
    const c = cv.getContext('2d');
    // Vibrant cosmic sunburst background (high contrast in tiny IG avatar circle!)
    c.fillStyle = '#1D4ED8'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#2563EB';
    for (let i = 0; i < 20; i += 2) {
      const a0 = (i / 20) * Math.PI * 2, a1 = ((i + 1) / 20) * Math.PI * 2;
      c.beginPath(); c.moveTo(W / 2, H / 2);
      c.lineTo(W / 2 + Math.cos(a0) * 900, H / 2 + Math.sin(a0) * 900);
      c.lineTo(W / 2 + Math.cos(a1) * 900, H / 2 + Math.sin(a1) * 900);
      c.closePath(); c.fill();
    }
    // Warm golden glow ring behind Zeca
    const g = c.createRadialGradient(W / 2, H * 0.52, 60, W / 2, H * 0.52, 460);
    g.addColorStop(0, 'rgba(250,204,21,0.55)'); g.addColorStop(1, 'rgba(250,204,21,0)');
    c.fillStyle = g; c.beginPath(); c.arc(W / 2, H * 0.52, 460, 0, Math.PI * 2); c.fill();
    // Sparkles around circle perimeter
    drawSparkle(c, 220, 230, 34, 0.2, '#FDE047');
    drawSparkle(c, 860, 260, 28, 0.8, '#4ADE80');
    drawSparkle(c, 195, 760, 24, 1.3, '#FFFFFF');
    drawSparkle(c, 870, 740, 30, 0.5, '#FDE047');
    // Big crisp close-up of Zeca centered cleanly inside circular IG avatar crop!
    drawChibiChar(c, { ...ch, x: W / 2, y: 1170, scale: 2.02, t: 0.1 });
    const url = cv.toDataURL('image/png');
    cv.width = prevW; cv.height = prevH;
    return url;
  }, charSpec);
  fs.writeFileSync(outPath, Buffer.from(dataUrl.replace(/^data:image\/png;base64,/, ''), 'base64'));
  console.log(`  INSTAGRAM AVATAR (1080x1080) ready: ${outPath}`);
  return outPath;
}

module.exports = { generateAutoCovers, generateInstagramAvatar, renderCoverFormat };
