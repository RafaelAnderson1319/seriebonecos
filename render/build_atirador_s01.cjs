// ============================================================================
// BUILDER — SÉRIE #3: ATIRADOR NO RPG (3D Voxel-Anime WebGL2 Three.js)
// Pipeline completo: TTS PT-BR + Trilha Piano Anime RPG -> Épico + SFX FPS/RPG
// + Render 3D WebGL2 1080x1920 @ 30fps + Auto-concat Outro Narrado + Auto-Covers 3D!
// ============================================================================
const crypto = require('crypto');
const fs = require('fs');
const http = require('http');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const { MsEdgeTTS, OUTPUT_FORMAT, ProsodyOptions } = require('msedge-tts');
const puppeteer = require('puppeteer-core');
const { ensureNarratedOutro, appendNarratedOutro } = require('./build_outro_cta.cjs');
const { PROJECTS } = require('./projects_atirador_s01.cjs');

const FFMPEG = 'ffmpeg';
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'output');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Carrega render/.env localmente (arquivo ignorado pelo .gitignore — nunca sobe pro Git!)
function loadLocalEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    const k = m[1], v = m[2].replace(/^['"]|['"]$/g, '').trim();
    if (!process.env[k]) process.env[k] = v;
  }
}
loadLocalEnv();

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY || '';
const ELEVENLABS_MODEL   = process.env.ELEVENLABS_MODEL || 'eleven_multilingual_v2';
const FORCE_EDGE_TTS     = process.argv.includes('--tts=edge');

const SAMPLE_RATE = 44100;

// Elenco de Vozes — ElevenLabs (principal quando ELEVENLABS_API_KEY está configurada) + Edge fallback
// Narrador fixo: ELEVENLABS_NARRATOR_VOICE_ID (Brian + grave épico no plano Free; pronto para Eliel y3X5crcIDtFawPx7bcNq no Starter+)
const NARRATOR_ID = process.env.ELEVENLABS_NARRATOR_VOICE_ID || 'nPczCjzI2devNBz1zQrb';
const NARRATOR_EQ = NARRATOR_ID === 'y3X5crcIDtFawPx7bcNq'
  ? 'highpass=f=65,equalizer=f=125:t=q:w=1.1:g=2.5,equalizer=f=3200:t=q:w=1.2:g=1.8'
  : 'rubberband=pitch=0.89:formant=shifted,highpass=f=60,equalizer=f=115:t=q:w=1.1:g=3.8,equalizer=f=240:t=q:w=1.2:g=1.4,equalizer=f=3200:t=q:w=1.2:g=2.2';

const ELEVEN_VOICES = {
  narrator:   { id: NARRATOR_ID,            label: NARRATOR_ID === 'y3X5crcIDtFawPx7bcNq' ? 'Eliel (Narrador)' : 'Brian Grave Épico (Narrador)', stability: 0.44, similarity: 0.80, style: 0.36, eq: NARRATOR_EQ },
  female:     { id: 'EXAVITQu4vr4xnSDxMaL', label: 'Sarah (Lira / Feminina 1)',       stability: 0.40, similarity: 0.78, style: 0.42, eq: 'highpass=f=90,equalizer=f=3000:t=q:w=1.2:g=1.8' },
  female_alt: { id: 'FGY2WhTYpPnrIDTdsKH5', label: 'Laura (Feminina 2)',              stability: 0.40, similarity: 0.78, style: 0.45, eq: 'highpass=f=90,equalizer=f=3000:t=q:w=1.2:g=1.8' },
  boss:       { id: 'SOYHLrjzK2X1ezoPC6cr', label: 'Harry (Arthur / Guerreiro)',       stability: 0.38, similarity: 0.80, style: 0.48, eq: 'highpass=f=85,equalizer=f=2400:t=q:w=1.2:g=2.4' },
  ally_male:  { id: 'IKne3meq5aSn9XLyUdCD', label: 'Charlie (Aliado Masculino)',       stability: 0.42, similarity: 0.78, style: 0.38, eq: 'highpass=f=85,equalizer=f=2600:t=q:w=1.2:g=1.8' },
  trickster:  { id: 'N2lVS1w4EtoT3dr4eOWO', label: 'Callum (Vilão/Astuto)',           stability: 0.38, similarity: 0.80, style: 0.46, eq: 'highpass=f=85,equalizer=f=2500:t=q:w=1.2:g=2.0' },
  elder:      { id: 'pqHfZKP75CvOlQylNhV4', label: 'Bill (Ancião/Ferreiro)',           stability: 0.50, similarity: 0.80, style: 0.30, eq: 'highpass=f=75,equalizer=f=180:t=q:w=1.2:g=2.0' }
};

