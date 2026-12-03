import { MEME_MEDIA } from './meme-media.js';
import { drawMythic } from './mythic-effects.js';
/**
 * 60fps Animated Meme Stage Engine
 * Vẽ hiệu ứng động trực tiếp lên HTML5 Canvas cho từng meme, đảm bảo không bao giờ
 * bị lỗi ảnh đen do link ngoài chết, đồng thời hỗ trợ override nếu có file GIF thật.
 */
export class MemeStageRenderer {
  constructor(canvas, imgEl, vidEl) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.imgEl = imgEl;
    this.vidEl = vidEl;
    this.rafId = null;
    this.startTime = 0;
    this.currentMeme = null;
  }

  stop() {
    this.imgEl.onload = null;
    this.imgEl.onerror = null;
    this.vidEl.pause();
    this.vidEl.onerror = null;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  render(meme) {
    this.stop();
    this.currentMeme = meme;
    this.startTime = performance.now();

    // Reset media visibility
    this.imgEl.alt = meme.title;
    this.canvas.setAttribute("role", "img");
    this.canvas.setAttribute("aria-label", `${meme.title}: ${meme.desc}`);
    this.canvas.hidden = false;
    this.imgEl.hidden = true;
    this.vidEl.hidden = true;

    const media=MEME_MEDIA[meme.id];
    if(media && !meme.customGif){
      this.drawFrame(meme,0);
      this.imgEl.onload=()=>{
        this.stop();this.imgEl.hidden=false;this.canvas.hidden=true;
        if(document.getElementById('sourcePlayer').hidden)document.getElementById('mediaStatus').textContent='Ảnh preview · '+media.credit+' · Âm hiệu ngắn phát khi chọn; video chỉ phát đoạn meme.';
      };
      this.imgEl.onerror=()=>{
        document.getElementById('mediaStatus').textContent='Không tải được ảnh preview. Bạn vẫn có thể xem clip hoặc đọc giải thích bên dưới.';
        this.imgEl.hidden=true;this.canvas.hidden=false;this.startLoop();
      };
      this.imgEl.src=media.poster;
      return;
    }
    // Nếu người dùng cấu hình customGif thật trong assets/memes/
    if (meme.customGif && meme.customGif.trim() !== "") {
      const src = meme.customGif.trim();
      if (src.endsWith(".mp4") || src.endsWith(".webm")) {
        this.vidEl.onerror = () => {
          this.vidEl.hidden = true;
          this.canvas.hidden = false;
          this.startLoop();
        };
        this.vidEl.src = src;
        this.vidEl.hidden = false;
        this.canvas.hidden = true;
        if (document.documentElement.dataset.motion !== 'off') this.vidEl.play().catch(() => {});
        return;
      } else {
        this.imgEl.onload = () => {
          this.imgEl.hidden = false;
          this.canvas.hidden = true;
        };
        this.imgEl.onerror = () => {
          // Fallback về Canvas animation nếu file lỗi
          this.imgEl.hidden = true;
          this.canvas.hidden = false;
          this.startLoop();
        };
        this.imgEl.src = src;
        return;
      }
    }

    this.startLoop();
  }

  startLoop() {
    if (!this.currentMeme) return;
    if (!this.vidEl.hidden) {
      if (document.documentElement.dataset.motion === 'off' || document.hidden) this.vidEl.pause();
      else this.vidEl.play().catch(() => {});
      return;
    }
    if (!this.imgEl.hidden) {
      if (MEME_MEDIA[this.currentMeme.id] || document.documentElement.dataset.motion !== 'off') return;
      this.imgEl.hidden = true;
      this.canvas.hidden = false;
    }
    this.stop();
    const tick = (now) => {
      const t = document.documentElement.dataset.motion === "off" ? 0 : (now - this.startTime) / 1000;
      this.drawFrame(this.currentMeme, t);
      if (document.documentElement.dataset.motion !== "off" && !document.hidden) this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  drawFrame(meme, t) {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    ctx.clearRect(0, 0, W, H);

    if (meme.rarity === 'mythic') { drawMythic(ctx,W,H,t,meme); return; }
    switch (meme.scene) {
      case "rick":
        this.sceneRick(ctx, W, H, t);
        break;
      case "coffin":
        this.sceneCoffin(ctx, W, H, t);
        break;
      case "gigachad":
        this.sceneGigachad(ctx, W, H, t);
        break;
      case "emotional":
        this.sceneEmotional(ctx, W, H, t);
        break;
      case "tobecontinued":
        this.sceneToBeContinued(ctx, W, H, t);
        break;
      case "weide":
        this.sceneWeide(ctx, W, H, t);
        break;
      case "concaidit":
        this.sceneConCaiNit(ctx, W, H, t);
        break;
      case "colam":
        this.sceneCoLam(ctx, W, H, t);
        break;
      case "maxwell":
        this.sceneMaxwell(ctx, W, H, t);
        break;
      case "nyan":
        this.sceneNyan(ctx, W, H, t);
        break;
      case "bonk":
        this.sceneBonk(ctx, W, H, t);
        break;
      case "xp_error":
        this.sceneXpError(ctx, W, H, t);
        break;
      case "stonks":
        this.sceneStonks(ctx, W, H, t);
        break;
      case "toctruong":
        this.sceneTocTruong(ctx, W, H, t);
        break;
      case "pikachu":
        this.scenePikachu(ctx, W, H, t);
        break;
      case "galaxy_brain":
        this.sceneGalaxyBrain(ctx, W, H, t);
        break;
      case "woman_cat":
        this.sceneWomanCat(ctx, W, H, t);
        break;
      case "drake":
        this.sceneDrake(ctx, W, H, t);
        break;
      case "kermit":
        this.sceneKermit(ctx, W, H, t);
        break;
      case "this_is_fine":
        this.sceneThisIsFine(ctx, W, H, t);
        break;
      case "sad_cat":
        this.sceneSadCat(ctx, W, H, t);
        break;
      case "doge":
        this.sceneDoge(ctx, W, H, t);
        break;
      case "pablo":
        this.scenePablo(ctx, W, H, t);
        break;
      case "loading_99":
        this.sceneLoading99(ctx, W, H, t);
        break;
      default:
        this.sceneDefault(ctx, W, H, t, meme);
    }
  }

  // --- HELPER: RAYS ---
  drawSunburst(ctx, cx, cy, count, angleOffset, c1, c2) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angleOffset);
    const step = (Math.PI * 2) / count;
    for (let i = 0; i < count; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 360, i * step, (i + 0.5) * step);
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? c1 : c2;
      ctx.fill();
    }
    ctx.restore();
  }

  // 1. RICKROLL
  sceneRick(ctx, W, H, t) {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#1e1b4b");
    grad.addColorStop(0.5, "#831843");
    grad.addColorStop(1, "#312e81");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Spotlights
    for (let i = 0; i < 3; i++) {
      const sway = Math.sin(t * 2.5 + i * 2) * 0.45;
      ctx.save();
      ctx.translate(W * (0.25 + i * 0.25), 0);
      ctx.rotate(sway);
      ctx.fillStyle = "rgba(255, 255, 255, 0.11)";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-55, H + 40);
      ctx.lineTo(55, H + 40);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Dancing Rick figure
    const bounce = Math.abs(Math.sin(t * 7)) * 12;
    const lean = Math.sin(t * 3.5) * 0.18;
    ctx.save();
    ctx.translate(W / 2, H * 0.54 - bounce);
    ctx.rotate(lean);

    // Trench coat
    ctx.fillStyle = "#d6c7b2";
    ctx.beginPath();
    ctx.roundRect(-34, -10, 68, 86, 12);
    ctx.fill();
    // Black shirt & tie
    ctx.fillStyle = "#111827";
    ctx.fillRect(-12, -10, 24, 55);
    // Arms swinging
    ctx.strokeStyle = "#d6c7b2";
    ctx.lineWidth = 13;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-32, 4);
    ctx.lineTo(-56, 25 + Math.sin(t * 7) * 18);
    ctx.moveTo(32, 4);
    ctx.lineTo(56, 25 - Math.sin(t * 7) * 18);
    ctx.stroke();

    // Head & Pompadour hair
    ctx.fillStyle = "#fed7aa";
    ctx.beginPath();
    ctx.arc(0, -32, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#b45309";
    ctx.beginPath();
    ctx.ellipse(2, -48, 24, 12, -0.15, 0, Math.PI * 2);
    ctx.fill();
    // Sunglasses
    ctx.fillStyle = "#090d16";
    ctx.fillRect(-16, -37, 14, 7);
    ctx.fillRect(2, -37, 14, 7);
    ctx.restore();

    // Floating music notes
    ctx.font = "22px sans-serif";
    ["🎵", "🎶", "🕺", "🎵"].forEach((n, i) => {
      const nx = 70 + i * 110 + Math.sin(t * 3 + i) * 14;
      const ny = 60 + Math.cos(t * 4 + i) * 16;
      ctx.fillText(n, nx, ny);
    });

    // Bottom lyric banner
    ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
    ctx.fillRect(0, H - 38, W, 38);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 15px sans-serif";
    ctx.textAlign = "center";
    const scrollX = W / 2 + Math.sin(t * 2) * 35;
    ctx.fillText("♪ NEVER GONNA GIVE YOU UP • NEVER GONNA LET YOU DOWN ♪", scrollX, H - 14);
  }

  // 2. COFFIN DANCE
  sceneCoffin(ctx, W, H, t) {
    ctx.fillStyle = "#090d16";
    ctx.fillRect(0, 0, W, H);

    // Neon club beams
    const colors = ["#38bdf8", "#ec4899", "#a855f7", "#22c55e"];
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = colors[i];
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.moveTo(W * (0.2 * (i + 1)), 0);
      ctx.lineTo(W * 0.5 + Math.sin(t * 4 + i) * 200, H);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const beat = Math.abs(Math.sin(t * 6.5)) * 18;
    const tilt = Math.sin(t * 3.25) * 0.08;

    // 4 Pallbearers
    [-115, -45, 45, 115].forEach((dx, idx) => {
      const py = H * 0.68 - (idx % 2 === 0 ? beat : 18 - beat);
      ctx.save();
      ctx.translate(W / 2 + dx, py);
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(-14, -22, 28, 42);
      ctx.fillStyle = "#3f2e21";
      ctx.beginPath();
      ctx.arc(0, -34, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#000";
      ctx.fillRect(-9, -37, 18, 5);
      ctx.restore();
    });

    // Bouncing Neon Coffin
    ctx.save();
    ctx.translate(W / 2, H * 0.42 - beat);
    ctx.rotate(tilt);
    ctx.fillStyle = "#451a03";
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-115, -18);
    ctx.lineTo(95, -24);
    ctx.lineTo(125, 0);
    ctx.lineTo(95, 24);
    ctx.lineTo(-115, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#fde047";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("⚰️ ASTRONOMIA ⚰️", 0, 5);
    ctx.restore();
  }

  // 3. GIGACHAD
  sceneGigachad(ctx, W, H, t) {
    this.drawSunburst(ctx, W / 2, H / 2, 16, t * 0.4, "#111827", "#1f2937");

    // Equalizer bars
    for (let i = 0; i < 24; i++) {
      const bh = 25 + Math.abs(Math.sin(t * 6 + i * 0.6)) * 65;
      ctx.fillStyle = "rgba(245, 158, 11, 0.35)";
      ctx.fillRect(i * (W / 24) + 2, H - bh, W / 24 - 4, bh);
    }

    const pulse = 1 + Math.sin(t * 5) * 0.04;
    ctx.save();
    ctx.translate(W / 2, H * 0.46);
    ctx.scale(pulse, pulse);

    // Chiseled Moai / Chad silhouette
    ctx.fillStyle = "#d1d5db";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-36, -65);
    ctx.lineTo(36, -65);
    ctx.lineTo(44, 15);
    ctx.lineTo(24, 62);
    ctx.lineTo(-24, 62);
    ctx.lineTo(-44, 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Brow & Jawline shadows
    ctx.fillStyle = "#374151";
    ctx.fillRect(-30, -34, 60, 10);
    ctx.beginPath();
    ctx.moveTo(-26, 22);
    ctx.lineTo(0, 32);
    ctx.lineTo(26, 22);
    ctx.lineTo(18, 52);
    ctx.lineTo(-18, 52);
    ctx.closePath();
    ctx.fill();

    // Glowing Sigma Eyes
    ctx.fillStyle = "#f59e0b";
    ctx.shadowColor = "#f59e0b";
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(-15, -20, 5, 0, Math.PI * 2);
    ctx.arc(15, -20, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 18px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("CAN YOU FEEL MY HEART 🗿", W / 2, H - 16);
  }

  // 4. EMOTIONAL DAMAGE
  sceneEmotional(ctx, W, H, t) {
    const cycle = t % 2.2;
    const impact = cycle > 0.35;
    const shakeX = impact && cycle < 0.7 ? (Math.random() - 0.5) * 16 : 0;
    const shakeY = impact && cycle < 0.7 ? (Math.random() - 0.5) * 16 : 0;

    ctx.save();
    ctx.translate(shakeX, shakeY);
    ctx.fillStyle = impact ? "#450a0a" : "#1e1b4b";
    ctx.fillRect(-20, -20, W + 40, H + 40);

    if (impact) {
      // Shockwave rings
      const r = (cycle - 0.35) * 260;
      ctx.strokeStyle = "rgba(251, 191, 36, 0.75)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, r, 0, Math.PI * 2);
      ctx.stroke();

      // Cracks
      ctx.strokeStyle = "rgba(255,255,255,0.5)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + 0.3;
        ctx.beginPath();
        ctx.moveTo(W / 2, H / 2);
        ctx.lineTo(W / 2 + Math.cos(a) * 110, H / 2 + Math.sin(a) * 90);
        ctx.stroke();
      }
    }

    // Flying Slipper
    const scale = impact ? 1.15 : 3.2 - cycle * 5.8;
    ctx.save();
    ctx.translate(W / 2, H * 0.42);
    ctx.scale(Math.max(1, scale), Math.max(1, scale));
    ctx.rotate(-0.35);
    ctx.font = "72px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🩴", 0, 24);
    ctx.restore();

    if (impact) {
      ctx.fillStyle = "#fef08a";
      ctx.font = "900 26px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("EMOTIONAL DAMAGE!", W / 2, H - 22);
    }
    ctx.restore();
  }

  // 5. TO BE CONTINUED
  sceneToBeContinued(ctx, W, H, t) {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#78350f");
    grad.addColorStop(1, "#451a03");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Speed lines
    ctx.strokeStyle = "rgba(254, 243, 199, 0.25)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 18; i++) {
      const y = ((i * 29 + t * 220) % H);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    ctx.font = "76px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("😱", W / 2, H * 0.45);

    const slide = Math.min(1, (t % 2.5) * 3);
    const arrowX = W - slide * (W - 24);
    ctx.save();
    ctx.translate(arrowX, H - 64);
    ctx.fillStyle = "#fef3c7";
    ctx.strokeStyle = "#1c1917";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.lineTo(42, 0);
    ctx.lineTo(42, 12);
    ctx.lineTo(390, 12);
    ctx.lineTo(390, 32);
    ctx.lineTo(42, 32);
    ctx.lineTo(42, 44);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#1c1917";
    ctx.font = "italic 900 18px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText("To Be Continued...", 64, 28);
    ctx.restore();
  }

  // 6. ROBERT B. WEIDE
  sceneWeide(ctx, W, H, t) {
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, W, H);

    const scrollY = H - ((t * 48) % (H + 160));
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "16px Georgia, serif";
    ctx.fillText("Directed by", W / 2, scrollY);
    ctx.font = "bold 26px Georgia, serif";
    ctx.fillText("ROBERT B. WEIDE", W / 2, scrollY + 34);
    ctx.font = "14px Georgia, serif";
    ctx.fillStyle = "#9ca3af";
    ctx.fillText("Executive Producer", W / 2, scrollY + 76);
    ctx.font = "bold 20px Georgia, serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText("LARRY DAVID", W / 2, scrollY + 104);
  }

  // 7. CÒN CÁI NỊT
  sceneConCaiNit(ctx, W, H, t) {
    ctx.fillStyle = "#111827";
    ctx.fillRect(0, 0, W, H);

    // Floating dust particles
    ctx.fillStyle = "rgba(255,255,255,0.25)";
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      ctx.arc((i * 73 + t * 20) % W, (i * 41 + Math.sin(t + i) * 20 + H) % H, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Wiggling rubber band (Cái nịt)
    ctx.save();
    ctx.translate(W / 2, H * 0.44 + Math.sin(t * 3) * 8);
    ctx.rotate(Math.sin(t * 2) * 0.25);
    const stretch = Math.sin(t * 8) * 14;
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(0, 0, 68 + stretch, 32 - stretch * 0.4, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "#fde047";
    ctx.font = "900 22px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("CÒN ĐÚNG CÁI NỊT! 🪢", W / 2, H - 22);
  }

  // 8. CÓ LÀM THÌ MỚI CÓ ĂN
  sceneCoLam(ctx, W, H, t) {
    this.drawSunburst(ctx, W / 2, H / 2, 14, t * 0.6, "#7c2d12", "#9a3412");
    const bob = Math.sin(t * 6) * 8;
    ctx.font = "74px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🍚", W / 2, H * 0.46 + bob);

    ctx.fillStyle = "#fef08a";
    ctx.font = "900 19px sans-serif";
    ctx.fillText("CÓ LÀM THÌ MỚI CÓ ĂN!", W / 2, H - 22);
  }

  // 9. MAXWELL CAT
  sceneMaxwell(ctx, W, H, t) {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    // Rainbow ring
    const ringColors = ["#ef4444", "#f59e0b", "#eab308", "#22c55e", "#3b82f6", "#a855f7"];
    ringColors.forEach((c, idx) => {
      ctx.strokeStyle = c;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(W / 2, H * 0.68, 120 - idx * 8, 34 - idx * 2, 0, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Spinning cat
    const spinScale = Math.cos(t * 5);
    const hop = Math.abs(Math.sin(t * 5)) * 18;
    ctx.save();
    ctx.translate(W / 2, H * 0.44 - hop);
    ctx.scale(spinScale || 0.05, 1);
    ctx.font = "84px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🐱", 0, 26);
    ctx.restore();

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "bold 15px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("MAXWELL SPINNING 360°", W / 2, 28);
  }

  // 10. NYAN CAT
  sceneNyan(ctx, W, H, t) {
    ctx.fillStyle = "#082f49";
    ctx.fillRect(0, 0, W, H);

    // Twinkling stars
    ctx.fillStyle = "#ffffff";
    for (let i = 0; i < 22; i++) {
      const sx = (W - ((t * 180 + i * 67) % W));
      const sy = (i * 37) % H;
      ctx.fillRect(sx, sy, 4, 4);
    }

    // Rainbow trail
    const cols = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#a855f7"];
    for (let seg = 0; seg < 14; seg++) {
      const x = W * 0.52 - seg * 18;
      const wave = Math.sin(t * 10 + seg * 0.7) * 8;
      cols.forEach((c, ci) => {
        ctx.fillStyle = c;
        ctx.fillRect(x, H * 0.34 + ci * 10 + wave, 19, 10);
      });
    }

    ctx.font = "68px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🐱", W * 0.62, H * 0.54 + Math.sin(t * 10) * 6);
  }

  // 11. CHEEMS BONK
  sceneBonk(ctx, W, H, t) {
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 0, W, H);

    const cycle = (t * 1.6) % 1;
    const hit = cycle > 0.55;
    const batAngle = hit ? 0.35 : -0.9 + cycle * 1.2;

    // Shiba
    ctx.save();
    ctx.translate(W * 0.58, H * 0.58);
    ctx.scale(hit ? 1.25 : 1, hit ? 0.72 : 1);
    ctx.font = "76px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🐕", 0, 20);
    ctx.restore();

    // Baseball bat
    ctx.save();
    ctx.translate(W * 0.36, H * 0.48);
    ctx.rotate(batAngle);
    ctx.fillStyle = "#d97706";
    ctx.beginPath();
    ctx.roundRect(0, -10, 95, 18, 8);
    ctx.fill();
    ctx.restore();

    if (hit) {
      ctx.fillStyle = "#fde047";
      ctx.font = "900 32px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("💥 BONK! 💥", W / 2, 48);
    }
  }

  // 12. WINDOWS XP ERROR
  sceneXpError(ctx, W, H, t) {
    ctx.fillStyle = "#0055ea";
    ctx.fillRect(0, 0, W, H);

    const count = 1 + (Math.floor(t * 5) % 8);
    for (let i = 0; i < count; i++) {
      const x = 44 + i * 24;
      const y = 26 + i * 16;
      ctx.fillStyle = "#ece9d8";
      ctx.strokeStyle = "#0054e3";
      ctx.lineWidth = 3;
      ctx.fillRect(x, y, 250, 105);
      ctx.strokeRect(x, y, 250, 105);

      ctx.fillStyle = "#0054e3";
      ctx.fillRect(x, y, 250, 22);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 11px Tahoma, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("NhanPham.exe - Critical Error", x + 8, y + 15);

      ctx.fillStyle = "#111827";
      ctx.font = "12px Tahoma, sans-serif";
      ctx.fillText("❌ Không tìm thấy phần thưởng!", x + 14, y + 54);
      ctx.fillStyle = "#d1d5db";
      ctx.fillRect(x + 92, y + 72, 66, 22);
      ctx.strokeStyle = "#374151";
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 92, y + 72, 66, 22);
      ctx.fillStyle = "#000";
      ctx.fillText("OK", x + 116, y + 87);
    }
  }

  // 13. STONKS
  sceneStonks(ctx, W, H, t) {
    ctx.fillStyle = "#052e16";
    ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = "rgba(34, 197, 94, 0.2)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }

    // Rising chart arrow
    const prog = Math.min(1, (t % 2) * 1.3);
    ctx.strokeStyle = "#22c55e";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(30, H - 35);
    ctx.lineTo(140, H - 85);
    ctx.lineTo(220, H - 65);
    ctx.lineTo(30 + 390 * prog, H - 35 - 195 * prog);
    ctx.stroke();

    ctx.fillStyle = "#4ade80";
    ctx.font = "900 32px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("STONKS 📈 +999%", 28, 52);
  }

  // 14. TỘC TRƯỞNG
  sceneTocTruong(ctx, W, H, t) {
    ctx.fillStyle = "#090d16";
    ctx.fillRect(0, 0, W, H);

    // RGB Ring light
    const hue = (t * 120) % 360;
    ctx.strokeStyle = `hsl(${hue}, 90%, 60%)`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(W / 2, H * 0.45, 62, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = "68px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🐍", W / 2, H * 0.53 + Math.sin(t * 5) * 5);

    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 15px sans-serif";
    ctx.fillText("LIVE • LƯƠN CHÚA ĐÃ XÁC NHẬN", W / 2, H - 18);
  }

  // 15. PIKACHU
  scenePikachu(ctx, W, H, t) {
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(0, 0, W, H);

    const zoom = 1 + Math.abs(Math.sin(t * 4)) * 0.16;
    ctx.save();
    ctx.translate(W / 2, H * 0.52);
    ctx.scale(zoom, zoom);
    ctx.font = "86px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("😲", 0, 26);
    ctx.restore();

    ctx.font = "28px sans-serif";
    ctx.fillText("⚡", 90 + Math.sin(t * 15) * 6, 70);
    ctx.fillText("⚡", W - 90 - Math.sin(t * 15) * 6, 70);
  }

  // 16. GALAXY BRAIN
  sceneGalaxyBrain(ctx, W, H, t) {
    ctx.fillStyle = "#090d16";
    ctx.fillRect(0, 0, W, H);
    this.drawSunburst(ctx, W / 2, H / 2, 20, t * 1.2, "rgba(56,189,248,0.25)", "rgba(168,85,247,0.25)");

    const pulse = 1 + Math.sin(t * 7) * 0.1;
    ctx.save();
    ctx.translate(W / 2, H * 0.5);
    ctx.scale(pulse, pulse);
    ctx.font = "86px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🧠", 0, 28);
    ctx.restore();

    ctx.fillStyle = "#7dd3fc";
    ctx.font = "900 17px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("200 IQ GALAXY BRAIN ACTIVATED", W / 2, H - 16);
  }

  // 17. WOMAN YELLING AT CAT
  sceneWomanCat(ctx, W, H, t) {
    ctx.fillStyle = "#991b1b";
    ctx.fillRect(0, 0, W / 2, H);
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(W / 2, 0, W / 2, H);

    const yell = Math.sin(t * 14) * 5;
    ctx.font = "64px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🤬", W * 0.25 + yell, H * 0.52);
    ctx.fillText("😾", W * 0.75, H * 0.52);
    ctx.font = "34px sans-serif";
    ctx.fillText("🥗", W * 0.75, H * 0.78);
  }

  // 18. DRAKE
  sceneDrake(ctx, W, H, t) {
    const pickYes = Math.floor(t * 1.2) % 2 === 1;
    ctx.fillStyle = pickYes ? "#065f46" : "#7f1d1d";
    ctx.fillRect(0, 0, W, H);

    ctx.font = "68px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(pickYes ? "👉😎" : "🙅‍♂️", W * 0.28, H * 0.56);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 18px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(pickYes ? "✅ Mở rương troll bạn" : "❌ Làm việc nghiêm túc", W * 0.48, H * 0.54);
  }

  // 19. KERMIT TEA
  sceneKermit(ctx, W, H, t) {
    ctx.fillStyle = "#14532d";
    ctx.fillRect(0, 0, W, H);

    ctx.font = "74px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🐸☕", W / 2, H * 0.58);

    // Rising steam
    ctx.strokeStyle = "rgba(255,255,255,0.6)";
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      const sy = H * 0.34 - ((t * 35 + i * 16) % 45);
      ctx.beginPath();
      ctx.arc(W * 0.56 + i * 10, sy, 6, 0, Math.PI);
      ctx.stroke();
    }
  }

  // 20. THIS IS FINE
  sceneThisIsFine(ctx, W, H, t) {
    ctx.fillStyle = "#451a03";
    ctx.fillRect(0, 0, W, H);

    // Animated flames
    for (let i = 0; i < 12; i++) {
      const fx = i * 44 + 10;
      const fh = 55 + Math.sin(t * 9 + i) * 22;
      ctx.fillStyle = i % 2 === 0 ? "#f97316" : "#ef4444";
      ctx.beginPath();
      ctx.moveTo(fx - 24, H);
      ctx.quadraticCurveTo(fx, H - fh - 30, fx + 24, H);
      ctx.fill();
    }

    ctx.font = "68px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🐶☕", W / 2, H * 0.55);

    ctx.fillStyle = "#fef08a";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("THIS IS FINE.", W / 2, 34);
  }

  // 21. SAD CAT THUMBS UP
  sceneSadCat(ctx, W, H, t) {
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 0, W, H);

    ctx.font = "76px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("😿👍", W / 2, H * 0.55);

    // Animated tear drops
    ctx.fillStyle = "#38bdf8";
    const drop = (t * 90) % 60;
    ctx.beginPath();
    ctx.arc(W * 0.41, H * 0.48 + drop, 4, 0, Math.PI * 2);
    ctx.arc(W * 0.47, H * 0.48 + ((drop + 25) % 60), 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // 22. DOGE
  sceneDoge(ctx, W, H, t) {
    ctx.fillStyle = "#fef3c7";
    ctx.fillRect(0, 0, W, H);

    ctx.font = "76px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🐕", W / 2, H * 0.56);

    const words = [
      { txt: "much luck", x: 95, y: 52, c: "#dc2626" },
      { txt: "very gacha", x: 375, y: 65, c: "#2563eb" },
      { txt: "such troll", x: 105, y: 215, c: "#16a34a" },
      { txt: "wow!", x: 380, y: 210, c: "#9333ea" }
    ];
    words.forEach((w, i) => {
      const s = 1 + Math.sin(t * 5 + i) * 0.14;
      ctx.save();
      ctx.translate(w.x, w.y);
      ctx.scale(s, s);
      ctx.fillStyle = w.c;
      ctx.font = "bold 18px Comic Sans MS, cursive, sans-serif";
      ctx.fillText(w.txt, 0, 0);
      ctx.restore();
    });
  }

  // 23. PABLO ESCOBAR
  scenePablo(ctx, W, H, t) {
    ctx.fillStyle = "#334155";
    ctx.fillRect(0, 0, W, H);

    // Rain
    ctx.strokeStyle = "rgba(148, 163, 184, 0.5)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 30; i++) {
      const rx = (i * 31) % W;
      const ry = (t * 260 + i * 47) % H;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 4, ry + 14);
      ctx.stroke();
    }

    ctx.font = "74px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🧍‍♂️", W / 2, H * 0.58);
  }

  // 24. LOADING 99%
  sceneLoading99(ctx, W, H, t) {
    ctx.fillStyle = "#090d16";
    ctx.fillRect(0, 0, W, H);

    const jitter = Math.sin(t * 14) > 0 ? 99.9 : 99.8;
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.roundRect(50, H * 0.45, W - 100, 26, 13);
    ctx.fill();

    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.roundRect(50, H * 0.45, (W - 100) * 0.99, 26, 13);
    ctx.fill();

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 17px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`Đang tải 100.000.000đ... ${jitter}%`, W / 2, H * 0.34);
  }

  sceneDefault(ctx, W, H, t, meme) {
    const hue = (meme.num * 47) % 360;
    const gradient = ctx.createLinearGradient(0, 0, W, H);
    gradient.addColorStop(0, `hsl(${hue}, 55%, 19%)`);
    gradient.addColorStop(1, `hsl(${(hue + 70) % 360}, 65%, 8%)`);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = `hsla(${hue}, 90%, 75%, .15)`;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 35 + i * 29 + Math.sin(t + i) * 6, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = "#e8e0ff";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`MEME ARCHIVE / ${String(meme.num).padStart(3, '0')}`, 20, 28);
    ctx.textAlign = "center";
    ctx.font = "bold 21px sans-serif";
    ctx.fillText(meme.title, W / 2, H - 24, W - 40);
    ctx.font = "80px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(meme.emoji, W / 2, H * 0.55 + Math.sin(t * 4) * 8);
  }
}
