import { MEME_MEDIA } from './meme-media.js';
import { MediaViewer } from './media-viewer.js';
import { resolveRoll, EARLY_MYTHIC_RATE, EARLY_LEGENDARY_RATE } from './roll-engine.js';
import { playMythic } from './mythic-effects.js';
import { MEMES, RARITY_CONFIG } from "./memes-data.js";
import { audio } from "./audio-engine.js";
import { ConfettiSystem } from "./fx-confetti.js";
import { MemeStageRenderer } from "./meme-stage.js";

const STORAGE_KEY = "mystery_drop_2026_unlocked";
const PITY_KEY = "mystery_drop_2026_pity";
const MAX_TAPS = 5;

const SEAL_STAGES = [
  { color: "#3b82f6", label: "Phong ấn: Sơ Cấp", dmg: "CRIT! -20%" },
  { color: "#8b5cf6", label: "Phong ấn: Trung Cấp", dmg: "SUPER! -40%" },
  { color: "#a855f7", label: "Phong ấn: Cao Cấp", dmg: "MEGA! -60%" },
  { color: "#f59e0b", label: "Phong ấn: Huyền Thoại", dmg: "ULTRA! -80%" },
  { color: "#ec4899", label: "PHÁ VỠ PHONG ẤN!", dmg: "JACKPOT!" }
];

// DOM References
const appPanel = document.getElementById("appPanel");
const chestStageView = document.getElementById("chestStageView");
const revealStageView = document.getElementById("revealStageView");
const chestArena = document.getElementById("chestArena");
const chestAura = document.getElementById("chestAura");
const hitLayer = document.getElementById("hitLayer");
const sealFill = document.getElementById("sealFill");
const sealTierName = document.getElementById("sealTierName");
const sealCounter = document.getElementById("sealCounter");
const hintText = document.getElementById("hintText");
const tapBtn = document.getElementById("tapBtn");
const nextSpinBtn = document.getElementById("nextSpinBtn");
const flashOverlay = document.getElementById("flashOverlay");
const pityCountEl = document.getElementById("pityCount");

// Reveal Card DOM
const holoWrapper = document.getElementById("holoWrapper");
const memeCard = document.getElementById("memeCard");
const holoGlare = document.getElementById("holoGlare");
const rarityBadge = document.getElementById("rarityBadge");
const cardCode = document.getElementById("cardCode");
const memeTitle = document.getElementById("memeTitle");
const memeDesc = document.getElementById("memeDesc");
const clipLink = document.getElementById("clipLink");

// Dex & Modal DOM
const dexCount = document.getElementById("dexCount");
const dexStrip = document.getElementById("dexStrip");
const resetDexBtn = document.getElementById("resetDexBtn");
const soundToggle = document.getElementById("soundToggle");
const ratesModal = document.getElementById("ratesModal");
const openRatesBtn = document.getElementById("openRatesBtn");
const closeRatesBtn = document.getElementById("closeRatesBtn");

// Subsystems
const confetti = new ConfettiSystem(document.getElementById("confettiCanvas"));
const stageRenderer = new MemeStageRenderer(
  document.getElementById("memeCanvas"),
  document.getElementById("customMediaImg"),
  document.getElementById("customMediaVid")
);

const readStorage = (key, fallback) => {
  try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); } catch { return fallback; }
};
const writeStorage = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { document.getElementById('statusMessage').textContent = 'Trình duyệt không cho lưu tiến độ. Bạn vẫn có thể chơi trong phiên này.'; } };
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let motionOff = motionPreference.matches;
document.documentElement.dataset.motion = motionOff ? 'off' : 'on';
const mediaViewer = new MediaViewer(audio, meme => {
  audio.stopAll();
  if(meme.rarity==='mythic' && meme.num>24)playMythic(audio,meme.id);
  else audio.playMemeSound(meme.sound);
});
// State
let taps = 0;
let unlockedIds = new Set((Array.isArray(readStorage(STORAGE_KEY, [])) ? readStorage(STORAGE_KEY, []) : []).filter(id => MEMES.some(m => m.id === id)));
let pityCounter = Math.max(0, Math.min(9, Number(readStorage(PITY_KEY, 0)) || 0));
let sessionOpenedCount = 0;
let rolling = false;
let earlySignal = null;

// URL Rigging (?first=rick)
const urlParams = new URLSearchParams(window.location.search);
const riggedFirstId = urlParams.get("first");

function saveState() {
  writeStorage(STORAGE_KEY, [...unlockedIds]);
  writeStorage(PITY_KEY, pityCounter);
  pityCountEl.textContent = String(pityCounter);
}


