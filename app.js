const TEMPLATE_SIZE = { width: 591, height: 1772 };
const TEMPLATES = [
  { id: 'marquee', name: 'Marquee', file: 'cogsino-1.png', bg: '#000000', ink: '#ffface', slots: [{ x: 29, y: 175, w: 532, h: 329, key: [0, 0, 0] }, { x: 34, y: 595, w: 519, h: 361, key: [9, 7, 1] }, { x: 0, y: 1049, w: 591, h: 442, key: [217, 33, 27] }] },
  { id: 'high-roller', name: 'High roller', file: 'cogsino-2.png', bg: '#5b1d42', ink: '#f3c6e0', slots: [{ x: 28, y: 270, w: 534, h: 355 }, { x: 28, y: 655, w: 534, h: 355 }, { x: 28, y: 1040, w: 534, h: 355 }] },
  { id: 'classic', name: 'Classic', file: 'cogsino-3.png', bg: '#fbfbfb', ink: '#14110c', slots: [{ x: 28, y: 234, w: 534, h: 400 }, { x: 28, y: 658, w: 534, h: 400 }, { x: 28, y: 1082, w: 534, h: 400 }] }
];

const CARD_PIPS = [{ rank: 'A', suit: '♠', red: false }, { rank: 'K', suit: '♥', red: true }, { rank: 'Q', suit: '♦', red: true }];
const DECOR = [
  { kind: 'chip', x: -3, y: 16, s: 120, r: -12, color: '#c4263a', label: '100' },
  { kind: 'chip', x: 5, y: 58, s: 64, r: 24, color: '#2456a6', label: '5', far: true },
  { kind: 'chip', x: 92, y: 33, s: 84, r: 8, color: '#1b1b1b', label: '25' },
  { kind: 'chip', x: 85, y: 82, s: 104, r: -30, color: '#6b3fa0', label: '500' },
  { kind: 'chip', x: 46, y: 95, s: 72, r: 40, color: '#c9a13a', label: '1K', far: true, wide: true },
  { kind: 'chip', x: 62, y: 18, s: 52, r: 0, color: '#c4263a', label: '10', far: true, wide: true },
  { kind: 'card', x: 89, y: 6, s: 104, r: 16, rank: 'J', suit: '♣' },
  { kind: 'card', x: -2, y: 76, s: 118, r: -22, rank: 'A', suit: '♥' },
  { kind: 'card', x: 94, y: 58, s: 86, r: -9, rank: '10', suit: '♠', far: true },
  { kind: 'card', x: 24, y: 88, s: 80, r: 12, rank: '7', suit: '♦', far: true, wide: true },
  { kind: 'die', x: 8, y: 36, s: 54, r: -18, face: 3 },
  { kind: 'die', x: 80, y: 52, s: 46, r: 22, face: 5, far: true, wide: true },
  { kind: 'die', x: 12, y: 90, s: 40, r: 38, face: 6, far: true },
  { kind: 'suit', x: 2, y: 2, s: 90, r: -16, text: '♥', far: true, wide: true },
  { kind: 'card', x: 62, y: 86, s: 76, r: -16, rank: 'K', suit: '♠', far: true, wide: true },
  { kind: 'suit', x: 74, y: 20, s: 110, r: 12, text: '♣', far: true, wide: true },
  { kind: 'suit', x: 52, y: 40, s: 320, r: -14, text: '♠', far: true, wide: true },
  { kind: 'suit', x: 30, y: 2, s: 120, r: 18, text: '♦', far: true, wide: true }
];
const PIPS = { 3: [[25, 25], [50, 50], [75, 75]], 5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]], 6: [[28, 22], [72, 22], [28, 50], [72, 50], [28, 78], [72, 78]] };
function decorSvg(item) {
  if (item.kind === 'chip') return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="${item.color}" stroke="#0a0a0a" stroke-width="2"/><circle cx="50" cy="50" r="42" fill="none" stroke="#f6efdc" stroke-width="10" stroke-dasharray="16.5 16.5"/><circle cx="50" cy="50" r="31" fill="none" stroke="#f6efdc" stroke-width="1.5" stroke-dasharray="3 3" opacity=".75"/><circle cx="50" cy="50" r="27" fill="${item.color}" stroke="rgba(0,0,0,.3)"/><text x="50" y="57" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="500" font-size="${item.label.length > 2 ? 15 : 20}" fill="#f6efdc">${item.label.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</text></svg>`;
  if (item.kind === 'card') { const red = item.suit === '♥' || item.suit === '♦'; const ink = red ? '#c4263a' : '#14110c'; return `<svg viewBox="0 0 70 100"><rect x="1" y="1" width="68" height="98" rx="7" fill="#f6efdc" stroke="#d8cdb0"/><g fill="${ink}" font-family="Playfair Display, Georgia, serif" font-weight="800"><text x="7" y="17" font-size="14">${item.rank}</text><text x="7" y="30" font-size="12">${item.suit}</text><text x="35" y="63" font-size="34" text-anchor="middle">${item.suit}</text><g transform="rotate(180 35 50)"><text x="7" y="17" font-size="14">${item.rank}</text><text x="7" y="30" font-size="12">${item.suit}</text></g></g></svg>`; }
  if (item.kind === 'die') return `<svg viewBox="0 0 100 100"><rect x="3" y="3" width="94" height="94" rx="18" fill="#f6efdc" stroke="#cfc3a3" stroke-width="3"/>${PIPS[item.face].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="8" fill="${item.face === 5 ? '#c4263a' : '#14110c'}"/>`).join('')}</svg>`;
  return item.text;
}
function renderDecor() {
  const layer = $('#table-decor'); if (!layer) return;
  layer.innerHTML = DECOR.map((item, index) => `<div class="decor decor-${item.kind}${item.far ? ' far' : ''}${item.wide ? ' wide-only' : ''}" style="--x:${item.x}%;--y:${item.y}%;--s:${item.s};--r:${item.r}deg;--d:${(index * -1.7).toFixed(1)}s">${decorSvg(item)}</div>`).join('');
}

const state = { template: null, photos: [null, null, null], current: 0, stream: null, mirror: true, reviewing: false };
const $ = (selector) => document.querySelector(selector);
const screens = { landing: $('#landing-screen'), camera: $('#camera-screen'), result: $('#result-screen') };

function showScreen(name) { Object.values(screens).forEach((screen) => screen.classList.remove('active')); screens[name].classList.add('active'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function updateLandingAction() { $('.landing-cta').firstChild.textContent = state.photos.some(Boolean) ? 'Deal me in' : 'Pick a card to begin'; }
function makeFallbackTemplate(template) {
  const canvas = document.createElement('canvas'); canvas.width = TEMPLATE_SIZE.width; canvas.height = TEMPLATE_SIZE.height;
  const ctx = canvas.getContext('2d'); ctx.fillStyle = template.bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = template.ink; ctx.font = 'bold 26px sans-serif'; ctx.fillText('UBC CSS', 32, 70);
  ctx.font = 'bold 34px sans-serif'; ctx.fillText('COG-SINO 2026', 30, 150);
  return canvas.toDataURL();
}
const SUITS = ['♠', '♥', '♦'];
function makePlaceholder(slot, index) {
  const canvas = document.createElement('canvas'); canvas.width = slot.w; canvas.height = slot.h; const ctx = canvas.getContext('2d');
  const felt = ctx.createRadialGradient(slot.w / 2, slot.h * .45, 10, slot.w / 2, slot.h / 2, Math.max(slot.w, slot.h) * .75);
  felt.addColorStop(0, '#1d5a42'); felt.addColorStop(.55, '#0d3326'); felt.addColorStop(1, '#03110b'); ctx.fillStyle = felt; ctx.fillRect(0, 0, slot.w, slot.h);
  ctx.save(); ctx.strokeStyle = 'rgba(227,189,91,.09)'; ctx.lineWidth = 1; for (let d = -slot.h; d < slot.w + slot.h; d += 26) { ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d + slot.h, slot.h); ctx.moveTo(d, slot.h); ctx.lineTo(d + slot.h, 0); ctx.stroke(); } ctx.restore();
  const inset = Math.round(Math.min(slot.w, slot.h) * .07); ctx.strokeStyle = '#e3bd5b'; ctx.lineWidth = 3; ctx.strokeRect(inset, inset, slot.w - inset * 2, slot.h - inset * 2);
  ctx.setLineDash([6, 8]); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(247,220,142,.55)'; ctx.strokeRect(inset + 9, inset + 9, slot.w - inset * 2 - 18, slot.h - inset * 2 - 18); ctx.setLineDash([]);
  const suit = SUITS[index % SUITS.length]; const red = suit !== '♠'; const size = Math.min(slot.w, slot.h);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(247,220,142,.55)'; ctx.shadowBlur = 24;
  ctx.fillStyle = red ? '#c4263a' : '#f6efdc'; ctx.font = `800 ${Math.round(size * .42)}px 'Playfair Display', Georgia, serif`; ctx.fillText(suit, slot.w / 2, slot.h * .44);
  ctx.shadowBlur = 0; ctx.fillStyle = '#e3bd5b'; ctx.font = `500 ${Math.round(size * .06)}px 'JetBrains Mono', monospace`; ctx.fillText(`PHOTO ${String(index + 1).padStart(2, '0')}`, slot.w / 2, slot.h * .8);
  ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.font = `800 ${Math.round(size * .075)}px 'Playfair Display', Georgia, serif`; ctx.fillStyle = red ? '#c4263a' : '#f6efdc'; ctx.fillText(suit, inset + 16, inset + 14);
  return canvas;
}
// Draw source into a slot. Template pixels that do not match the slot's key colour (overlapping art) stay on top.
function compositeSlot(ctx, source, slot) {
  const sw = source.naturalWidth || source.width; const sh = source.naturalHeight || source.height;
  const layer = document.createElement('canvas'); layer.width = slot.w; layer.height = slot.h; const lctx = layer.getContext('2d');
  const scale = Math.max(slot.w / sw, slot.h / sh); lctx.drawImage(source, (slot.w - sw * scale) / 2, (slot.h - sh * scale) / 2, sw * scale, sh * scale);
  if (!slot.key) { ctx.drawImage(layer, slot.x, slot.y); return; }
  const base = ctx.getImageData(slot.x, slot.y, slot.w, slot.h); const top = lctx.getImageData(0, 0, slot.w, slot.h); const [kr, kg, kb] = slot.key;
  for (let i = 0; i < base.data.length; i += 4) {
    const dist = Math.abs(base.data[i] - kr) + Math.abs(base.data[i + 1] - kg) + Math.abs(base.data[i + 2] - kb);
    const keep = Math.min(1, Math.max(0, (dist - 60) / 90));
    for (let c = 0; c < 3; c += 1) base.data[i + c] = base.data[i + c] * keep + top.data[i + c] * (1 - keep);
  }
  ctx.putImageData(base, slot.x, slot.y);
}
function loadImage(src) { return new Promise((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = reject; image.src = src; }); }
async function composeStrip(template, photos) {
  const canvas = document.createElement('canvas'); canvas.width = TEMPLATE_SIZE.width; canvas.height = TEMPLATE_SIZE.height; const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const frame = await loadImage(template.file).catch(() => loadImage(makeFallbackTemplate(template))); ctx.drawImage(frame, 0, 0);
  for (let index = 0; index < template.slots.length; index += 1) { const source = photos[index] ? await loadImage(photos[index]) : makePlaceholder(template.slots[index], index); compositeSlot(ctx, source, template.slots[index]); }
  return canvas;
}
function renderTemplateCards() {
  const grid = $('#template-grid');
  TEMPLATES.forEach((template, index) => {
    const card = document.createElement('button'); card.className = 'template-card'; card.dataset.template = template.id; const pip = CARD_PIPS[index % CARD_PIPS.length]; card.classList.toggle('red-suit', pip.red); card.innerHTML = `<span class="card-pip" aria-hidden="true">${pip.rank}<br>${pip.suit}</span><img class="template-thumb" alt="${template.name} template preview"><span class="template-meta"><span>${template.name}</span></span><span class="card-pip card-pip-bottom" aria-hidden="true">${pip.rank}<br>${pip.suit}</span>`;
    const image = card.querySelector('img'); document.fonts.ready.then(() => composeStrip(template, [])).then((strip) => { image.src = strip.toDataURL('image/jpeg', .85); });
    card.addEventListener('click', () => { state.template = template; document.querySelectorAll('.template-card').forEach((item) => item.classList.remove('selected')); card.classList.add('selected'); $('.landing-cta').disabled = false; updateLandingAction(); }); grid.append(card);
  });
}
function updateCaptureList() { document.querySelectorAll('.capture-slot').forEach((slot, index) => { slot.classList.toggle('active', index === state.current); slot.classList.toggle('done', Boolean(state.photos[index])); slot.querySelector('.slot-text').textContent = state.photos[index] ? 'Captured' : `Photo ${String(index + 1).padStart(2, '0')}`; }); $('#progress-label').textContent = `SPIN ${String(state.current + 1).padStart(2, '0')} / 03`; }
function setupCaptureList() { $('#capture-list').innerHTML = [1, 2, 3].map((number) => `<div class="capture-slot"><span class="slot-number">${number}</span><span class="slot-text">Photo ${String(number).padStart(2, '0')}</span></div>`).join(''); }
async function startCamera() {
  if (state.photos.every(Boolean)) { await renderResult(); showScreen('result'); return; }
  showScreen('camera'); state.current = state.photos.findIndex((photo) => !photo); if (state.current < 0) state.current = 0; updateCaptureList();
  stopCamera();
  $('#camera-error').hidden = true;
  $('#capture-button').disabled = true;
  $('#camera-status').textContent = 'Requesting camera access...';
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw new DOMException('Camera access requires a secure context.', 'SecurityError');
    state.stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false });
    $('#camera-video').srcObject = state.stream;
    $('#camera-error').hidden = true;
    $('#capture-button').disabled = false;
    $('#camera-status').textContent = 'Ready when you are';
  } catch (error) {
    const title = $('#camera-error strong');
    const detail = $('#camera-error span');
    title.textContent = error.name === 'NotAllowedError' ? 'Camera permission is blocked.' : error.name === 'NotFoundError' ? 'No camera was found.' : 'Camera needs localhost or HTTPS.';
    detail.textContent = error.name === 'NotAllowedError' ? 'Allow camera access for this site, then try again.' : error.name === 'NotFoundError' ? 'Upload a photo for each slot instead.' : 'Open this booth at http://localhost, then try again.';
    $('#camera-error').hidden = false;
    $('#capture-button').disabled = true;
    $('#camera-status').textContent = title.textContent;
  }
}
function countdownAndCapture() { if (!state.template || !$('#camera-video').srcObject) return; const countdown = $('#countdown'); let value = 3; countdown.textContent = value; const timer = setInterval(() => { value -= 1; if (value > 0) countdown.textContent = value; else { clearInterval(timer); countdown.textContent = ''; captureFrame(); } }, 800); }
function captureFrame() { const video = $('#camera-video'); const canvas = document.createElement('canvas'); canvas.width = video.videoWidth || 1280; canvas.height = video.videoHeight || 960; const ctx = canvas.getContext('2d'); ctx.save(); if (state.mirror) { ctx.translate(canvas.width, 0); ctx.scale(-1, 1); } ctx.drawImage(video, 0, 0, canvas.width, canvas.height); ctx.restore(); state.photos[state.current] = canvas.toDataURL('image/jpeg', .92); $('#flash').classList.remove('fire'); void $('#flash').offsetWidth; $('#flash').classList.add('fire'); advanceAfterCapture(); }
function showCaptureReview() { state.reviewing = true; $('#capture-preview').src = state.photos[state.current]; $('#capture-review').hidden = false; $('#capture-button').disabled = true; $('#camera-status').textContent = 'Check the frame, then keep it or retake it.'; }
function continueCurrentPhoto() { state.reviewing = false; $('#capture-review').hidden = true; $('#capture-button').disabled = false; if (state.current < 2) { state.current += 1; updateCaptureList(); $('#camera-status').textContent = 'Nice. Next frame when you’re ready.'; } else { stopCamera(); renderResult(); showScreen('result'); } }
function retakeCurrentPhoto() { state.photos[state.current] = null; state.reviewing = false; $('#capture-review').hidden = true; $('#capture-button').disabled = false; updateCaptureList(); $('#camera-status').textContent = 'Ready when you are'; }
function advanceAfterCapture() { showCaptureReview(); }
function uploadPhoto(file) { if (!file) return; const reader = new FileReader(); reader.onload = () => { state.photos[state.current] = reader.result; showCaptureReview(); }; reader.readAsDataURL(file); }
function stopCamera() { if (state.stream) { state.stream.getTracks().forEach((track) => track.stop()); state.stream = null; } $('#camera-video').srcObject = null; }
async function renderResult() { const strip = await composeStrip(state.template, state.photos); const canvas = $('#result-canvas'); const ctx = canvas.getContext('2d'); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(strip, 0, 0); }
function downloadResult() { const link = document.createElement('a'); link.download = `ubc-css-photo-strip-${state.template.id}.png`; link.href = $('#result-canvas').toDataURL('image/png'); link.click(); }
async function shareResult() { const status = $('#share-status'); if (!navigator.share) { status.textContent = 'Sharing is not supported here. Download the PNG instead.'; return; } const blob = await new Promise((resolve) => $('#result-canvas').toBlob(resolve, 'image/png')); const file = new File([blob], 'ubc-css-photo-strip.png', { type: 'image/png' }); try { await navigator.share({ title: 'My UBC CSS photo strip', files: [file] }); } catch (error) { if (error.name !== 'AbortError') status.textContent = 'Could not share this strip from your browser.'; } }

document.addEventListener('click', (event) => { const action = event.target.closest('[data-action]')?.dataset.action; if (!action) return; if (action === 'start' || action === 'retry-camera') startCamera(); if (action === 'capture') countdownAndCapture(); if (action === 'upload-current') $('#upload-input').click(); if (action === 'continue-current') continueCurrentPhoto(); if (action === 'retake-current') retakeCurrentPhoto(); if (action === 'download') downloadResult(); if (action === 'share') shareResult(); if (action === 'change-template') { stopCamera(); showScreen('landing'); updateLandingAction(); } if (action === 'retake') { state.photos = [null, null, null]; updateLandingAction(); startCamera(); } if (action === 'home') { stopCamera(); state.photos = [null, null, null]; updateLandingAction(); showScreen('landing'); } });
$('#upload-input').addEventListener('change', (event) => uploadPhoto(event.target.files[0]));
$('#mirror-toggle').addEventListener('change', (event) => { state.mirror = event.target.checked; });
renderDecor(); renderTemplateCards(); setupCaptureList();
