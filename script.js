// yr — портфоліо і лабораторія.
// Одна WebGL-сцена: смуга з 10 карток, вигнута «усмішкою», + скляний край екрана з RGB-світлом.
// Рух лише від колеса / свайпу / стрілок, з інерцією. Без збірки, three.js r128 з cdnjs.
"use strict";
(() => {
  const $ = (id) => document.getElementById(id);
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ===================================================================
  // Зміст: 4 мої проєкти + 6 концептів з лабораторії
  // ===================================================================
  const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/";
  const proxy = (url, w) => `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(url)}&w=${w}&q=85`;
  const lab = (id) => CDN + "hf_20261119_" + id + ".png";
  const LAB_NOTE = "<p>Візуальний концепт з лабораторії: так виглядатиме майбутній інтерактивний експеримент на WebGL.</p>";

  const ITEMS = [
    {
      code: "MNU QR", name: "MenuQR", kind: "PROJECT 01 · SAAS", poster: "menu",
      desc: "<p>SaaS-сервіс цифрових меню для ресторанів і кав'ярень. Заклад створює мобільне меню за 5 хвилин і миттєво змінює ціни, фото й наявність страв, а QR-код лишається той самий.</p><p>Меню українською та англійською, з пошуком страв, 7 днів безкоштовно. У кабінеті власника — статистика: скільки гостей відкривають меню, пікові години, топ страв і експорт у CSV.</p><p>У меню є офіціант: гість пише «щось без м'яса до 200 грн», і він підбирає страви з цього меню.</p>",
      tags: ["SaaS", "Next.js", "Supabase", "Офіціант"],
      go: ["https://menuqr-yura.netlify.app/", "Відкрити MenuQR ↗"],
    },
    {
      code: "DSTR 3D", name: "3D-гра", kind: "PROJECT 02 · GAME", poster: "game",
      desc: "<p>3D-гра для ПК, де світ можна руйнувати: самому або з друзями в онлайн-режимі.</p><p>Встановлюється через власний лаунчер (.exe для Windows).</p>",
      tags: ["3D", "Руйнування", "Онлайн", "ПК"],
      go: ["https://drive.usercontent.google.com/download?id=1ONsUGrltsXU0aC3WuIjoA4C_Q8Kjh7rb&export=download&confirm=t", "Завантажити лаунчер ↓"],
    },
    {
      code: "OAT EMBR", name: "Oat & Ember", kind: "PROJECT 03 · LANDING",
      img: CDN + "hf_20261218_120031_f4dd9b2e-b4fd-4cba-a27c-e4a0f8d06a8d.png",
      desc: "<p>Лендинг обсмажувальні кави. Прокрутка веде по главах: фільм, де кава закручується у вир, потім 3D-карусель шести сортів зі світною орбітою.</p><p>Картка кави з вибором розміру й помелу, кошик, пошук — і все плавно працює навіть на телефоні.</p>",
      tags: ["Лендинг", "Three.js", "WebGL", "Анімації"],
      go: ["https://qevronyx.github.io/oat-ember/", "Відкрити лендинг ↗"],
    },
    {
      code: "ORBT HBT", name: "Orbit", kind: "PROJECT 04 · APP", poster: "orbit",
      desc: "<p>Особистий трекер звичок у стилі космосу: над горизонтом світиться червона планета, а звички живуть у скляних картках.</p><p>Відмітка за день одним натиском, серії днів поспіль, графік тижня й календар місяця. Без реєстрації: усе зберігається в браузері.</p>",
      tags: ["React", "Vite", "WebGL", "Трекер"],
      go: ["https://qevronyx.github.io/orbit/", "Відкрити трекер ↗"],
    },
    {
      code: "VRHL SHOP", name: "Verhola", kind: "PROJECT 05 · SHOP", poster: "shop",
      desc: "<p>Демо-магазин одягу власного бренду: шість образів стоять по колу в 3D і самі змінюються, а натиск на модель відкриває її ближче з крапками на кожній речі.</p><p>Розмір обирається біля речі, весь образ — зі знижкою 10%, кошик зберігається в браузері. На телефоні образи стають у лінію, а розмір виїжджає шторкою знизу.</p>",
      tags: ["JavaScript", "3D-карусель", "Магазин", "Кошик"],
      go: ["https://qevronyx.github.io/verhola/", "Відкрити магазин ↗"],
    },
    { code: "GLT PRFL", kind: "EXPERIMENT 06 · КОНЦЕПТ", img: lab("115951_dfbb63e2-69b4-466d-9ad7-f4f7de9cd24c"), desc: "<p>Портрет, розірваний власними артефактами стиснення.</p>" + LAB_NOTE, tags: ["Glitch", "Shader"] },
    { code: "NBL BLB", kind: "EXPERIMENT 07 · КОНЦЕПТ", img: lab("115952_fa09b8fe-2f53-4d81-9284-5d78071532bd"), desc: "<p>Рідка метакуля, що перебудовується навколо крихітної туманності.</p>" + LAB_NOTE, tags: ["Metaball", "Raymarch"] },
    { code: "DTH FRM", kind: "EXPERIMENT 08 · КОНЦЕПТ", img: lab("115951_23ecfa34-c7f3-4075-8dcb-d8e0e502fcba"), desc: "<p>Портрети, зібрані заново з блоків упорядкованого дизерингу.</p>" + LAB_NOTE, tags: ["Dither", "1-bit"] },
    { code: "PXL GLPH", kind: "EXPERIMENT 09 · КОНЦЕПТ", img: lab("115844_f4f7427a-8b16-4e63-aa5c-b27873498709"), desc: "<p>8-бітний рушій гліфів, що перетворює звук на піксельний знак.</p>" + LAB_NOTE, tags: ["Pixel", "Audio"] },
    { code: "CHR KNOT", kind: "EXPERIMENT 10 · КОНЦЕПТ", img: lab("115845_9e7421de-5902-47f8-81a3-d02392c56fb0"), desc: "<p>Нескінченний хромований вузол, що зав'язується наново в реальному часі.</p>" + LAB_NOTE, tags: ["Chrome", "Real-time"] },
  ];
  ITEMS.forEach((it) => { it.name ??= it.code; });
  const N = ITEMS.length, COPIES = 3;

  const ABOUT = {
    code: "ABOUT", name: "yr", kind: "ABOUT · ВЕБРОЗРОБНИК", solo: true,
    desc: "<p>Привіт, я yr. Роблю сайти, SaaS-сервіси та онлайн-ігри. Код пишу разом з Claude — швидко, але з розумінням кожного рядка.</p>" +
      "<p><b>Сайти</b> — HTML, CSS, JavaScript, адаптив під телефон.<br><b>Вебзастосунки</b> — SaaS з адмінкою, акаунтами і базою даних.<br><b>Ігри</b> — 3D для ПК з руйнуванням, лаунчером і онлайном.<br><b>WebGL</b> — Three.js, шейдери, анімації від скролу.<br><b>AI</b> — Claude Pro і Claude Code: план, код, рев'ю, деплой.</p>" +
      "<p>Є ідея для сайту? Пиши в Telegram: <a href=\"https://t.me/avryndex\" target=\"_blank\" rel=\"noopener\">@avryndex</a></p>",
    tags: ["HTML/CSS/JS", "React", "Three.js", "Claude Code"],
    go: ["https://t.me/avryndex", "Написати в Telegram ↗"],
  };

  // ===================================================================
  // Постери для MenuQR, гри й Orbit (малюються на canvas, скриншотів поки немає)
  // ===================================================================
  const PW = 800, PH = 1176;
  function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  function canvas() { const c = document.createElement("canvas"); c.width = PW; c.height = PH; return c; }

  function posterMenu() {
    const c = canvas(), x = c.getContext("2d"), r = rng(7);
    const g = x.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, "#2b46ff"); g.addColorStop(1, "#0c1678");
    x.fillStyle = g; x.fillRect(0, 0, PW, PH);
    // QR-код 25×25
    const M = 25, S = 20, ox = (PW - M * S) / 2, oy = 232;
    x.fillStyle = "#f4f2ff"; x.fillRect(ox - 24, oy - 24, M * S + 48, M * S + 48);
    x.fillStyle = "#0c1678";
    const finder = (fx, fy) => {
      x.fillRect(ox + fx * S, oy + fy * S, 7 * S, 7 * S);
      x.fillStyle = "#f4f2ff"; x.fillRect(ox + (fx + 1) * S, oy + (fy + 1) * S, 5 * S, 5 * S);
      x.fillStyle = "#0c1678"; x.fillRect(ox + (fx + 2) * S, oy + (fy + 2) * S, 3 * S, 3 * S);
    };
    for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) {
      const inF = (i < 8 && j < 8) || (i > M - 9 && j < 8) || (i < 8 && j > M - 9);
      const mid = Math.abs(i - 12) < 3 && Math.abs(j - 12) < 3;
      if (!inF && !mid && r() > .52) x.fillRect(ox + i * S, oy + j * S, S, S);
    }
    finder(0, 0); finder(M - 7, 0); finder(0, M - 7);
    x.fillStyle = "#ff5a8a"; x.fillRect(ox + 10 * S, oy + 10 * S, 5 * S, 5 * S);
    x.fillStyle = "#f4f2ff"; x.font = '500 44px "JetBrains Mono"'; x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText("M", ox + 12.5 * S, oy + 12.6 * S);
    // Рядки меню
    const rows = [["#ffd8e4", "#ff8a3d", "КАВА"], ["#e2e7ff", "#3dbb6b", "ДЕСЕРТИ"], ["#fff3c4", "#c9792f", "СНІДАНКИ"]];
    x.textAlign = "left"; x.font = '500 26px "JetBrains Mono"';
    rows.forEach(([bg, dot, t], k) => {
      const y = 790 + k * 80;
      x.fillStyle = bg; x.beginPath(); x.roundRect(110, y, 580, 64, 32); x.fill();
      x.fillStyle = dot; x.beginPath(); x.arc(146, y + 32, 16, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#0c1678"; x.fillText(t, 180, y + 33);
    });
    x.fillStyle = "rgba(244,242,255,.78)"; x.font = '400 22px "JetBrains Mono"';
    x.fillText("MENU/QR", 56, 150); x.textAlign = "right"; x.fillText("UA · EN", PW - 56, 150);
    x.textAlign = "left"; x.fillText("SCAN → MENU", 56, PH - 120); x.textAlign = "right"; x.fillText("7 ДНІВ FREE", PW - 56, PH - 120);
    return c;
  }

  function posterOrbit() {
    const c = canvas(), x = c.getContext("2d"), r = rng(11);
    x.fillStyle = "#060203"; x.fillRect(0, 0, PW, PH);
    for (let i = 0; i < 110; i++) { x.fillStyle = `rgba(255,220,226,${.2 + r() * .6})`; x.fillRect(r() * PW, r() * PH, 2.5, 2.5); }
    // Велика планета зверху і світло під нею
    const R = 760, cx = PW / 2, cy = 640 - R;
    const atm = x.createRadialGradient(cx, cy, R * .92, cx, cy, R * 1.12);
    atm.addColorStop(0, "rgba(255,60,80,.9)"); atm.addColorStop(.45, "rgba(255,40,70,.35)"); atm.addColorStop(1, "rgba(255,40,70,0)");
    x.fillStyle = atm; x.fillRect(0, 0, PW, 900);
    const body = x.createRadialGradient(cx, cy + R * .2, R * .4, cx, cy, R);
    body.addColorStop(0, "#050102"); body.addColorStop(.72, "#1d0307"); body.addColorStop(.93, "#a3122a"); body.addColorStop(1, "#ff6a7c");
    x.fillStyle = body; x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.fill();
    const band = x.createLinearGradient(0, 900, 0, 1100);
    band.addColorStop(0, "rgba(255,40,70,0)"); band.addColorStop(.6, "rgba(255,50,80,.75)"); band.addColorStop(1, "rgba(255,40,70,.15)");
    x.fillStyle = band; x.fillRect(0, 900, PW, 276);
    // Скляна картка «Сьогодні»
    const gx = 140, gy = 520, gw = 520, gh = 440;
    x.fillStyle = "rgba(255,110,124,.2)"; x.strokeStyle = "rgba(255,180,188,.45)"; x.lineWidth = 2;
    x.beginPath(); x.roundRect(gx, gy, gw, gh, 34); x.fill(); x.stroke();
    x.fillStyle = "rgba(255,236,239,.8)"; x.font = '400 24px "JetBrains Mono"'; x.textBaseline = "middle"; x.textAlign = "left";
    x.fillText("СЬОГОДНІ", gx + 36, gy + 52);
    x.fillStyle = "#fff"; x.font = '300 92px "JetBrains Mono"'; x.fillText("4", gx + 34, gy + 130);
    x.fillStyle = "rgba(255,228,232,.6)"; x.font = '300 40px "JetBrains Mono"'; x.fillText("/ 6", gx + 100, gy + 142);
    const rx = gx + gw - 100, ry = gy + 112;
    x.lineWidth = 14; x.lineCap = "round";
    x.strokeStyle = "rgba(255,150,162,.2)"; x.beginPath(); x.arc(rx, ry, 56, 0, Math.PI * 2); x.stroke();
    x.strokeStyle = "#ff5b6c"; x.beginPath(); x.arc(rx, ry, 56, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 4 / 6); x.stroke();
    [["#ff4d5e", 1], ["#ff8fa3", 1], ["#ffb36b", 0]].forEach(([col, on], k) => {
      const y = gy + 220 + k * 70;
      x.fillStyle = "rgba(10,3,5,.45)"; x.beginPath(); x.roundRect(gx + 30, y, gw - 60, 56, 16); x.fill();
      x.fillStyle = col; x.globalAlpha = .35; x.beginPath(); x.roundRect(gx + 44, y + 10, 36, 36, 10); x.fill(); x.globalAlpha = 1;
      x.fillStyle = "rgba(255,236,239,.75)"; x.fillRect(gx + 100, y + 22, 170 - k * 30, 12);
      const kx = gx + gw - 70, ky = y + 28;
      x.lineWidth = 3; x.strokeStyle = col; x.beginPath(); x.arc(kx, ky, 17, 0, Math.PI * 2);
      if (on) { x.fillStyle = col; x.fill(); x.strokeStyle = "#fff"; x.beginPath(); x.moveTo(kx - 8, ky); x.lineTo(kx - 2, ky + 6); x.lineTo(kx + 9, ky - 6); }
      x.stroke();
    });
    x.fillStyle = "rgba(255,236,239,.82)"; x.font = '400 22px "JetBrains Mono"';
    x.textAlign = "left"; x.fillText("ORBIT/HABITS", 56, 150); x.textAlign = "right"; x.fillText("🔥 12 ДНІВ", PW - 56, 150);
    x.textAlign = "left"; x.fillText("ТРИМАЙ КУРС", 56, PH - 120); x.textAlign = "right"; x.fillText("БЕЗ РЕЄСТРАЦІЇ", PW - 56, PH - 120);
    return c;
  }

  function posterShop() {
    const c = canvas(), x = c.getContext("2d");
    const bg = x.createLinearGradient(0, 0, 0, PH);
    bg.addColorStop(0, "#f6f4f0"); bg.addColorStop(1, "#e7e3dc");
    x.fillStyle = bg; x.fillRect(0, 0, PW, PH);
    // Тіні на підлозі й фігури по колу: центральна чітка, бічні бліді
    const figs = [[.16, .62, .35], [.84, .62, .35], [.32, .78, .6], [.68, .78, .6], [.5, 1, 1]];
    const floor = PH * .66;
    for (const [fx, s, a] of figs) {
      const cx = fx * PW, h = 560 * s, w = h * .34, top = floor - h;
      x.globalAlpha = a * .5; x.fillStyle = "#000";
      x.beginPath(); x.ellipse(cx, floor + 6, w * .7, 14 * s, 0, 0, Math.PI * 2); x.fill();
      x.globalAlpha = a;
      x.fillStyle = s === 1 ? "#2b2b2b" : "#8d8a85";
      x.beginPath(); x.arc(cx, top + w * .32, w * .26, 0, Math.PI * 2); x.fill();
      x.fillStyle = s === 1 ? "#5a6b45" : "#b4b0a8";
      x.beginPath(); x.roundRect(cx - w / 2, top + w * .66, w, h * .38, 22 * s); x.fill();
      x.fillStyle = s === 1 ? "#8a6a4a" : "#c9c4bb";
      x.fillRect(cx - w * .42, top + w * .66 + h * .37, w * .38, h * .42);
      x.fillRect(cx + w * .04, top + w * .66 + h * .37, w * .38, h * .42);
      x.fillStyle = s === 1 ? "#f2efe9" : "#d9d5ce";
      x.beginPath(); x.roundRect(cx - w * .5, floor - 22 * s, w * .48, 22 * s, 8); x.fill();
      x.beginPath(); x.roundRect(cx + w * .02, floor - 22 * s, w * .48, 22 * s, 8); x.fill();
    }
    x.globalAlpha = 1;
    // Крапки на центральній фігурі
    [[.5, .36], [.53, .5], [.47, .655]].forEach(([px, py], k) => {
      x.fillStyle = "#fff"; x.beginPath(); x.arc(px * PW, py * PH, 20, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#111"; x.font = '500 20px "JetBrains Mono"'; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(k + 1), px * PW, py * PH + 1);
    });
    // Кнопка «весь образ»
    x.fillStyle = "#111"; x.beginPath(); x.roundRect(56, PH - 250, PW - 112, 84, 4); x.fill();
    x.fillStyle = "#fff"; x.font = '400 26px "JetBrains Mono"'; x.textAlign = "center"; x.fillText("ВЕСЬ ОБРАЗ — 6 993 ₴", PW / 2, PH - 207);
    x.fillStyle = "#111"; x.font = '400 22px "JetBrains Mono"'; x.textBaseline = "middle";
    x.textAlign = "left"; x.fillText("VERHOLA", 56, 150); x.textAlign = "right"; x.fillText("01 / 06", PW - 56, 150);
    x.textAlign = "left"; x.fillText("ПРИМІРЯЙ ОБРАЗ", 56, PH - 110); x.textAlign = "right"; x.fillText("−10%", PW - 56, PH - 110);
    return c;
  }

  function posterGame() {
    const c = canvas(), x = c.getContext("2d"), r = rng(3);
    const g = x.createLinearGradient(0, 0, 0, PH);
    g.addColorStop(0, "#0d0a2a"); g.addColorStop(.45, "#3b2382"); g.addColorStop(.78, "#ff7a8e"); g.addColorStop(1, "#ffb36b");
    x.fillStyle = g; x.fillRect(0, 0, PW, PH);
    for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(255,255,255,${.25 + r() * .6})`; x.fillRect(r() * PW, r() * 520, 3, 3); }
    // Спалах вибуху
    const glow = x.createRadialGradient(400, 860, 10, 400, 860, 360);
    glow.addColorStop(0, "rgba(255,230,140,.95)"); glow.addColorStop(.35, "rgba(255,140,60,.55)"); glow.addColorStop(1, "rgba(255,90,90,0)");
    x.fillStyle = glow; x.fillRect(0, 400, PW, 800);
    // Земля з блоків з кратером посередині
    const B = 50;
    for (let col = 0; col < PW / B; col++) {
      const cx = col * B + B / 2, dist = Math.abs(cx - 400);
      const depth = dist < 190 ? Math.round((1 - dist / 190) ** .7 * 4) : 0;
      for (let row = 0; row < 7; row++) {
        if (row < depth) continue;
        const y = 860 + row * B;
        x.fillStyle = row === depth ? "#3dbb6b" : row < depth + 3 ? "#7a4a2e" : "#4e2e1d";
        x.fillRect(col * B, y, B, B);
        x.strokeStyle = "rgba(0,0,0,.35)"; x.lineWidth = 2; x.strokeRect(col * B + 1, y + 1, B - 2, B - 2);
      }
    }
    // Уламки летять угору
    for (let i = 0; i < 46; i++) {
      const a = -Math.PI / 2 + (r() - .5) * 1.7, d = 60 + r() * 520, s = 10 + r() * 38;
      x.save(); x.translate(400 + Math.cos(a) * d, 880 + Math.sin(a) * d); x.rotate(r() * 6);
      x.fillStyle = ["#3dbb6b", "#7a4a2e", "#9aa0b8", "#ffd36b"][Math.floor(r() * 4)];
      x.globalAlpha = .55 + r() * .45; x.fillRect(-s / 2, -s / 2, s, s); x.restore();
    }
    // Гравець
    x.fillStyle = "#ffe14d"; x.fillRect(96, 800, 26, 44); x.fillStyle = "#0d0a2a"; x.fillRect(104, 810, 6, 6);
    x.fillStyle = "rgba(255,255,255,.82)"; x.font = '400 22px "JetBrains Mono"'; x.textBaseline = "middle";
    x.textAlign = "left"; x.fillText("DESTRUCT/3D", 56, 150); x.textAlign = "right"; x.fillText("ONLINE · PC", PW - 56, 150);
    x.textAlign = "left"; x.fillText("HP ██████▒▒", 56, 190);
    x.fillStyle = "rgba(255,240,220,.9)"; x.textAlign = "left"; x.fillText("LAUNCHER.EXE", 56, PH - 120);
    x.textAlign = "right"; x.fillText("▶ PLAY", PW - 56, PH - 120);
    return c;
  }

  // ===================================================================
  // WebGL
  // ===================================================================
  if (!window.THREE) { document.body.classList.add("nogl"); return; }
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: $("gl"), antialias: false, alpha: false, powerPreference: "high-performance" });
  } catch (e) { document.body.classList.add("nogl"); return; }
  renderer.autoClear = false;

  const S = {
    W: innerWidth, H: innerHeight, mob: false, CW: .174, PITCH: .1786, M: 1,
    pos: 0, target: 0, prevPos: 0, grid: 0, gridOn: false,
    centre: -1, frame: 0, t0: performance.now(), detail: false,
  };
  let quality = 1;
  const dpr = () => Math.min(window.devicePixelRatio || 1, 1.75) * quality;

  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const scene = new THREE.Scene();
  const glassScene = new THREE.Scene();
  const rt = new THREE.WebGLRenderTarget(4, 4, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });

  const FS_VERT = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";
  const HASH = "float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }";

  // --- Фон: рівний колір + легке світло в центрі + зерно
  const bgU = { uBase: { value: new THREE.Vector3(.059, .055, .078) }, uRes: { value: new THREE.Vector2(1, 1) }, uT: { value: 0 } };
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: bgU, depthTest: false, depthWrite: false, vertexShader: FS_VERT,
    fragmentShader: `precision highp float; uniform vec3 uBase; uniform vec2 uRes; uniform float uT; varying vec2 vUv; ${HASH}
      void main(){
        vec2 c = (vUv - .5) * vec2(uRes.x / uRes.y, 1.);
        float rd = clamp(length(c) * 1.25, 0., 1.);
        vec3 col = uBase * (1. + .25 * (1. - rd));
        col += (hash(gl_FragCoord.xy + fract(uT) * 91.7) - .5) * .012;
        gl_FragColor = vec4(col, 1.);
      }`,
  }));
  bg.frustumCulled = false; bg.renderOrder = 0; scene.add(bg);

  // --- Картка: вершини ставляться прямо в шейдері (у CSS-пікселях)
  const CARD_VERT = `
    uniform float uX, uS, uGrid, uMob, uCW, uM; uniform vec2 uRes; uniform vec4 uGR;
    varying vec2 vUv;
    void main(){
      vUv = uv;
      float W = uRes.x, H = uRes.y;
      float cw = uCW * W, cx = W * .5 + uX * W, vx = cx + position.x * cw;
      float dxn = (vx - W * .5) / W;
      float tb = mix(.217, .26, uMob), bb = mix(.659, .60, uMob);
      float topY = H * (tb - .03 * smoothstep(.30, .45, abs(dxn) * uM));
      float botY = H * (bb - .135 * smoothstep(.12, .39, abs(uX) * uM));
      float y = mix(botY, topY, position.y + .5), cy = (topY + botY) * .5;
      vec2 p = vec2(cx + (vx - cx) * uS, cy + (y - cy) * uS);
      vec2 g = vec2(uGR.x + position.x * uGR.z, uGR.y - position.y * uGR.w);
      p = mix(p, g, uGrid);
      gl_Position = vec4(p.x / W * 2. - 1., 1. - p.y / H * 2., 0., 1.);
    }`;
  const CARD_FRAG = `precision highp float;
    uniform sampler2D uTex; uniform float uTexOK, uImgA, uRev, uSeed, uHover, uFade; uniform vec2 uSize;
    varying vec2 vUv; ${HASH}
    vec2 cover(vec2 uv){
      float ca = uSize.x / uSize.y; vec2 s = vec2(1.);
      if (uImgA > ca) s.x = ca / uImgA; else s.y = uImgA / ca;
      return (uv - .5) * s + .5;
    }
    void main(){
      vec2 p = (vUv - .5) * uSize, hf = uSize * .5; float r = .048 * uSize.x;
      vec2 q = abs(p) - hf + r;
      float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
      float a = 1. - smoothstep(-.8, .8, d);
      vec3 col = vec3(.05);
      if (uTexOK > .5) {
        col = texture2D(uTex, cover(vUv)).rgb;
        vec2 cell = floor(vUv * vec2(5., 7.));
        float rr = hash(cell + uSeed) * .92 + .04;
        float rv = uRev * 1.13; // при uRev = 1 відкриті всі клітинки, без «залишків»
        if (rr > rv) col = vec3(.043, .043, .058);
        else if (rr > rv - .12) {
          vec3 px = texture2D(uTex, cover((cell + .5) / vec2(5., 7.))).rgb * .8;
          col = mix(col, px, .85);
        }
      }
      col *= 1. + .08 * uHover;
      gl_FragColor = vec4(col, a * uFade);
    }`;

  const cardGeo = new THREE.PlaneGeometry(1, 1, 48, 1);
  const tex = ITEMS.map(() => ({ t: null, ok: 0, a: PW / PH }));
  const meshes = [];
  for (let j = 0; j < N * COPIES; j++) {
    const u = {
      uX: { value: 0 }, uS: { value: 1 }, uGrid: { value: 0 }, uMob: { value: 0 }, uCW: { value: .174 }, uM: { value: 1 },
      uRes: { value: new THREE.Vector2(1, 1) }, uGR: { value: new THREE.Vector4(0, 0, 1, 1) },
      uTex: { value: null }, uTexOK: { value: 0 }, uImgA: { value: PW / PH }, uRev: { value: 0 },
      uSeed: { value: Math.random() * 97 }, uHover: { value: 0 }, uFade: { value: 1 }, uSize: { value: new THREE.Vector2(1, 1) },
    };
    const m = new THREE.Mesh(cardGeo, new THREE.ShaderMaterial({
      uniforms: u, vertexShader: CARD_VERT, fragmentShader: CARD_FRAG,
      transparent: true, depthTest: false, depthWrite: false,
    }));
    m.frustumCulled = false; m.renderOrder = 1; scene.add(m);
    meshes.push({ mesh: m, u, i: j % N, x: 0, s: 1, h: 0, hT: 0, fade: 1, sel: true, vis: false, rs: Infinity, rd: 750, rev: 0, gr: { x: 0, y: 0, w: 1, h: 1 }, lab: null });
  }

  // Текстури
  const loader = new THREE.TextureLoader(); loader.setCrossOrigin("anonymous");
  function setTex(i, t, aspect) {
    t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
    tex[i] = { t, ok: 1, a: aspect };
    const now = performance.now();
    for (const m of meshes) if (m.i === i) {
      m.u.uTex.value = t; m.u.uTexOK.value = 1; m.u.uImgA.value = aspect;
      // Картинка прийшла, коли картка вже відкрилась порожньою, — відкриваємо її ще раз блоками
      if (m.vis && S.intro && m.rev > .5) reveal(m, now + Math.random() * 120);
    }
  }
  const posterURL = {};
  function loadTextures() {
    ITEMS.forEach((it, i) => {
      if (it.poster) {
        const c = it.poster === "menu" ? posterMenu() : it.poster === "orbit" ? posterOrbit() : it.poster === "shop" ? posterShop() : posterGame();
        posterURL[i] = c.toDataURL("image/webp", .9);
        setTex(i, new THREE.CanvasTexture(c), PW / PH);
      } else {
        loader.load(proxy(it.img, 800), (t) => setTex(i, t, t.image.width / t.image.height));
      }
    });
  }

  // --- Скляний край: заломлення + RGB-дисперсія + три кольорові світла по периметру
  const glU = { uScene: { value: rt.texture }, uRes: { value: new THREE.Vector2(1, 1) }, uDpr: { value: 1 }, uT: { value: 0 } };
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: glU, depthTest: false, depthWrite: false, vertexShader: FS_VERT,
    fragmentShader: `precision highp float;
      uniform sampler2D uScene; uniform vec2 uRes; uniform float uDpr, uT; varying vec2 vUv;
      float sdRR(vec2 p, vec2 hf, float r){ vec2 q = abs(p) - hf + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
      vec3 samp(vec2 px){ return texture2D(uScene, clamp(px / uRes, vec2(.0005), vec2(.9995))).rgb; }
      void main(){
        vec2 px = gl_FragCoord.xy / uDpr;
        float W = uRes.x, H = uRes.y, mn = min(W, H);
        vec2 c = uRes * .5; float R = .22 * mn;
        float sd = sdRR(px - c, c, R), d = -sd;
        vec2 uv = px / uRes;
        float rim = .17 * mn * (1. + .3 * smoothstep(.25, 0., uv.y));
        float t = clamp(1. - d / rim, 0., 1.);
        vec3 col;
        if (t <= 0.) col = samp(px);
        else {
          // Нормаль назовні: аналітичний градієнт SDF заокругленого прямокутника
          vec2 p = px - c, q = abs(p) - c + R, sg = sign(p);
          vec2 n = (q.x > 0. && q.y > 0.) ? sg * normalize(q) : (q.x > q.y ? vec2(sg.x, 0.) : vec2(0., sg.y));
          vec2 off = -n * t * t * rim * .46;
          vec2 tg = vec2(-n.y, n.x) * t * t * t * .003 * mn;
          col = vec3(0.);
          for (int k = -2; k <= 2; k++) {
            float f = float(k);
            col.r += samp(px + off * 1.06 + tg * f).r;
            col.g += samp(px + off + tg * f).g;
            col.b += samp(px + off * .94 + tg * f).b;
          }
          col /= 5.;
        }
        // Світло по краю: три незалежні плями R, G, B
        float ang = atan((px.y - H * .5) / H, (px.x - W * .5) / W), T = uT;
        float lr = .5 + .5 * (.62 * sin(2. * ang + .55 * T) + .38 * sin(3. * ang - .41 * T + 1.7));
        float lg = .5 + .5 * (.62 * sin(2. * ang - .47 * T + 2.3) + .38 * sin(ang - .33 * T + 4.1));
        float lb = .5 + .5 * (.62 * sin(ang + .38 * T + 4.6) + .38 * sin(3. * ang + .52 * T + .9));
        vec3 L = vec3(smoothstep(.32, .9, lr), smoothstep(.32, .9, lg), smoothstep(.32, .9, lb));
        L.g *= 1. - .65 * L.r;
        float xe = min(px.x, W - px.x);
        float k = clamp(min(min(xe / (.12 * W), px.y / (.19 * H)), (H - px.y) / (.09 * H)), 0., 1.);
        float mask = pow(1. - k, 1.7);
        vec3 light = L + vec3(.16, .15, .34);
        light = mix(light, vec3(dot(light, vec3(.299, .587, .114))), .12);
        col += light * mask * .34;
        gl_FragColor = vec4(col, 1.);
      }`,
  }));
  glass.frustumCulled = false; glassScene.add(glass);

  // ===================================================================
  // Розміри, сітка
  // ===================================================================
  function layoutGrid() {
    const { W, H, mob } = S;
    const cols = mob ? 3 : 5, rows = Math.ceil(N / cols);
    const gw = (mob ? .27 : .13) * W, gh = gw / .68, gap = (mob ? .03 : .012) * W;
    const gapY = gap + 16; // між рядами — місце під підпис картки
    const tw = cols * gw + (cols - 1) * gap, th = rows * gh + (rows - 1) * gapY;
    const x0 = (W - tw) / 2 + gw / 2, y0 = (H - th) / 2 + gh / 2 + H * .015;
    ITEMS.forEach((_, i) => {
      const c = i % cols, r = Math.floor(i / cols);
      const lastRow = r === rows - 1, inLast = N - r * cols;
      const shift = lastRow && inLast < cols ? (cols - inLast) * (gw + gap) / 2 : 0;
      for (const m of meshes) if (m.i === i) m.gr = { x: x0 + c * (gw + gap) + shift, y: y0 + r * (gh + gapY), w: gw, h: gh };
    });
  }
  function resize() {
    S.W = innerWidth; S.H = innerHeight; S.mob = S.W < 760;
    S.CW = S.mob ? .40 : .174; S.PITCH = S.mob ? .41 : .1786; S.M = S.mob ? 1.6 * .1786 / .41 : 1;
    const d = dpr();
    renderer.setPixelRatio(d); renderer.setSize(S.W, S.H, false);
    rt.setSize(Math.round(S.W * d), Math.round(S.H * d));
    bgU.uRes.value.set(S.W, S.H); glU.uRes.value.set(S.W, S.H); glU.uDpr.value = d;
    for (const m of meshes) {
      m.u.uRes.value.set(S.W, S.H); m.u.uMob.value = S.mob ? 1 : 0; m.u.uCW.value = S.CW; m.u.uM.value = S.M;
    }
    layoutGrid();
  }

  // Дзеркало вершинного шейдера на CPU: для підписів і кліків. u 0..1 зліва направо, v 0..1 знизу вгору.
  function cardPt(m, u, v) {
    const { W, H, mob, CW, M } = S;
    const cw = CW * W, cx = W * .5 + m.x * W, vx = cx + (u - .5) * cw, dxn = (vx - W * .5) / W;
    const topY = H * ((mob ? .26 : .217) - .03 * smooth(.30, .45, Math.abs(dxn) * M));
    const botY = H * ((mob ? .60 : .659) - .135 * smooth(.12, .39, Math.abs(m.x) * M));
    const y = botY + (topY - botY) * v, cy = (topY + botY) * .5;
    const px = cx + (vx - cx) * m.s, py = cy + (y - cy) * m.s;
    const g = m.gr, gx = g.x + (u - .5) * g.w, gy = g.y - (v - .5) * g.h, k = S.grid;
    return [px + (gx - px) * k, py + (gy - py) * k];
  }

  // ===================================================================
  // Розкриття блоками
  // ===================================================================
  function reveal(m, start, dur = 750) { m.rs = start; m.rd = dur; }

  // ===================================================================
  // Підписи над картками
  // ===================================================================
  const labWrap = $("labels");
  for (const m of meshes) {
    const el = document.createElement("span"); el.className = "lab"; el.textContent = ITEMS[m.i].code;
    el.style.opacity = "0"; labWrap.append(el); m.lab = el; m.labO = -1; m.labT = "";
  }
  function placeLabel(m) {
    const show = m.fade * clamp(m.rev * 2);
    const o = Math.round(show * 100) / 100;
    if (o !== m.labO) { m.labO = o; m.lab.style.opacity = o; }
    if (o <= 0) return;
    const [x0, y0] = cardPt(m, 0, 1), [x1, y1] = cardPt(m, 1, 1);
    const a = Math.atan2(y1 - y0, x1 - x0);
    const tr = `translate(${(x0 + 2).toFixed(1)}px,${(y0 - S.H * .006).toFixed(1)}px) translateY(-100%) rotate(${a.toFixed(4)}rad)`;
    if (tr !== m.labT) { m.labT = tr; m.lab.style.transform = tr; }
  }

  // ===================================================================
  // Звук (WebAudio, квадратна хвиля)
  // ===================================================================
  let actx = null, sfxOn = false;
  function blip(f) {
    if (!sfxOn || !actx) return;
    const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
    o.type = "square"; o.frequency.value = f;
    g.gain.setValueAtTime(.035, t); g.gain.exponentialRampToValueAtTime(.0001, t + .09);
    o.connect(g).connect(actx.destination); o.start(t); o.stop(t + .1);
  }
  $("sfx").addEventListener("click", () => {
    sfxOn = !sfxOn; $("sfx").setAttribute("aria-pressed", sfxOn);
    if (sfxOn) { actx ??= new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); blip(660); }
  });

  // ===================================================================
  // Тост, палітра
  // ===================================================================
  let toastT = 0;
  function toast(msg) {
    const el = $("toast"); el.textContent = msg; el.classList.add("on");
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 1800);
  }
  const PALETTE = [[.055, .055, .065], [.085, .05, .06], [.059, .055, .078], [.08, .075, .05], [.05, .06, .09]];
  const baseGoal = new THREE.Vector3(...PALETTE[2]);
  document.querySelectorAll("#palette button").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("#palette button").forEach((x) => x.classList.toggle("on", x === b));
    baseGoal.set(...PALETTE[+b.dataset.c]); blip(660);
  }));
  $("labExp").addEventListener("click", () => toast("LAB.EXP — 3 ПРОЄКТИ · 7 ЕКСПЕРИМЕНТІВ"));
  $("talk").addEventListener("click", () => toast("TELEGRAM @AVRYNDEX"));
  $("about").addEventListener("click", (e) => openDetail(ABOUT, e.currentTarget));

  // ===================================================================
  // Картка проєкту
  // ===================================================================
  const detail = $("detail"), blocksEl = $("dBlocks");
  for (let k = 0; k < 35; k++) blocksEl.append(document.createElement("i"));
  let opener = null, closeT = 0, blockTs = [];
  function openDetail(it, from) {
    clearTimeout(closeT); blockTs.forEach(clearTimeout); blockTs = [];
    opener = from || document.activeElement;
    const i = ITEMS.indexOf(it);
    detail.classList.toggle("solo", !!it.solo);
    $("dKind").textContent = it.kind;
    $("dName").textContent = it.name;
    $("dDesc").innerHTML = it.desc;
    $("dTags").innerHTML = (it.tags || []).map((t) => `<li>${t}</li>`).join("");
    const go = $("dGo");
    if (it.go) { go.href = it.go[0]; go.textContent = it.go[1]; } else { go.removeAttribute("href"); go.textContent = ""; }
    if (!it.solo) {
      const img = $("dImg");
      img.src = posterURL[i] || proxy(it.img, 1100);
      img.alt = it.name;
      [...blocksEl.children].forEach((b) => {
        b.classList.remove("off");
        blockTs.push(setTimeout(() => b.classList.add("off"), reduced ? 0 : 300 + Math.random() * 700));
      });
    }
    detail.hidden = false;
    detail.offsetWidth; // примусовий layout, щоб анімація clip-path стартувала
    detail.classList.add("open");
    S.detail = true; blip(440);
    setTimeout(() => $("close").focus({ preventScroll: true }), 60);
  }
  function closeDetail() {
    if (!S.detail) return;
    S.detail = false; detail.classList.remove("open");
    closeT = setTimeout(() => { detail.hidden = true; }, reduced ? 0 : 700);
    opener?.focus?.({ preventScroll: true });
  }
  $("close").addEventListener("click", closeDetail);
  detail.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const f = [...detail.querySelectorAll("a[href],button")].filter((x) => x.offsetParent !== null);
    if (!f.length) return;
    const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });

  // ===================================================================
  // Список / сітка
  // ===================================================================
  function setGrid(on) {
    S.gridOn = on; document.body.classList.toggle("grid", on);
    $("listGrid").setAttribute("aria-pressed", on);
    const now = performance.now();
    if (on) {
      // У сітку йде копія кожної картки, найближча до центру; решта згасає
      for (let i = 0; i < N; i++) {
        const cs = meshes.filter((m) => m.i === i).sort((a, b) => Math.abs(a.x) - Math.abs(b.x));
        cs.forEach((m, k) => { m.sel = k === 0; });
      }
      S.target = S.pos;
    } else meshes.forEach((m) => { m.sel = true; });
    for (const m of meshes) if (m.sel && (on || Math.abs(m.x) < .62)) reveal(m, now + Math.random() * 120);
    blip(660);
  }
  $("listGrid").addEventListener("click", () => setGrid(!S.gridOn));

  // ===================================================================
  // Ввід: колесо, перетягування, стрілки. Без автоскролу й без прилипання.
  // ===================================================================
  const wrap = (x) => { const span = N * COPIES * S.PITCH; x = ((x % span) + span) % span; return x > span / 2 ? x - span : x; };
  addEventListener("wheel", (e) => {
    if (S.detail) return;
    e.preventDefault();
    if (S.gridOn) return;
    let d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (e.deltaMode === 1) d *= 16; else if (e.deltaMode === 2) d *= S.H;
    S.target += d * .00042 * (S.mob ? 2 : 1);
  }, { passive: false });

  function pick(x, y) {
    let best = null, bd = 1e9;
    for (const m of meshes) {
      if (m.fade < .5 || (!S.gridOn && Math.abs(m.x) > .7)) continue;
      const p = [cardPt(m, 0, 1), cardPt(m, 1, 1), cardPt(m, 0, 0), cardPt(m, 1, 0)];
      const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
      if (x >= Math.min(...xs) && x <= Math.max(...xs) && y >= Math.min(...ys) && y <= Math.max(...ys)) {
        const dd = Math.abs(m.x); if (dd < bd) { bd = dd; best = m; }
      }
    }
    return best;
  }
  const cv = $("gl");
  let drag = null, hovered = null;
  cv.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, start: S.target, moved: false };
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener("pointermove", (e) => {
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.hypot(dx, dy) > 6) drag.moved = true;
      if (!S.gridOn && drag.moved) {
        const d = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
        S.target = drag.start - d / S.W * 1.1;
      }
      return;
    }
    if (e.pointerType !== "mouse") return;
    const m = pick(e.clientX, e.clientY);
    if (m !== hovered) {
      if (hovered) hovered.hT = 0;
      hovered = m; if (m) m.hT = 1;
      document.body.classList.toggle("hover", !!m);
    }
  });
  cv.addEventListener("pointerleave", () => { if (hovered) hovered.hT = 0; hovered = null; document.body.classList.remove("hover"); });
  const endDrag = (e) => {
    if (!drag) return;
    const d = drag; drag = null;
    if (!d.moved && e.type === "pointerup") {
      const m = pick(e.clientX, e.clientY);
      if (m) openDetail(ITEMS[m.i], cv);
    }
  };
  cv.addEventListener("pointerup", endDrag);
  cv.addEventListener("pointercancel", endDrag);

  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeDetail(); return; }
    if (S.detail || /INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return;
    const step = (n) => { e.preventDefault(); S.target = (Math.round(S.target / S.PITCH) + n) * S.PITCH; };
    if (S.gridOn) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") step(1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") step(-1);
    else if ((e.key === "Enter" || e.key === " ") && document.activeElement === document.body) {
      e.preventDefault(); openDetail(ITEMS[S.centre < 0 ? 0 : S.centre], document.body);
    }
  });

  // Хрест: перескок на 3–6 карток уперед
  const vid = $("crossVid");
  vid.play?.().catch(() => {});
  $("cross").addEventListener("click", () => {
    if (S.gridOn) return;
    S.target = (Math.round(S.target / S.PITCH) + 3 + Math.floor(Math.random() * 4)) * S.PITCH; blip(220);
  });

  // ===================================================================
  // Кадр
  // ===================================================================
  const titleEl = $("title"), tickEl = $("tick");
  const CH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const rnd = (n) => Array.from({ length: n }, () => CH[Math.floor(Math.random() * CH.length)]).join("");
  let titleText = ITEMS[0].code, settled = true, rate = 1;
  let last = performance.now(), gSum = 0, gN = 0;

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    const T = (now - S.t0) / 1000;
    S.frame++;

    // Рух з інерцією
    S.prevPos = S.pos;
    S.pos += (S.target - S.pos) * (1 - Math.pow(1 - .12, dt * 30));
    if (Math.abs(S.target - S.pos) < 1e-5) S.pos = S.target;
    S.grid += ((S.gridOn ? 1 : 0) - S.grid) * (1 - Math.pow(.88, dt * 60));
    if (Math.abs((S.gridOn ? 1 : 0) - S.grid) < 1e-4) S.grid = S.gridOn ? 1 : 0;

    // Картки
    let cBest = 1e9, cIdx = 0;
    for (let j = 0; j < meshes.length; j++) {
      const m = meshes[j];
      m.x = wrap(m.i * S.PITCH + Math.floor(j / N) * N * S.PITCH - S.pos);
      const inView = Math.abs(m.x) < .62;
      if (inView && !m.vis) { m.vis = true; if (S.intro) reveal(m, now + Math.random() * 120); }
      else if (!inView && m.vis && !(S.gridOn && m.sel)) { m.vis = false; m.rs = Infinity; }
      m.rev = reduced ? 1 : clamp((now - m.rs) / m.rd);
      m.h += (m.hT - m.h) * (1 - Math.pow(.8, dt * 60));
      m.s = 1 + .015 * m.h;
      const fGoal = m.sel ? 1 : 1 - S.grid;
      m.fade = fGoal;
      const u = m.u;
      u.uX.value = m.x; u.uS.value = m.s; u.uGrid.value = S.grid; u.uRev.value = m.rev; u.uHover.value = m.h; u.uFade.value = m.fade;
      u.uGR.value.set(m.gr.x, m.gr.y, m.gr.w, m.gr.h);
      // Розмір картки на екрані (у пікселях пристрою) — для заокруглених кутів
      const d = dpr();
      const sw = S.CW * S.W * m.s, sh = S.H * (((S.mob ? .60 : .659) - .135 * smooth(.12, .39, Math.abs(m.x) * S.M)) - (S.mob ? .26 : .217)) * m.s;
      u.uSize.value.set((sw + (m.gr.w - sw) * S.grid) * d, (sh + (m.gr.h - sh) * S.grid) * d);
      m.mesh.visible = m.fade > .01 && (Math.abs(m.x) < .75 || (S.grid > 0 && m.sel));
      if (Math.abs(m.x) < cBest) { cBest = Math.abs(m.x); cIdx = m.i; }
      placeLabel(m);
    }

    // Центральна картка → позначка на лінійці
    if (cIdx !== S.centre) {
      const first = S.centre < 0;
      S.centre = cIdx; tickEl.style.setProperty("--k", (cIdx / (N - 1)).toFixed(4));
      if (!first) blip(1400);
    }

    // Заголовок: випадкові коди, поки смуга рухається
    const moving = Math.abs(S.target - S.pos) > .004;
    let tt = titleText;
    if (moving && !reduced) { if (S.frame % 3 === 0) tt = rnd(2 + Math.floor(Math.random() * 2)) + " " + rnd(3 + Math.floor(Math.random() * 2)); settled = false; }
    else if (!settled || tt !== ITEMS[S.centre].code) { tt = ITEMS[S.centre].code; settled = true; }
    if (tt !== titleText) { titleText = tt; titleEl.textContent = tt; }

    // Хрест крутиться швидше, коли скролиш
    const speed = Math.abs(S.pos - S.prevPos) / Math.max(dt, 1e-3);
    const r2 = clamp(1 + speed * 5, 1, 4);
    rate += (r2 - rate) * .15;
    if (Math.abs(vid.playbackRate - rate) > .05) vid.playbackRate = rate;

    // Фон
    bgU.uBase.value.lerp(baseGoal, 1 - Math.pow(.95, dt * 60));
    bgU.uT.value = T; glU.uT.value = reduced ? 0 : T;

    // Рендер: сцена в текстуру, потім скло на екран
    renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, cam);
    renderer.setRenderTarget(null); renderer.render(glassScene, cam);

    // Якщо кадрів менше ~25 на секунду — трохи знижуємо роздільність
    const fd = dt * 1000;
    if (fd > 0 && fd < 200) { gSum += fd; gN++; }
    if (gN >= 90) {
      const avg = gSum / gN; gSum = 0; gN = 0;
      // Поріг 40 мс: обмеження браузера до 30 к/с (енергозбереження) не має розмивати картинку
      if (avg > 40 && quality > .75) { quality = Math.max(.75, quality - .125); resize(); }
    }
  }

  addEventListener("resize", resize);

  // Старт: після шрифтів (постери малюються JetBrains Mono)
  resize();
  titleEl.textContent = titleText;
  Promise.race([
    Promise.all([document.fonts.ready, document.fonts.load('500 40px "JetBrains Mono"'), document.fonts.load('400 22px "JetBrains Mono"')]),
    new Promise((r) => setTimeout(r, 2500)),
  ]).then(() => {
    loadTextures();
    const now = performance.now();
    S.t0 = now; last = now;
    // Вступ: картки відкриваються від центру назовні
    for (let j = 0; j < meshes.length; j++) {
      const m = meshes[j];
      m.x = wrap(m.i * S.PITCH + Math.floor(j / N) * N * S.PITCH - S.pos);
      if (Math.abs(m.x) < .62) { m.vis = true; reveal(m, now + (.2 + Math.abs(m.x) * .8) * 1000, 900); }
    }
    S.intro = true;
    requestAnimationFrame(frame);
  });
})();