function spawnHitText(label, color) {
  const el = document.createElement("span");
  el.className = "hit-float";
  el.textContent = label;
  el.style.color = color;
  el.style.left = `${35 + Math.random() * 30}%`;
  el.style.top = `${25 + Math.random() * 25}%`;
  hitLayer.appendChild(el);
  setTimeout(() => el.remove(), 760);
}

async function handleChestHit() {
  if (rolling) return;
  if (!chestStageView.classList.contains("active")) return;

  if(taps===0){
    const roll=Math.random();
    earlySignal = pityCounter>=9 ? 'mythic' : roll<EARLY_MYTHIC_RATE ? 'mythic' : roll<EARLY_MYTHIC_RATE+EARLY_LEGENDARY_RATE ? 'legendary' : null;
  }
  taps++;
  document.getElementById("sealMeter").setAttribute("aria-valuenow", String(taps));
  const stage = SEAL_STAGES[Math.min(taps - 1, SEAL_STAGES.length - 1)];
  const pct = Math.min(100, (taps / MAX_TAPS) * 100);

  audio.playTap(taps);
  sealFill.style.width = `${pct}%`;
  sealTierName.textContent = stage.label;
  sealCounter.textContent = `${taps} / ${MAX_TAPS}`;
  chestAura.style.setProperty("--active-glow", stage.color);
  chestAura.style.transform = `scale(${1 + taps * 0.14})`;
  spawnHitText(stage.dmg, stage.color);

  // Shake panel
  appPanel.classList.remove("panel-shake-light", "panel-shake-heavy");
  void appPanel.offsetWidth;
  appPanel.classList.add(taps >= 3 ? "panel-shake-heavy" : "panel-shake-light");

  const remain = MAX_TAPS - taps;
  if (remain > 0) {
    hintText.textContent = `⚡ Chỉ còn ${remain} lớp phong ấn nữa!`;
    tapBtn.textContent = `🔨 ĐẬP TIẾP (${taps}/${MAX_TAPS})`;
  } else {
    rolling = true;
    tapBtn.disabled = true;
    chestArena.disabled = true;
    const result = resolveRoll({memes:MEMES,config:RARITY_CONFIG,owned:unlockedIds,pity:pityCounter,forcedId:sessionOpenedCount===0?riggedFirstId:null});
    const chosen = result.meme;
    try {
      if (result.signal==='mythic'||result.signal==='legendary'||earlySignal) {
        const signal=earlySignal||result.signal;
        appPanel.dataset.charge=signal;
        hintText.textContent=signal==='mythic'?'✦ TÍN HIỆU THẦN THOẠI — ĐANG XÁC NHẬN…':'✦ TÍN HIỆU HUYỀN THOẠI — ĐANG XÁC NHẬN…';
        audio.tone(signal==='mythic'?880:440,'sine',.7,.1);
        await new Promise(resolve=>setTimeout(resolve,motionOff?0:900));
      }
      if(result.miss || (earlySignal==='mythic'&&chosen.rarity!=='mythic') || (earlySignal==='legendary'&&!['legendary','mythic'].includes(chosen.rarity))){
        appPanel.dataset.charge='fail';
        hintText.textContent=result.miss?'💔 LỆCH RỒI! HUYỀN THOẠI XUẤT HIỆN.':'💨 TÍN HIỆU TAN BIẾN…';
        audio.tone(330,'sawtooth',.25,.1);audio.tone(110,'triangle',.5,.12,.2);
        await new Promise(resolve=>setTimeout(resolve,motionOff?0:800));
      }
    } finally { delete appPanel.dataset.charge; rolling=false;tapBtn.disabled=false;chestArena.disabled=false; }

    sessionOpenedCount++;
    if (chosen.rarity === "mythic") {
      pityCounter = 0;
    } else {
      pityCounter = Math.min(10, pityCounter + 1);
    }
    unlockedIds.add(chosen.id);
    saveState();
    renderDex();
    revealMeme(chosen, true);
  }
}