const VOICES = {
  narrator: { name: 'pt-BR-AntonioNeural',             pitch: '-1Hz', eq: 'highpass=f=80,equalizer=f=190:t=q:w=1.2:g=2.4,equalizer=f=3400:t=q:w=1.2:g=2.2' },
  boss:     { name: 'pt-BR-AntonioNeural',             pitch: '+7Hz', eq: 'highpass=f=110,equalizer=f=2600:t=q:w=1.2:g=2.8' },
  female:   { name: 'pt-BR-ThalitaMultilingualNeural', pitch: '-2Hz', eq: 'highpass=f=90,equalizer=f=3200:t=q:w=1.2:g=2.0' }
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

// Emotional Anime Isekai RPG Piano -> Epic Swell on SSS Awakening!
function addAnimeRpgBed(left, right, totalSec, epicStartSec) {
  const bpm = 104, beatDur = 60 / bpm;
  // Classic Isekai emotional progression: Am - F - C - G
  const pianoChords = [
    [220.00, 261.63, 329.63, 440.00],
    [174.61, 220.00, 261.63, 349.23],
    [261.63, 329.63, 392.00, 523.25],
    [196.00, 246.94, 293.66, 392.00]
  ];
  const arpNotes = [
    [440.00, 523.25, 659.25, 523.25],
    [349.23, 440.00, 523.25, 440.00],
    [523.25, 659.25, 783.99, 659.25],
    [392.00, 493.88, 587.33, 493.88]
  ];
  const bassRoot = [110.00, 87.31, 130.81, 98.00];
  const totalHalfBeats = Math.ceil(totalSec / (beatDur / 2));

  for (let b = 0; b < totalHalfBeats; b++) {
    const t0 = b * (beatDur / 2);
    if (t0 >= totalSec) break;
    const idx0 = Math.round(t0 * SAMPLE_RATE);
    const barIdx = Math.floor(b / 8) % 4;
    const isEpic = t0 >= epicStartSec;

    // Warm piano chord on bar start
    if (b % 8 === 0) {
      const ch = pianoChords[barIdx];
      const len = Math.round(2.4 * SAMPLE_RATE);
      for (let n = 0; n < len && idx0 + n < left.length; n++) {
        const dt = n / SAMPLE_RATE;
        const env = Math.min(1, dt / 0.015) * Math.exp(-dt * 1.45);
        let s = 0;
        for (const f of ch) s += (Math.sin(2 * Math.PI * f * dt) * 0.72 + Math.sin(4 * Math.PI * f * dt) * 0.22) / ch.length;
        const v = s * env * (isEpic ? 0.044 : 0.030);
        left[idx0 + n] += v; right[idx0 + n] += v;
      }
    }
    // Delicate anime piano arpeggio
    const af = arpNotes[barIdx][b % 4];
    const alen = Math.round(0.45 * SAMPLE_RATE);
    for (let n = 0; n < alen && idx0 + n < left.length; n++) {
      const dt = n / SAMPLE_RATE;
      const env = Math.min(1, dt / 0.006) * Math.exp(-dt * 6.5);
      const v = (Math.sin(2 * Math.PI * af * dt) * 0.8 + Math.sin(4 * Math.PI * af * dt) * 0.2) * env * 0.017;
      left[idx0 + n] += v * (b % 2 === 0 ? 1.05 : 0.90);
      right[idx0 + n] += v * (b % 2 === 0 ? 0.90 : 1.05);
    }
    // Epic battle bass pulse once SSS awakens!
    if (isEpic && b % 2 === 0) {
      const bf = bassRoot[barIdx];
      const blen = Math.round(0.32 * SAMPLE_RATE);
      for (let n = 0; n < blen && idx0 + n < left.length; n++) {
        const dt = n / SAMPLE_RATE;
        const env = Math.min(1, dt / 0.008) * Math.exp(-dt * 7.5);
        const v = Math.tanh(Math.sin(2 * Math.PI * bf * dt) * 1.5) * env * 0.042;
        left[idx0 + n] += v; right[idx0 + n] += v;
      }
    }
  }
}

function addSfx(left, right, startSec, type, totalSamples) {
  const startIdx = Math.round(startSec * SAMPLE_RATE);
  let seed = (startIdx * 1103515245 + 12345) >>> 0;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return (seed / 0xffffffff) * 2 - 1; };
  const durs = { boom: 0.55, boss_stomp: 0.55, slam: 0.28, whoosh: 0.28, thud: 0.24, chime: 0.50, lock_beep: 0.34, plasma_shot: 0.85, tada: 0.85, dragon_roar: 0.95, ricochet: 0.42 };
  const dur = durs[type] || 0.25;
  const len = Math.round(dur * SAMPLE_RATE);
  let phase = 0, lp = 0;
  for (let n = 0; n < len && startIdx + n < totalSamples; n++) {
    const t = n / SAMPLE_RATE, u = n / len;
    let val = 0;
    if (type === 'boom' || type === 'boss_stomp' || type === 'slam') {
      const f = (type === 'boss_stomp' ? 95 : 132) * Math.pow(28 / 132, Math.min(1, t / 0.30));
      phase += (2 * Math.PI * f) / SAMPLE_RATE;
      val = (Math.tanh(Math.sin(phase) * 1.9) + rand() * 0.34) * Math.exp(-t * 6.5) * 0.28;
    } else if (type === 'whoosh') {
      lp += (0.06 + 0.34 * Math.sin(Math.PI * u)) * (rand() - lp);
      val = lp * Math.sin(Math.PI * u) * 0.20;
    } else if (type === 'chime') {
      val = (Math.sin(2 * Math.PI * 880 * t) * 0.55 + Math.sin(2 * Math.PI * 1318.5 * t) * 0.45) * Math.exp(-t * 5.2) * 0.19;
    } else if (type === 'thud') {
      phase += (2 * Math.PI * (115 * Math.exp(-t * 12))) / SAMPLE_RATE;
      val = (Math.sin(phase) * 0.75 + rand() * 0.25) * Math.exp(-t * 14) * 0.20;
    } else if (type === 'lock_beep') {
      // Tactical FPS dual target-lock beep!
      const f = t < 0.14 ? 1480 : (t > 0.17 ? 2093 : 0);
      val = f ? Math.sin(2 * Math.PI * f * t) * Math.exp(-(t % 0.17) * 14) * 0.18 : 0;
    } else if (type === 'plasma_shot') {
      // Sci-Fi Sniper Plasma Blast + Shatter!
      const sweep = 1400 * Math.pow(55 / 1400, Math.min(1, t / 0.38));
      phase += (2 * Math.PI * sweep) / SAMPLE_RATE;
      const blast = Math.tanh(Math.sin(phase) * 2.2) * Math.exp(-t * 5.2) * 0.28;
      const shatter = (t > 0.10 ? rand() * Math.exp(-(t - 0.10) * 6.5) * 0.22 : 0);
      val = blast + shatter;
    } else if (type === 'tada') {
      const notes = t < 0.14 ? [440, 554.37, 659.25] : [523.25, 659.25, 783.99, 1046.5];
      let s = 0; for (const f of notes) s += Math.sin(2 * Math.PI * f * t) / notes.length;
      val = s * Math.min(1, t / 0.015) * Math.exp(-Math.max(0, t - 0.14) * 3.0) * 0.26;
    } else if (type === 'dragon_roar') {
      // Deep resonant dragon roar + fiery air hiss!
      const f = 155 * Math.pow(46 / 155, Math.min(1, t / 0.72)) + Math.sin(2 * Math.PI * 26 * t) * 14;
      phase += (2 * Math.PI * f) / SAMPLE_RATE;
      lp += 0.12 * (rand() - lp);
      const env = Math.min(1, t / 0.08) * Math.exp(-Math.max(0, t - 0.25) * 3.2);
      val = (Math.tanh(Math.sin(phase) * 2.4) * 0.62 + lp * 0.95) * env * 0.28;
    } else if (type === 'ricochet') {
      // Metallic deflection ping off armored dragon scales!
      const f = 2650 * Math.pow(760 / 2650, Math.min(1, t / 0.36));
      phase += (2 * Math.PI * f) / SAMPLE_RATE;
      val = (Math.sin(phase) * 0.75 + Math.sin(phase * 1.9) * 0.25) * Math.exp(-t * 9.5) * 0.22;
    }
    left[startIdx + n] += val; right[startIdx + n] += val;
  }
}

