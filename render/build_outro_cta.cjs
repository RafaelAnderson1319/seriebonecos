// ============================================================================
// OUTRO NARRADO UNIVERSAL — CURTE • COMENTA • SEGUE (Vídeo Separado 1080x1920)
// Gera: output/outro_curte_comenta_segue.mp4 (~5.5s, 30fps, AAC 44.1kHz stereo)
// + folha de verificação 4 frames: output/verify_outro_curte_comenta_segue.jpg
// + exporta ensureOutroClip() e concatWithOutro() para anexar ao final de todo EP!
// ============================================================================
const crypto = require('crypto');
const fs = require('fs');
const http = require('http');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const { MsEdgeTTS, OUTPUT_FORMAT, ProsodyOptions } = require('msedge-tts');
const puppeteer = require('puppeteer-core');

const FFMPEG = 'ffmpeg';
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'output');
const OUTRO_MP4 = path.join(OUT_DIR, 'outro_curte_comenta_segue.mp4');
const OUTRO_VERIFY = path.join(OUT_DIR, 'verify_outro_curte_comenta_segue.jpg');
const WORK_DIR = path.join(__dirname, 'blocky_builds_outro');
const SAMPLE_RATE = 44100;

const OUTRO_TEXT = 'Curtiu a história? Já deixa o like, comenta sua escolha e segue o perfil pro próximo episódio!';
const OUTRO_VOICE = {
  name: 'pt-BR-AntonioNeural',
  rate: 1.15,
  pitch: '+1Hz',
  eq: 'highpass=f=85,equalizer=f=200:t=q:w=1.2:g=2.0,equalizer=f=3200:t=q:w=1.2:g=2.4'
};

function readWavMonoFloat(wavPath) {
  const buf = fs.readFileSync(wavPath);
  let offset = 12, dataOffset = -1, dataSize = 0;
  while (offset + 8 <= buf.length) {
    const id = buf.toString('ascii', offset, offset + 4);
    const size = buf.readUInt32LE(offset + 4);
    if (id === 'data') { dataOffset = offset + 8; dataSize = size; break; }
    offset += 8 + size + (size % 2);
  }
  const count = Math.floor(dataSize / 2);
  const out = new Float32Array(count);
  for (let i = 0; i < count; i++) out[i] = buf.readInt16LE(dataOffset + i * 2) / 32768;
  return out;
}

function writeStereoWav(outPath, left, right) {
  const numSamples = left.length;
  const dataSize = numSamples * 4;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0); header.writeUInt32LE(36 + dataSize, 4);
  header.write('WAVE', 8); header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20); header.writeUInt16LE(2, 22);
  header.writeUInt32LE(SAMPLE_RATE, 24); header.writeUInt32LE(SAMPLE_RATE * 4, 28);
  header.writeUInt16LE(4, 32); header.writeUInt16LE(16, 34);
  header.write('data', 36); header.writeUInt32LE(dataSize, 40);

  const pcm = Buffer.alloc(dataSize);
  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-1, Math.min(1, Math.tanh(left[i] * 0.96)));
    const r = Math.max(-1, Math.min(1, Math.tanh(right[i] * 0.96)));
    pcm.writeInt16LE(Math.round(l * 32767), i * 4);
    pcm.writeInt16LE(Math.round(r * 32767), i * 4 + 2);
  }
  fs.writeFileSync(outPath, Buffer.concat([header, pcm]));
}

function addUpbeatOutroBed(left, right, totalSec) {
  const bpm = 122, beatDur = 60 / bpm;
  const chords = [
    [261.63, 329.63, 392.00], // C
    [196.00, 246.94, 392.00], // G
    [220.00, 261.63, 329.63], // Am
    [174.61, 220.00, 349.23]  // F
  ];
  const plucks = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 783.99];
  const totalHalfBeats = Math.ceil(totalSec / (beatDur / 2));
  for (let b = 0; b < totalHalfBeats; b++) {
    const t0 = b * (beatDur / 2);
    if (t0 >= totalSec) break;
    const idx0 = Math.round(t0 * SAMPLE_RATE);
    if (b % 4 === 0) {
      const ch = chords[Math.floor(b / 4) % chords.length];
      const len = Math.round(0.95 * SAMPLE_RATE);
      for (let n = 0; n < len && idx0 + n < left.length; n++) {
        const dt = n / SAMPLE_RATE;
        const env = Math.min(1, dt / 0.015) * Math.exp(-dt * 2.5);
        let s = 0; for (const f of ch) s += Math.sin(2 * Math.PI * f * dt) / ch.length;
        const v = s * env * 0.032;
        left[idx0 + n] += v; right[idx0 + n] += v;
      }
    }
    const pf = plucks[b % plucks.length];
    const plen = Math.round(0.14 * SAMPLE_RATE);
    for (let n = 0; n < plen && idx0 + n < left.length; n++) {
      const dt = n / SAMPLE_RATE;
      const env = Math.min(1, dt / 0.005) * Math.exp(-dt * 16);
      const v = Math.sin(2 * Math.PI * pf * dt) * env * 0.018;
      left[idx0 + n] += v; right[idx0 + n] += v;
    }
  }
}