function revealMeme(meme, withExplosion = true) {
  const rInfo = RARITY_CONFIG[meme.rarity];
  mediaViewer.show(meme);

  if (withExplosion && !motionOff) {
    flashOverlay.style.opacity = "0.12";
    setTimeout(() => {
      flashOverlay.style.opacity = "0";
    }, 340);
    confetti.burst(rInfo.color);
  }


  memeCard.dataset.mythic = String(meme.rarity==='mythic');
  if(withExplosion && meme.rarity==='mythic' && !motionOff) {
    const explosion=document.createElement('div');explosion.className='mythic-explosion';explosion.setAttribute('aria-hidden','true');
    explosion.textContent='✦ THẦN THOẠI ✦';document.body.append(explosion);setTimeout(()=>explosion.remove(),1800);
    confetti.burst('#ffd75c');
  }

  memeCard.style.borderColor = rInfo.color;
  memeCard.style.boxShadow = `0 0 36px ${rInfo.color}55`;
  rarityBadge.textContent = rInfo.label;
  rarityBadge.style.background = rInfo.color;
  cardCode.textContent = `#${String(meme.num).padStart(2, "0")}/${MEMES.length}`;
  memeTitle.textContent = `${meme.emoji} ${meme.title}`;
  memeDesc.textContent = meme.desc;
  clipLink.href = MEME_MEDIA[meme.id]?.sourceUrl || meme.url;
  clipLink.textContent = MEME_MEDIA[meme.id]?.localVideo ? "↗ Mở video" : MEME_MEDIA[meme.id] ? "↗ Xem bản đầy đủ" : "🎬 Tìm / xem clip";

  chestStageView.classList.remove("active");
  revealStageView.classList.add("active");

  memeCard.classList.remove("card-reveal-pop");
  void memeCard.offsetWidth;
  memeCard.classList.add("card-reveal-pop");

  stageRenderer.render(meme);
  memeTitle.focus({ preventScroll: true });
  mediaViewer.autoplay();
}

function resetToChest() {
  stageRenderer.stop();
  mediaViewer.stop();
  taps = 0;
  document.getElementById("sealMeter").setAttribute("aria-valuenow", "0");
  sealFill.style.width = "0%";
  sealTierName.textContent = "Phong ấn: Sơ Cấp";
  sealCounter.textContent = `0 / ${MAX_TAPS}`;
  chestAura.style.setProperty("--active-glow", "#3b82f6");
  chestAura.style.transform = "scale(1)";
  hintText.textContent = "Chạm liên tục vào rương để phá 5 lớp phong ấn";
  tapBtn.textContent = "⚡ ĐẬP PHONG ẤN MỞ RƯƠNG";

  revealStageView.classList.remove("active");
  chestStageView.classList.add("active");
  tapBtn.focus({ preventScroll: true });
}

function renderDex() {
  dexCount.textContent = String(unlockedIds.size);
  renderLibrary();
  dexStrip.innerHTML = "";

  if (unlockedIds.size === 0) {
    dexStrip.innerHTML = '<span class="dex-empty">Chưa mở khóa vật phẩm nào...</span>';
    return;
  }

  // Hiển thị theo thứ tự mới mở gần nhất lên đầu
  const list = [...unlockedIds].reverse();
  list.forEach((id) => {
    const meme = MEMES.find((m) => m.id === id);
    if (!meme) return;
    const rInfo = RARITY_CONFIG[meme.rarity];
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "dex-chip";
    chip.style.borderColor = rInfo.color;
    chip.textContent = `${meme.emoji} ${meme.title.split("—")[0].trim()}`;
    chip.title = "Nhấn để xem lại thẻ này";
    chip.addEventListener("click", () => { if(!rolling) revealMeme(meme, false); });
    dexStrip.appendChild(chip);
  });
}