function alignmentToWords(alignment) {
  const chars = (alignment && alignment.characters) || [];
  const starts = (alignment && alignment.character_start_times_seconds) || [];
  const ends = (alignment && alignment.character_end_times_seconds) || [];
  const raw = [];
  let buf = '', wStart = null, wEnd = null;
  const flush = () => {
    const cleaned = buf.replace(/^[.,:;…"“”'()\-]+|[.,:;…"“”'()\-]+$/g, '');
    if (cleaned && wStart !== null && wEnd !== null) {
      raw.push({ word: cleaned, offsetSec: wStart, durSec: Math.max(0.03, wEnd - wStart) });
    }
    buf = ''; wStart = null; wEnd = null;
  };
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (/\s/.test(ch)) {
      flush();
    } else {
      if (wStart === null) wStart = starts[i] ?? 0;
      wEnd = ends[i] ?? (wStart + 0.05);
      buf += ch;
    }
  }
  flush();
  return raw;
}

async function synthVoiceElevenLabs(text, speakerKey, rate, outWav, outWordsJson, tmpDir) {
  const ev = ELEVEN_VOICES[speakerKey] || ELEVEN_VOICES.narrator;
  const speed = Number(Math.min(1.20, Math.max(0.70, rate || 1.15)).toFixed(2));
  const rawSig = crypto.createHash('sha1').update(`elevenlabs|${ELEVENLABS_MODEL}|${ev.id}|${speed}|${text}`).digest('hex');
  const fxSig  = crypto.createHash('sha1').update(`${rawSig}|${ev.eq}`).digest('hex');
  const sigPath = outWordsJson + '.sig';
  if (fs.existsSync(outWav) && fs.existsSync(outWordsJson) && fs.existsSync(sigPath) && fs.readFileSync(sigPath, 'utf8') === fxSig && fs.statSync(outWav).size > 2000) {
    return JSON.parse(fs.readFileSync(outWordsJson, 'utf8'));
  }
  fs.mkdirSync(tmpDir, { recursive: true });
  const rawMp3 = path.join(tmpDir, `eleven_${rawSig.slice(0, 12)}.mp3`);
  const rawAlignPath = path.join(tmpDir, `eleven_${rawSig.slice(0, 12)}_align.json`);

  let rawWords;
  if (fs.existsSync(rawMp3) && fs.existsSync(rawAlignPath) && fs.statSync(rawMp3).size > 1000) {
    rawWords = JSON.parse(fs.readFileSync(rawAlignPath, 'utf8'));
  } else {
    const url = `https://api.elevenlabs.io/v1/text-to-speech/${ev.id}/with-timestamps?output_format=mp3_44100_128`;
    let lastErr = null, data = null;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'xi-api-key': ELEVENLABS_API_KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text,
            model_id: ELEVENLABS_MODEL,
            voice_settings: {
              stability: ev.stability,
              similarity_boost: ev.similarity,
              style: ev.style,
              use_speaker_boost: true,
              speed
            }
          })
        });
        if (!res.ok) {
          const body = await res.text();
          throw new Error(`ElevenLabs HTTP ${res.status} (${ev.label} / ${ev.id}): ${body.slice(0, 350)}`);
        }
        data = await res.json();
        break;
      } catch (err) {
        lastErr = err;
        if (String(err.message).includes('HTTP 401') || String(err.message).includes('HTTP 402')) throw err;
        await new Promise(r => setTimeout(r, 800 * attempt));
      }
    }
    if (!data) throw lastErr;
    fs.writeFileSync(rawMp3, Buffer.from(data.audio_base64, 'base64'));
    rawWords = alignmentToWords(data.normalized_alignment || data.alignment);
    fs.writeFileSync(rawAlignPath, JSON.stringify(rawWords, null, 2));
    console.log(`    [ElevenLabs] ${speakerKey} -> ${ev.label} (${ev.id}) | ${rawWords.length} words | speed=${speed}`);
  }

  const firstOff = rawWords.length ? rawWords[0].offsetSec : 0;
  const lastEnd = rawWords.length ? (rawWords[rawWords.length - 1].offsetSec + rawWords[rawWords.length - 1].durSec) : 0;
  const trimStart = Math.max(0, firstOff - 0.025);
  const trimEnd = lastEnd > 0 ? (lastEnd + 0.08) : 0;

  const ffArgs = ['-y', '-i', rawMp3];
  if (trimStart > 0.001) ffArgs.push('-ss', trimStart.toFixed(4));
  if (trimEnd > trimStart + 0.1) ffArgs.push('-to', trimEnd.toFixed(4));
  ffArgs.push(
    '-af', `${ev.eq},acompressor=threshold=-18dB:ratio=2.6:attack=8:release=70,loudnorm=I=-16:TP=-2.0`,
    '-ar', String(SAMPLE_RATE), '-ac', '1', '-c:a', 'pcm_s16le', outWav
  );
  execFileSync(FFMPEG, ffArgs, { stdio: 'ignore' });

  const alignedWords = rawWords.map(w => ({
    word: w.word,
    s: Number(Math.max(0, w.offsetSec - trimStart).toFixed(4)),
    e: Number(Math.max(0.02, (w.offsetSec - trimStart) + w.durSec).toFixed(4))
  }));
  fs.writeFileSync(outWordsJson, JSON.stringify(alignedWords, null, 2));
  fs.writeFileSync(sigPath, fxSig);
  return alignedWords;
}

