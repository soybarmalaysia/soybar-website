/* Festive themes (Jermie, 21 Dec 2026). Switches by itself on Malaysia time, every year:
   Christmas  1–26 Dec  → snow, twinkling lights under the header, red & green banner
   New Year  27 Dec–4 Jan → gold confetti, sparkling header line, gold banner
   Any other day it does nothing, so the site goes back to normal by itself. */
(function () {
  var kl = new Date(Date.now() + (8 * 60 + new Date().getTimezoneOffset()) * 60000);
  var m = kl.getMonth() + 1, d = kl.getDate();
  var theme = m === 12 && d <= 26 ? "xmas" : (m === 12 && d >= 27) || (m === 1 && d <= 4) ? "ny" : null;
  var force = /[?&]season=(xmas|ny)\b/.exec(location.search); if (force) theme = force[1];
  if (!theme) return;
  var year = m === 12 ? kl.getFullYear() + 1 : kl.getFullYear();
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var TEXT = {
    xmas: { en: "Merry Christmas from all of us at Soybar! Thank you for your support this year.", zh: "Soybar 全体同仁祝您圣诞快乐！感谢您这一年的支持。", icon: "🎄" },
    ny: { en: "Happy New Year " + year + "! Wishing you a fresh and prosperous year ahead.", zh: year + " 新年快乐！祝您新的一年生意兴隆、万事如意。", icon: "🎉" }
  }[theme];

  var css = document.createElement("style");
  css.textContent = [
    ".season-bar{position:relative;z-index:11;display:flex;align-items:center;justify-content:center;gap:10px;padding:9px 44px;font:600 14px/1.4 Inter,system-ui,sans-serif;text-align:center;color:#fff;overflow:hidden}",
    ".season-bar .s-icon{font-size:18px}",
    ".season-bar button{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:28px;height:28px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:16px;line-height:28px;cursor:pointer;padding:0}",
    ".season-xmas .season-bar{background:linear-gradient(90deg,#B3202A,#D63A3A 35%,#1F7A4D 65%,#155E3B)}",
    ".season-ny .season-bar{background:linear-gradient(90deg,#1A1A1A,#3A2E12 40%,#1A1A1A);color:#FFE7A0}",
    ".season-ny .season-bar button{color:#FFE7A0}",
    ".season-bar::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%);background-size:250% 100%;animation:s-shine 5s ease-in-out infinite;pointer-events:none}",
    "@keyframes s-shine{0%,60%{background-position:120% 0}100%{background-position:-60% 0}}",
    /* Christmas lights hanging under the header */
    ".season-xmas .site-header::after{height:14px;bottom:-14px;background:radial-gradient(circle at 10px 9px,var(--c1) 3.5px,transparent 4.5px) 0 0/80px 14px repeat-x,radial-gradient(circle at 30px 9px,var(--c2) 3.5px,transparent 4.5px) 0 0/80px 14px repeat-x,radial-gradient(circle at 50px 9px,var(--c3) 3.5px,transparent 4.5px) 0 0/80px 14px repeat-x,radial-gradient(circle at 70px 9px,var(--c4) 3.5px,transparent 4.5px) 0 0/80px 14px repeat-x,linear-gradient(#2F5D3A,#2F5D3A) 0 2px/100% 1.5px no-repeat;--c1:#E33B3B;--c2:#FFD233;--c3:#2E9E5B;--c4:#42A5F5;animation:s-twinkle 1.6s steps(1) infinite;filter:drop-shadow(0 0 3px rgba(255,210,51,.7))}",
    "@keyframes s-twinkle{50%{--c1:#FFD233;--c2:#2E9E5B;--c3:#42A5F5;--c4:#E33B3B}}",
    "@property --c1{syntax:'<color>';inherits:false;initial-value:#E33B3B}@property --c2{syntax:'<color>';inherits:false;initial-value:#FFD233}@property --c3{syntax:'<color>';inherits:false;initial-value:#2E9E5B}@property --c4{syntax:'<color>';inherits:false;initial-value:#42A5F5}",
    /* New Year: the header line sparkles gold */
    ".season-ny .site-header::after{background:linear-gradient(90deg,#C9971C,#FFE08A,#C9971C,#FFF3C4,#C9971C);background-size:200% 100%;animation:s-gold 4s linear infinite;box-shadow:0 0 12px rgba(255,200,60,.7)}",
    "@keyframes s-gold{to{background-position:-200% 0}}",
    ".season-fx{position:fixed;inset:0;pointer-events:none;z-index:9}",
    "@media (prefers-reduced-motion:reduce){.season-bar::after,.site-header::after{animation:none!important}}"
  ].join("\n");
  document.head.appendChild(css);

  function start() {
    var root = document.documentElement;
    root.classList.add("season-" + theme);
    if (sessionStorage.getItem("season-hide-" + theme) !== "1") {
      var bar = document.createElement("div");
      bar.className = "season-bar"; bar.setAttribute("role", "note");
      bar.innerHTML = '<span class="s-icon" aria-hidden="true">' + TEXT.icon + '</span><span class="s-text"></span><button type="button" aria-label="Close">×</button>';
      var txt = bar.querySelector(".s-text");
      var words = function () { txt.textContent = /^zh/i.test(root.lang) ? TEXT.zh : TEXT.en; };
      words(); new MutationObserver(words).observe(root, { attributes: true, attributeFilter: ["lang"] });
      bar.querySelector("button").onclick = function () { bar.remove(); try { sessionStorage.setItem("season-hide-" + theme, "1"); } catch (e) {} };
      document.body.insertBefore(bar, document.body.firstChild);
    }
    if (!calm) fx();
  }

  function fx() {
    var c = document.createElement("canvas"); c.className = "season-fx"; c.setAttribute("aria-hidden", "true");
    document.body.appendChild(c);
    var g = c.getContext("2d"), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), bits = [], t0 = performance.now();
    function size() { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener("resize", size);
    var R = Math.random, small = W < 700;
    var GOLD = ["#FFD233", "#F7C948", "#FFE9A6", "#F79428", "#F47A5E", "#42C0B6", "#E8B923"];
    function flake(top) { return { x: R() * W, y: top ? -10 - R() * H : R() * H, r: 1.4 + R() * 2.8, s: .35 + R() * .9, w: R() * 6.28, a: .55 + R() * .4 }; }
    function bit(burst) {
      var b = { x: burst ? W / 2 + (R() - .5) * 80 : R() * W, y: burst ? H * .35 : -10 - R() * H * .5, vx: burst ? (R() - .5) * 13 : (R() - .5) * .6,
        vy: burst ? -6 - R() * 8 : 1 + R() * 1.6, w: 5 + R() * 6, h: 3 + R() * 4, rot: R() * 6.28, vr: (R() - .5) * .3, col: GOLD[(R() * GOLD.length) | 0], star: R() < .25 };
      return b;
    }
    if (theme === "xmas") for (var i = 0; i < (small ? 45 : 90); i++) bits.push(flake(false));
    else { for (var j = 0; j < (small ? 90 : 160); j++) bits.push(bit(true)); }
    var lastRain = 0;
    function frame(now) {
      g.clearRect(0, 0, W, H);
      if (theme === "xmas") {
        for (var i = 0; i < bits.length; i++) {
          var f = bits[i]; f.y += f.s; f.w += .012; f.x += Math.sin(f.w) * .45;
          if (f.y > H + 6) bits[i] = flake(true);
          g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.283);
          g.fillStyle = "rgba(160,196,228," + f.a + ")"; g.shadowColor = "rgba(120,160,200,.6)"; g.shadowBlur = 4; g.fill();
        }
      } else {
        var age = now - t0;
        // after the opening burst, a light confetti rain for 12 seconds
        if (age > 1200 && age < 12000 && now - lastRain > 140) { bits.push(bit(false)); lastRain = now; }
        for (var k = bits.length - 1; k >= 0; k--) {
          var b = bits[k]; b.vy += .18; b.vx *= .985; b.vy = Math.min(b.vy, 3.2); b.x += b.vx; b.y += b.vy; b.rot += b.vr;
          if (b.y > H + 20) { bits.splice(k, 1); continue; }
          g.save(); g.translate(b.x, b.y); g.rotate(b.rot); g.fillStyle = b.col; g.shadowColor = "rgba(255,200,60,.6)"; g.shadowBlur = 6;
          if (b.star) { g.beginPath(); for (var p = 0; p < 10; p++) { var rr = p % 2 ? 2.4 : 5.5, an = p * Math.PI / 5; g.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } g.fill(); }
          else g.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
          g.restore();
        }
        if (age > 12000 && !bits.length) { c.remove(); return; }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