function addSfx(left, right, startSec, type, totalSamples) {
  const startIdx = Math.round(startSec * SAMPLE_RATE);
  let seed = (startIdx * 1103515245 + 12345) >>> 0;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return (seed / 0xffffffff) * 2 - 1; };
  const durs = { whoosh: 0.22, pop: 0.14, ding: 0.38, tada: 0.85 };
  const dur = durs[type] || 0.22;
  const len = Math.round(dur * SAMPLE_RATE);
  let phase = 0, lp = 0;
  for (let n = 0; n < len && startIdx + n < totalSamples; n++) {
    const t = n / SAMPLE_RATE, u = n / len;
    let val = 0;
    if (type === 'whoosh') {
      lp += (0.05 + 0.3 * Math.sin(Math.PI * u)) * (rand() - lp);
      val = lp * Math.sin(Math.PI * u) * 0.16;
    } else if (type === 'pop') {
      phase += (2 * Math.PI * (420 + 520 * u)) / SAMPLE_RATE;
      val = Math.sin(phase) * Math.exp(-t * 24) * 0.22;
    } else if (type === 'ding') {
      val = (Math.sin(2 * Math.PI * 1046.5 * t) * 0.6 + Math.sin(2 * Math.PI * 1568 * t) * 0.4) * Math.exp(-t * 6.0) * 0.20;
    } else if (type === 'tada') {
      const notes = t < 0.14 ? [523.25, 659.25] : [523.25, 659.25, 783.99, 1046.5];
      let s = 0; for (const f of notes) s += Math.sin(2 * Math.PI * f * t) / notes.length;
      val = s * Math.min(1, t / 0.015) * Math.exp(-Math.max(0, t - 0.14) * 3.2) * 0.26;
    }
    left[startIdx + n] += val; right[startIdx + n] += val;
  }
}

async function synthOutroVoice() {
  fs.mkdirSync(WORK_DIR, { recursive: true });
  const outWav = path.join(WORK_DIR, 'outro_vo.wav');
  const outWords = path.join(WORK_DIR, 'outro_words.json');
  const sig = crypto.createHash('sha1').update(`${OUTRO_VOICE.name}|${OUTRO_VOICE.rate}|${OUTRO_VOICE.pitch}|${OUTRO_TEXT}`).digest('hex');
  const sigPath = outWords + '.sig';
  if (fs.existsSync(outWav) && fs.existsSync(outWords) && fs.existsSync(sigPath) && fs.readFileSync(sigPath, 'utf8') === sig && fs.statSync(outWav).size > 2000) {
    return { wavPath: outWav, words: JSON.parse(fs.readFileSync(outWords, 'utf8')) };
  }
  const tmpDir = path.join(WORK_DIR, 'tmp_vo');
  fs.mkdirSync(tmpDir, { recursive: true });
  let lastErr = null;
  for (let attempt = 1; attempt <= 4; attempt++) {
    const tts = new MsEdgeTTS();
    try {
      await tts.setMetadata(OUTRO_VOICE.name, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, { wordBoundaryEnabled: true });
      const opts = new ProsodyOptions();
      opts.rate = OUTRO_VOICE.rate; opts.pitch = OUTRO_VOICE.pitch;
      const res = await tts.toFile(tmpDir, OUTRO_TEXT, opts);
      tts.close();

      const rawMeta = JSON.parse(fs.readFileSync(res.metadataFilePath, 'utf8'));
      const rawWords = (rawMeta.Metadata || [])
        .filter(m => m.Type === 'WordBoundary' && m.Data && m.Data.text && m.Data.text.Text)
        .map(m => ({ word: m.Data.text.Text, offsetSec: m.Data.Offset / 1e7, durSec: m.Data.Duration / 1e7 }));

      const firstOff = rawWords.length ? rawWords[0].offsetSec : 0;
      const lastEnd = rawWords.length ? (rawWords[rawWords.length - 1].offsetSec + rawWords[rawWords.length - 1].durSec) : 0;
      const trimStart = Math.max(0, firstOff - 0.025);
      const trimEnd = lastEnd > 0 ? (lastEnd + 0.10) : 0;

      const ffArgs = ['-y', '-i', res.audioFilePath];
      if (trimStart > 0.001) ffArgs.push('-ss', trimStart.toFixed(4));
      if (trimEnd > trimStart + 0.1) ffArgs.push('-to', trimEnd.toFixed(4));
      ffArgs.push(
        '-af', `${OUTRO_VOICE.eq},acompressor=threshold=-18dB:ratio=2.8:attack=8:release=70,loudnorm=I=-16:TP=-2.0`,
        '-ar', String(SAMPLE_RATE), '-ac', '1', '-c:a', 'pcm_s16le', outWav
      );
      execFileSync(FFMPEG, ffArgs, { stdio: 'ignore' });

      const alignedWords = rawWords.map(w => ({
        word: w.word,
        s: Number(Math.max(0, w.offsetSec - trimStart).toFixed(4)),
        e: Number(Math.max(0.02, (w.offsetSec - trimStart) + w.durSec).toFixed(4))
      }));
      fs.writeFileSync(outWords, JSON.stringify(alignedWords, null, 2));
      fs.writeFileSync(sigPath, sig);
      return { wavPath: outWav, words: alignedWords };
    } catch (err) {
      lastErr = err;
      try { tts.close(); } catch {}
      await new Promise(r => setTimeout(r, 600 * attempt));
    }
  }
  throw lastErr;
}