async function synthVoiceWithWords(text, speakerKey, rate, outWav, outWordsJson, tmpDir) {
  if (ELEVENLABS_API_KEY && !FORCE_EDGE_TTS) {
    return synthVoiceElevenLabs(text, speakerKey, rate, outWav, outWordsJson, tmpDir);
  }
  const sig = crypto.createHash('sha1').update(`${speakerKey}|${rate}|${text}`).digest('hex');
  const sigPath = outWordsJson + '.sig';
  if (fs.existsSync(outWav) && fs.existsSync(outWordsJson) && fs.existsSync(sigPath) && fs.readFileSync(sigPath, 'utf8') === sig && fs.statSync(outWav).size > 2000) {
    return JSON.parse(fs.readFileSync(outWordsJson, 'utf8'));
  }
  fs.mkdirSync(tmpDir, { recursive: true });
  const v = VOICES[speakerKey] || VOICES.narrator;
  let lastErr = null;
  for (let attempt = 1; attempt <= 4; attempt++) {
    const tts = new MsEdgeTTS();
    try {
      await tts.setMetadata(v.name, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, { wordBoundaryEnabled: true });
      const opts = new ProsodyOptions();
      opts.rate = rate; opts.pitch = v.pitch;
      const res = await tts.toFile(tmpDir, text, opts);
      tts.close();

      const rawMeta = JSON.parse(fs.readFileSync(res.metadataFilePath, 'utf8'));
      const rawWords = (rawMeta.Metadata || [])
        .filter(m => m.Type === 'WordBoundary' && m.Data && m.Data.text && m.Data.text.Text)
        .map(m => ({ word: m.Data.text.Text, offsetSec: m.Data.Offset / 1e7, durSec: m.Data.Duration / 1e7 }));

      const firstOff = rawWords.length ? rawWords[0].offsetSec : 0;
      const lastEnd = rawWords.length ? (rawWords[rawWords.length - 1].offsetSec + rawWords[rawWords.length - 1].durSec) : 0;
      const trimStart = Math.max(0, firstOff - 0.025);
      const trimEnd = lastEnd > 0 ? (lastEnd + 0.09) : 0;

      const ffArgs = ['-y', '-i', res.audioFilePath];
      if (trimStart > 0.001) ffArgs.push('-ss', trimStart.toFixed(4));
      if (trimEnd > trimStart + 0.1) ffArgs.push('-to', trimEnd.toFixed(4));
      ffArgs.push(
        '-af', `${v.eq},acompressor=threshold=-18dB:ratio=2.8:attack=8:release=70,loudnorm=I=-16:TP=-2.0`,
        '-ar', String(SAMPLE_RATE), '-ac', '1', '-c:a', 'pcm_s16le', outWav
      );
      execFileSync(FFMPEG, ffArgs, { stdio: 'ignore' });

      const alignedWords = rawWords.map(w => ({
        word: w.word,
        s: Number(Math.max(0, w.offsetSec - trimStart).toFixed(4)),
        e: Number(Math.max(0.02, (w.offsetSec - trimStart) + w.durSec).toFixed(4))
      }));
      fs.writeFileSync(outWordsJson, JSON.stringify(alignedWords, null, 2));
      fs.writeFileSync(sigPath, sig);
      return alignedWords;
    } catch (err) {
      lastErr = err;
      try { tts.close(); } catch {}
      await new Promise(r => setTimeout(r, 600 * attempt));
    }
  }
  throw lastErr;
}