// 3D Holographic Card Tilt
holoWrapper.addEventListener("pointermove", (e) => {
  if (motionOff || e.pointerType === "touch" || !mediaViewer.box.hidden) return;
  const rect = memeCard.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;
  const rotY = (x - 0.5) * 16;
  const rotX = (0.5 - y) * 16;

  memeCard.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  holoGlare.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.26), transparent 60%)`;
});

holoWrapper.addEventListener("pointerleave", () => {
  memeCard.style.transform = "rotateX(0deg) rotateY(0deg)";
});

// Event Listeners
tapBtn.addEventListener("click", handleChestHit);
chestArena.addEventListener("click", handleChestHit);

nextSpinBtn.addEventListener("click", resetToChest);

soundToggle.addEventListener("click", () => {
  const isMuted = audio.toggleMute();
  mediaViewer.stop();
  soundToggle.textContent = isMuted ? "🔇" : "🔊";
  soundToggle.setAttribute("aria-pressed", String(isMuted));
  writeStorage("meme_muted", isMuted);
});

openRatesBtn.addEventListener("click", () => ratesModal.showModal());
closeRatesBtn.addEventListener("click", () => ratesModal.close());
ratesModal.addEventListener("click", (e) => {
  const r = ratesModal.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) ratesModal.close();
});

resetDexBtn.addEventListener("click", () => {
  if (rolling) return;
  if (!window.confirm("Xóa bộ sưu tập và tiến độ bảo hiểm trên thiết bị này?")) return;
  unlockedIds.clear();
  pityCounter = 0;
  saveState();
  renderDex();
  resetToChest();
});

const searchInput = document.getElementById('memeSearch');
const rarityFilter = document.getElementById('rarityFilter');
const ownedFilter = document.getElementById('ownedFilter');
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase();
function renderLibrary() {
  const grid = document.getElementById('libraryGrid');
  grid.replaceChildren();
  const query = normalize(document.getElementById('memeSearch').value);
  const list = MEMES.filter(m => normalize(m.title + ' ' + m.desc).includes(query)
    && (document.getElementById('rarityFilter').value === 'all' || m.rarity === document.getElementById('rarityFilter').value)
    && (document.getElementById('ownedFilter').value === 'all' || unlockedIds.has(m.id) === (document.getElementById('ownedFilter').value === 'owned')));
  for (const meme of list) {
    const owned = unlockedIds.has(meme.id);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'archive-card' + (owned ? ' is-owned' : '');
    card.style.setProperty('--card-accent', RARITY_CONFIG[meme.rarity].color);
    card.style.setProperty('--poster-hue', (meme.num * 47) % 360);
    card.setAttribute('aria-label', `${meme.title}. ${owned ? 'Đã mở khóa, xem lại' : 'Chưa mở khóa, xem trước'}`);
    const art = document.createElement('span'); art.className = 'archive-art'; art.textContent = meme.emoji;
    const media=MEME_MEDIA[meme.id];
    if(media){
      const image=document.createElement('img');image.src=media.poster;image.alt='';image.loading='lazy';image.decoding='async';image.width=480;image.height=360;
      image.addEventListener('error',()=>{image.remove();art.classList.remove('has-poster');art.textContent=meme.emoji;},{once:true});
      art.textContent='';art.append(image);art.classList.add('has-poster');
    }
    const code = document.createElement('span'); code.className = 'archive-code'; code.textContent = '#' + String(meme.num).padStart(3, '0') + (owned ? ' · ĐÃ MỞ' : ' · XEM TRƯỚC');
    const name = document.createElement('strong'); name.textContent = meme.title;
    const rarity = document.createElement('small'); rarity.textContent = RARITY_CONFIG[meme.rarity].label;
    card.append(art, code, name, rarity);
    card.addEventListener('click', () => {
      if(rolling)return;
      revealMeme(meme, false);
      appPanel.scrollIntoView({ behavior: motionOff ? 'instant' : 'smooth', block: 'center' });
      document.getElementById('statusMessage').textContent = owned ? 'Đang xem lại meme đã sưu tập.' : 'Chế độ xem trước — mở rương để thêm meme vào bộ sưu tập.';
    });
    grid.append(card);
  }
  document.getElementById('libraryCount').textContent = `${list.length} / ${MEMES.length} meme`;
  document.getElementById('libraryEmpty').hidden = list.length > 0;
  document.getElementById('collectionProgress').max = MEMES.length;
  document.getElementById('collectionProgress').value = unlockedIds.size;
}
for (const control of [searchInput, rarityFilter, ownedFilter]) control.addEventListener('input', renderLibrary);
const motionToggle = document.getElementById('motionToggle');
function updateMotion() {
  mediaViewer.stop();
  document.documentElement.dataset.motion = motionOff ? 'off' : 'on';
  motionToggle.textContent = motionOff ? 'Bật hiệu ứng' : 'Tạm dừng hiệu ứng';
  memeCard.style.transform = '';
  confetti.particles = [];
  if (stageRenderer.currentMeme && revealStageView.classList.contains('active')) stageRenderer.startLoop();
}
motionToggle.addEventListener('click', () => { motionOff = !motionOff; updateMotion(); });
motionPreference.addEventListener('change', e => { motionOff = e.matches; updateMotion(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { stageRenderer.stop(); audio.ctx?.suspend(); }
  else if (revealStageView.classList.contains('active')) stageRenderer.startLoop();
});
audio.muted = readStorage('meme_muted', false) === true;
audio.volume = Math.max(0, Math.min(1, Number(readStorage('meme_volume', .35)) || 0));
soundToggle.textContent = audio.muted ? '🔇' : '🔊';
soundToggle.setAttribute('aria-pressed', String(audio.muted));
const volume = document.getElementById('volumeControl'); volume.value = audio.volume * 100;
volume.addEventListener('input', () => { mediaViewer.stop(); audio.volume = Number(volume.value) / 100; audio.master?.gain.setValueAtTime(audio.muted ? 0 : audio.volume, audio.ctx.currentTime); writeStorage('meme_volume', audio.volume); });
updateMotion();
// Init UI
pityCountEl.textContent = String(pityCounter);
renderDex();