function buildCaptionGroups(globalWords) {
  const groups = [];
  let cur = [];
  for (let i = 0; i < globalWords.length; i++) {
    const w = globalWords[i];
    const prev = cur.length ? cur[cur.length - 1] : null;
    const gap = prev ? (w.s - prev.e) : 0;
    const curLen = cur.reduce((a, b) => a + b.display.length + 1, 0);
    const shouldBreak = cur.length >= 3 || (prev && gap > 0.24) || (cur.length >= 1 && (curLen + w.display.length > 22));
    if (shouldBreak && cur.length) {
      groups.push({ s: cur[0].s, e: cur[cur.length - 1].e + 0.08, isQuote: false, words: cur });
      cur = [];
    }
    cur.push(w);
  }
  if (cur.length) groups.push({ s: cur[0].s, e: cur[cur.length - 1].e + 0.12, isQuote: false, words: cur });
  for (let i = 0; i < groups.length - 1; i++) {
    if (groups[i].e > groups[i + 1].s) groups[i].e = Number((groups[i + 1].s - 0.005).toFixed(4));
  }
  return groups;
}

function startStaticServer() {
  const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.json': 'application/json' };
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const fullPath = path.join(ROOT, path.normalize(urlPath).replace(/^(\.\.[/\\])+/, ''));
      if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
        res.writeHead(200, { 'Content-Type': MIME[path.extname(fullPath)] || 'application/octet-stream' });
        fs.createReadStream(fullPath).pipe(res);
      } else { res.writeHead(404); res.end('404'); }
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function buildNarratedOutro(existingPage = null) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(WORK_DIR, { recursive: true });

  const { wavPath, words } = await synthOutroVoice();
  const samples = readWavMonoFloat(wavPath);
  const voStart = 0.10;
  const voDur = samples.length / SAMPLE_RATE;
  const totalSec = Number((voStart + voDur + 0.55).toFixed(3));

  const globalWords = words.map(w => ({
    display: w.word,
    s: Number((voStart + w.s).toFixed(4)),
    e: Number((voStart + w.e).toFixed(4))
  }));
  const captionGroups = buildCaptionGroups(globalWords);

  // Locate EXACT spoken timestamps of "like", "comenta", and "segue"!
  const findWordSec = (re, fallback) => {
    const m = globalWords.find(w => re.test(w.display));
    return m ? Number(m.s.toFixed(3)) : fallback;
  };
  const likeSec    = findWordSec(/^like/i,    Number((totalSec * 0.28).toFixed(3)));
  const commentSec = findWordSec(/^comenta/i, Number((totalSec * 0.48).toFixed(3)));
  const followSec  = findWordSec(/^segue/i,   Number((totalSec * 0.72).toFixed(3)));

  // Mix upbeat outro bed + word-synced click SFX + crisp voiceover!
  const totalSamples = Math.round(totalSec * SAMPLE_RATE);
  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);
  addUpbeatOutroBed(left, right, totalSec);
  addSfx(left, right, 0.03, 'whoosh', totalSamples);
  addSfx(left, right, likeSec, 'pop', totalSamples);
  addSfx(left, right, commentSec, 'pop', totalSamples);
  addSfx(left, right, followSec, 'tada', totalSamples);
  const idx0 = Math.round(voStart * SAMPLE_RATE);
  for (let n = 0; n < samples.length && idx0 + n < totalSamples; n++) {
    left[idx0 + n] = left[idx0 + n] * 0.45 + samples[n] * 0.98;
    right[idx0 + n] = right[idx0 + n] * 0.45 + samples[n] * 0.98;
  }

  const masterWav = path.join(WORK_DIR, 'outro_master.wav');
  writeStereoWav(masterWav, left, right);

  const projectJson = {
    id: 'outro_curte_comenta_segue',
    title: 'Vinheta Final Narrada — Curte, Comenta e Segue',
    charStyle: 'chibi_round',
    subStyle: 'chibi',
    inlineEndCta: false,
    duration: totalSec,
    scenes: [
      {
        s: 0, e: totalSec, dur: totalSec, text: OUTRO_TEXT,
        visual: {
          fullOutroCta: { title: 'CURTIU A HISTÓRIA?', likeSec, commentSec, followSec }
        }
      }
    ],
    captionGroups
  };
  fs.writeFileSync(path.join(WORK_DIR, 'outro_timeline.json'), JSON.stringify(projectJson, null, 2));
  console.log(`\n========== BUILDING NARRATED OUTRO (${totalSec.toFixed(2)}s) | like=${likeSec}s | comment=${commentSec}s | follow=${followSec}s ==========`);

  let server = null, browser = null, page = existingPage;
  if (!page) {
    server = await startStaticServer();
    const chromePath = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
      ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
      : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    browser = await puppeteer.launch({ executablePath: chromePath, headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'] });
    page = await browser.newPage();
    page.on('pageerror', (err) => { console.error('PAGE_ERROR:', err); throw err; });
    await page.setViewport({ width: 360, height: 640, deviceScaleFactor: 3 });
    await page.goto(`http://127.0.0.1:${server.address().port}/render/blocky_engine.html`, { waitUntil: 'networkidle0', timeout: 30000 });
  }

  try {
    await page.evaluate((p) => { window.__SET_PROJECT__(p); window.__RENDER_AT__(0); }, projectJson);
    const FPS = 30;
    const TOTAL_FRAMES = Math.ceil(FPS * totalSec);
    const ff = spawn(FFMPEG, [
      '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', String(FPS), '-i', 'pipe:0',
      '-i', masterWav,
      '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-movflags', '+faststart',
      '-t', String(totalSec), OUTRO_MP4
    ], { stdio: ['pipe', 'ignore', 'pipe'] });

    let ffErr = '';
    ff.stderr.on('data', d => { ffErr += d.toString(); });
    for (let f = 0; f < TOTAL_FRAMES; f++) {
      await page.evaluate((tm) => window.__RENDER_AT__(tm), f / FPS);
      const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    await new Promise((resolve, reject) => ff.on('close', c => c === 0 ? resolve() : reject(new Error(ffErr.slice(-500)))));

    // 4-frame progression verify strip (Start -> Like -> Comment -> Follow!)
    execFileSync(FFMPEG, [
      '-y', '-i', OUTRO_MP4,
      '-vf', `fps=4/${totalSec},scale=360:640,drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='%{pts\\:hms}':x=10:y=10:fontsize=24:fontcolor=yellow:box=1:boxcolor=black@0.65,tile=4x1`,
      '-frames:v', '1', '-q:v', '2', OUTRO_VERIFY
    ], { stdio: 'ignore' });

    const sizeMB = (fs.statSync(OUTRO_MP4).size / (1024 * 1024)).toFixed(2);
    console.log(`  DONE NARRATED OUTRO -> ${OUTRO_MP4} (${sizeMB} MB | ${totalSec.toFixed(2)}s) | verify: ${OUTRO_VERIFY}`);
    return { mp4Path: OUTRO_MP4, durationSec: totalSec };
  } finally {
    if (browser) await browser.close();
    if (server) server.close();
  }
}

async function ensureNarratedOutro(existingPage = null) {
  const tlPath = path.join(WORK_DIR, 'outro_timeline.json');
  if (fs.existsSync(OUTRO_MP4) && fs.existsSync(tlPath) && fs.statSync(OUTRO_MP4).size > 50000) {
    const tl = JSON.parse(fs.readFileSync(tlPath, 'utf8'));
    return { mp4Path: OUTRO_MP4, durationSec: tl.duration };
  }
  return await buildNarratedOutro(existingPage);
}

// Appends the standalone narrated outro cleanly right after any rendered episode MP4!
function appendNarratedOutro(episodeRawMp4, finalOutMp4, outroMp4 = OUTRO_MP4) {
  execFileSync(FFMPEG, [
    '-y',
    '-i', episodeRawMp4,
    '-i', outroMp4,
    '-filter_complex', '[0:v:0][0:a:0][1:v:0][1:a:0]concat=n=2:v=1:a=1[v][a]',
    '-map', '[v]', '-map', '[a]',
    '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-movflags', '+faststart',
    finalOutMp4
  ], { stdio: 'ignore' });
}

if (require.main === module) {
  buildNarratedOutro().catch((err) => { console.error(err); process.exit(1); });
}

module.exports = { OUTRO_MP4, OUTRO_VERIFY, buildNarratedOutro, ensureNarratedOutro, appendNarratedOutro };