function buildCaptionGroups(globalWords, isQuote) {
  const groups = [];
  let cur = [];
  for (let i = 0; i < globalWords.length; i++) {
    const w = globalWords[i];
    const prev = cur.length ? cur[cur.length - 1] : null;
    const gap = prev ? (w.s - prev.e) : 0;
    const curLen = cur.reduce((a, b) => a + b.display.length + 1, 0);
    const shouldBreak = cur.length >= 3 || (prev && gap > 0.24) || (cur.length >= 1 && (curLen + w.display.length > 20));
    if (shouldBreak && cur.length) {
      groups.push({ s: cur[0].s, e: cur[cur.length - 1].e + 0.08, isQuote, words: cur });
      cur = [];
    }
    cur.push(w);
  }
  if (cur.length) groups.push({ s: cur[0].s, e: cur[cur.length - 1].e + 0.10, isQuote, words: cur });
  for (let i = 0; i < groups.length - 1; i++) {
    if (groups[i].e > groups[i + 1].s) groups[i].e = Number((groups[i + 1].s - 0.005).toFixed(4));
  }
  return groups;
}

function startStaticServer() {
  const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.mjs': 'application/javascript; charset=utf-8', '.json': 'application/json' };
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

async function generateVoxelCovers(page, proj, outDir) {
  const slug = proj.id.replace(/^video_/, '');
  const ytDir = path.join(outDir, 'youtube');
  const ttDir = path.join(outDir, 'tiktok');
  const igDir = path.join(outDir, 'instagram');
  fs.mkdirSync(ytDir, { recursive: true }); fs.mkdirSync(ttDir, { recursive: true }); fs.mkdirSync(igDir, { recursive: true });

  const ttData = await page.evaluate((spec) => window.__RENDER_VOXEL_COVER__(spec, 'tiktok'), proj.cover);
  const ttPath = path.join(ttDir, `capa_tiktok_${slug}.png`);
  fs.writeFileSync(ttPath, Buffer.from(ttData.replace(/^data:image\/png;base64,/, ''), 'base64'));

  // Instagram Reels requires 9:16 (1080x1920) with all key content inside the central 3:4 grid safe zone!
  const igData = await page.evaluate((spec) => window.__RENDER_VOXEL_COVER__(spec, 'instagram'), proj.cover);
  const igPath = path.join(igDir, `capa_instagram_${slug}.png`);
  fs.writeFileSync(igPath, Buffer.from(igData.replace(/^data:image\/png;base64,/, ''), 'base64'));

  const ytData = await page.evaluate((spec) => window.__RENDER_VOXEL_COVER__(spec, 'youtube'), proj.cover);
  const ytPath = path.join(ytDir, `capa_youtube_${slug}.png`);
  fs.writeFileSync(ytPath, Buffer.from(ytData.replace(/^data:image\/png;base64,/, ''), 'base64'));
  console.log(`  3D VOXEL AUTO-COVERS ready -> IG (9:16 grid-safe): ${igPath} | TT (3:4): ${ttPath} | YT (9:16): ${ytPath}`);
}

(async () => {
  const server = await startStaticServer();
  const port = server.address().port;
  const chromePath = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
    ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--enable-webgl', '--ignore-gpu-blocklist', '--use-gl=angle']
  });

  try {
    const page = await browser.newPage();
    page.on('pageerror', (err) => { console.error('PAGE_ERROR:', err); throw err; });
    page.on('console', (msg) => { if (msg.type() === 'error') console.error('BROWSER_ERR:', msg.text()); });
    await page.setViewport({ width: 360, height: 640, deviceScaleFactor: 3 });
    await page.goto(`http://127.0.0.1:${port}/render/voxel_rpg_engine.html`, { waitUntil: 'networkidle0', timeout: 30000 });
    await page.waitForFunction(() => window.__ENGINE_READY__ === true, { timeout: 15000 });

    const audioOnly = process.argv.includes('--audio-only');
    const coversOnly = process.argv.includes('--covers-only');
    const noOutro = process.argv.includes('--no-outro');
    const onlyArg = process.argv.find(a => a.startsWith('--only='));
    const onlyFilter = onlyArg ? onlyArg.slice('--only='.length).toLowerCase() : null;
    const targets = onlyFilter ? PROJECTS.filter(p => p.id.toLowerCase().includes(onlyFilter)) : PROJECTS;
    if (!targets.length) throw new Error(`No projects matched --only=${onlyFilter}`);
    const outroInfo = (coversOnly || noOutro) ? { mp4Path: null, durationSec: 0 } : await ensureNarratedOutro();

    for (const proj of targets) {
      if (coversOnly) { await generateVoxelCovers(page, proj, OUT_DIR); continue; }
      console.log(`\n========== BUILDING ${proj.id} (${proj.title}) [style=${proj.charStyle}] ==========`);
      const workDir = path.join(__dirname, 'blocky_builds_atirador', proj.id);
      fs.mkdirSync(workDir, { recursive: true });

      let cursor = 0.0;
      const scenes = [];
      const captionGroups = [];
      const voiceTracks = [];
      const sfxCues = [];
      let epicStartSec = 24.0, epicFound = false;

      for (let i = 0; i < proj.segments.length; i++) {
        const seg = proj.segments[i];
        const wavPath = path.join(workDir, `seg_${i}.wav`);
        const wordsJson = path.join(workDir, `seg_${i}_words.json`);
        const localWords = await synthVoiceWithWords(seg.text, seg.speaker, seg.rate, wavPath, wordsJson, path.join(workDir, `tmp_${i}`));
        const samples = readWavMonoFloat(wavPath);
        const voDur = samples.length / SAMPLE_RATE;

        const segStart = cursor;
        const voStart = segStart + 0.03;
        const segDur = voDur + seg.padAfter + 0.03;
        if (!epicFound && seg.block >= proj.epicStartBlock) { epicStartSec = segStart; epicFound = true; }
        voiceTracks.push({ voStart, samples });

        const isQuote = seg.speaker !== 'narrator';
        const globalWords = localWords.map((w, idx) => {
          let display = w.word;
          if (isQuote && idx === 0) display = '“' + display;
          if (isQuote && idx === localWords.length - 1) display = display + '”';
          return { display, s: Number((voStart + w.s).toFixed(4)), e: Number((voStart + w.e).toFixed(4)) };
        });
        captionGroups.push(...buildCaptionGroups(globalWords, isQuote));

        let subCursor = segStart;
        for (let k = 0; k < seg.subs.length; k++) {
          const sub = seg.subs[k];
          const dur = k === seg.subs.length - 1
            ? Number(((segStart + segDur) - subCursor).toFixed(3))
            : Number((voDur * sub.share).toFixed(3));
          const s = Number(subCursor.toFixed(3));
          const e = Number((subCursor + dur).toFixed(3));
          subCursor = e;
          scenes.push({ s, e, dur: Number((e - s).toFixed(3)), text: sub.text, visual: sub.visual });
          if (sub.sfx) sfxCues.push([Number((s + 0.04).toFixed(3)), sub.sfx]);
        }
        cursor = Number((segStart + segDur).toFixed(3));
      }

      const totalSec = cursor;
      const appendOutro = !noOutro && proj.appendOutro !== false && !!outroInfo.mp4Path;
      const finalDurationSec = totalSec + (appendOutro ? outroInfo.durationSec : 0);

      const totalSamples = Math.round(totalSec * SAMPLE_RATE);
      const left = new Float32Array(totalSamples);
      const right = new Float32Array(totalSamples);
      addAnimeRpgBed(left, right, totalSec, epicStartSec);
      for (const [t, type] of sfxCues) addSfx(left, right, t, type, totalSamples);
      for (const vt of voiceTracks) {
        const idx0 = Math.round(vt.voStart * SAMPLE_RATE);
        for (let n = 0; n < vt.samples.length && idx0 + n < totalSamples; n++) {
          left[idx0 + n] = left[idx0 + n] * 0.45 + vt.samples[n] * 0.98;
          right[idx0 + n] = right[idx0 + n] * 0.45 + vt.samples[n] * 0.98;
        }
      }

      const masterWav = path.join(workDir, 'master.wav');
      writeStereoWav(masterWav, left, right);
      const projectJson = { id: proj.id, title: proj.title, charStyle: proj.charStyle, duration: totalSec, sceneCount: scenes.length, captionGroupCount: captionGroups.length, scenes, captionGroups };
      fs.writeFileSync(path.join(workDir, 'timeline.json'), JSON.stringify(projectJson, null, 2));

      console.log(`  Audio+WordSync ready: ${totalSec.toFixed(2)}s (+outro ${appendOutro ? outroInfo.durationSec.toFixed(2) : '0.00'}s = ${finalDurationSec.toFixed(2)}s) | ${scenes.length} scenes | ${captionGroups.length} caption groups.`);
      if (finalDurationSec > 59.8) throw new Error(`${proj.id} exceeded 1 minute (${finalDurationSec.toFixed(2)}s > 59.8s)!`);
      if (audioOnly) continue;

      await page.evaluate((p) => { window.__SET_PROJECT__(p); window.__RENDER_AT__(0); }, projectJson);

      const FPS = 30;
      const TOTAL_FRAMES = Math.ceil(FPS * totalSec);
      const rawMp4 = appendOutro ? path.join(workDir, `${proj.id}_raw.mp4`) : path.join(OUT_DIR, `${proj.id}.mp4`);
      const outMp4 = path.join(OUT_DIR, `${proj.id}.mp4`);
      const verifyJpg = path.join(OUT_DIR, `verify_${proj.id}.jpg`);

      const ff = spawn(FFMPEG, [
        '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', String(FPS), '-i', 'pipe:0',
        '-i', masterWav,
        '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p',
        '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-movflags', '+faststart',
        '-t', String(totalSec), rawMp4
      ], { stdio: ['pipe', 'ignore', 'pipe'] });

      let ffErr = '';
      ff.stderr.on('data', d => { ffErr += d.toString(); });
      const t0 = Date.now();
      for (let f = 0; f < TOTAL_FRAMES; f++) {
        await page.evaluate((tm) => window.__RENDER_AT__(tm), f / FPS);
        const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
        if (f % 300 === 0 || f === TOTAL_FRAMES - 1) {
          console.log(`    [${proj.id}] Frame ${f + 1}/${TOTAL_FRAMES} (${Math.round(((f + 1) / TOTAL_FRAMES) * 100)}%) | ${((Date.now() - t0) / 1000).toFixed(1)}s`);
        }
      }
      ff.stdin.end();
      await new Promise((resolve, reject) => ff.on('close', c => c === 0 ? resolve() : reject(new Error(ffErr.slice(-500)))));

      if (appendOutro) appendNarratedOutro(rawMp4, outMp4, outroInfo.mp4Path);

      execFileSync(FFMPEG, [
        '-y', '-i', outMp4,
        '-vf', `fps=16/${finalDurationSec},scale=270:480,drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='%{pts\\:hms}':x=8:y=8:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.65,tile=4x4`,
        '-frames:v', '1', '-q:v', '3', verifyJpg
      ], { stdio: 'ignore' });

      const sizeMB = (fs.statSync(outMp4).size / (1024 * 1024)).toFixed(2);
      console.log(`  DONE ${proj.id}.mp4 (${sizeMB} MB | ${finalDurationSec.toFixed(2)}s) | verify: ${verifyJpg}`);

      await generateVoxelCovers(page, proj, OUT_DIR);
    }
  } finally {
    await browser.close();
    server.close();
  }
})();
