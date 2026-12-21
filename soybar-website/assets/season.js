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
    /* Cute bits (Jermie: "make it cute") */
    ".season-bar .s-bounce{display:inline-block;font-size:18px;animation:s-bounce 1.4s ease-in-out infinite}",
    ".season-bar .s-bounce:nth-of-type(2){animation-delay:.2s}.season-bar .s-bounce:nth-of-type(3){animation-delay:.4s}",
    ".season-bar .s-icons{flex:none;white-space:nowrap;display:inline-flex;gap:2px}",
    "@media (max-width:700px){.season-bar .s-right{display:none}.season-bar{gap:8px;padding:9px 44px 9px 12px;text-align:left;font-size:13px}.season-bar .s-bounce{font-size:16px}}",
    "@keyframes s-bounce{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-4px) rotate(-8deg)}60%{transform:translateY(0) rotate(6deg)}}",
    ".season-xmas .season-bar{box-shadow:inset 0 -4px 0 0 transparent;border-bottom:4px solid transparent;border-image:repeating-linear-gradient(135deg,#fff 0 8px,#E33B3B 8px 16px) 4}",
    ".season-xmas .site-header .logo{position:relative}",
    ".season-xmas .site-header .logo::before{content:'';position:absolute;left:-4%;top:-26%;height:52%;aspect-ratio:1.15;z-index:2;pointer-events:none;transform:rotate(-18deg);transform-origin:70% 90%;animation:s-hat 3s ease-in-out infinite;background:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 115 100'><path d='M14 74 C30 30 62 8 92 14 C100 16 104 26 98 34 C86 30 70 40 66 74 Z' fill='%23E33B3B'/><path d='M60 24 C72 16 86 14 92 16' stroke='%23FF7A7A' stroke-width='5' fill='none' stroke-linecap='round'/><rect x='6' y='68' width='72' height='22' rx='11' fill='white' stroke='%23E6EEF5' stroke-width='3'/><circle cx='100' cy='36' r='12' fill='white' stroke='%23E6EEF5' stroke-width='3'/></svg>\") center/contain no-repeat;filter:drop-shadow(0 2px 3px rgba(0,0,0,.18))}",
    "@keyframes s-hat{0%,100%{transform:rotate(-18deg)}50%{transform:rotate(-11deg)}}",
    "@media (prefers-reduced-motion:reduce){.season-bar::after,.site-header::after{animation:none!important}}"
  ].join("\n");
  document.head.appendChild(css);

  function start() {
    var root = document.documentElement;
    root.classList.add("season-" + theme);
    if (sessionStorage.getItem("season-hide-" + theme) !== "1") {
      var bar = document.createElement("div");
      bar.className = "season-bar"; bar.setAttribute("role", "note");
      bar.innerHTML = (theme === "xmas" ? '<span class="s-icons" aria-hidden="true"><span class="s-bounce">🎅</span><span class="s-bounce">⛄</span><span class="s-bounce">🎁</span></span>' : '<span class="s-icon" aria-hidden="true">' + TEXT.icon + '</span>') + '<span class="s-text"></span>' + (theme === "xmas" ? '<span class="s-icons s-right" aria-hidden="true"><span class="s-bounce">🦌</span><span class="s-bounce">🍪</span><span class="s-bounce">🎄</span></span>' : '') + '<button type="button" aria-label="Close">×</button>';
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
    var CUTE = ["🎁", "⛄", "⭐", "🍬", "🔔", "🧦", "🍪"];
    function flake(top) {
      var cute = R() < .06;
      return { x: R() * W, y: top ? -20 - R() * H : R() * H, r: cute ? 14 + R() * 6 : 4 + R() * 7, s: cute ? .5 + R() * .5 : .4 + R() * .9, w: R() * 6.28, a: .75 + R() * .25,
        rot: R() * 6.28, vr: (R() - .5) * .02, kind: cute ? CUTE[(R() * CUTE.length) | 0] : R() < .55 ? "star" : "dot" };
    }
    function star(f) { // a six-armed snowflake
      g.save(); g.translate(f.x, f.y); g.rotate(f.rot); g.lineCap = "round";
      g.strokeStyle = "rgba(255,255,255," + f.a + ")"; g.lineWidth = Math.max(1.4, f.r / 4.5);
      g.shadowColor = "rgba(90,150,215,.9)"; g.shadowBlur = 5;
      for (var k = 0; k < 6; k++) {
        g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -f.r);
        g.moveTo(0, -f.r * .55); g.lineTo(-f.r * .3, -f.r * .8); g.moveTo(0, -f.r * .55); g.lineTo(f.r * .3, -f.r * .8); g.stroke();
      }
      g.restore();
    }
    function bit(burst) {
      var b = { x: burst ? W / 2 + (R() - .5) * 80 : R() * W, y: burst ? H * .35 : -10 - R() * H * .5, vx: burst ? (R() - .5) * 13 : (R() - .5) * .6,
        vy: burst ? -6 - R() * 8 : 1 + R() * 1.6, w: 5 + R() * 6, h: 3 + R() * 4, rot: R() * 6.28, vr: (R() - .5) * .3, col: GOLD[(R() * GOLD.length) | 0], star: R() < .25 };
      return b;
    }
    if (theme === "xmas") for (var i = 0; i < (small ? 40 : 75); i++) bits.push(flake(false));
    else { for (var j = 0; j < (small ? 90 : 160); j++) bits.push(bit(true)); }
    var lastRain = 0;
    function frame(now) {
      g.clearRect(0, 0, W, H);
      if (theme === "xmas") {
        for (var i = 0; i < bits.length; i++) {
          var f = bits[i]; f.y += f.s; f.w += .012; f.x += Math.sin(f.w) * .45;
          f.rot += f.vr;
          if (f.y > H + 24) { bits[i] = flake(true); continue; }
          if (f.kind === "star") star(f);
          else if (f.kind === "dot") { g.beginPath(); g.arc(f.x, f.y, f.r * .45, 0, 6.283); g.fillStyle = "rgba(255,255,255," + f.a + ")"; g.shadowColor = "rgba(90,150,215,.9)"; g.shadowBlur = 6; g.fill(); }
          else { g.save(); g.translate(f.x, f.y); g.rotate(Math.sin(f.w) * .4); g.shadowBlur = 0; g.font = f.r * 1.6 + "px serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(f.kind, 0, 0); g.restore(); }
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
