/* Soybar website: English / Chinese switch.
   English text lives in the HTML. Chinese text lives here, matched by data-i18n keys.
   To change a Chinese wording, edit it below; to change English, edit the HTML. */
(function () {
  var ZH = {
    "title.home": "Soybar Malaysia · 吉隆坡新鲜豆浆及饮品供应商",
    "desc.home": "Soybar Malaysia（SOYBAR (M) SDN. BHD.）为巴生谷的咖啡馆、餐厅、咖啡店、酒店和小贩摊位供应新鲜豆浆、凉茶饮品、即饮杯装、预拌粉和糖浆。WhatsApp 下单。",
    "title.privacy": "隐私声明 · Soybar Malaysia",

    "nav.products": "产品",
    "nav.ordering": "订购方式",
    "nav.contact": "联系我们",
    "nav.whatsapp": "WhatsApp 联系",

    "hero.eyebrow": "Soybar Malaysia · 吉隆坡",
    "hero.title": "您值得信赖的新鲜饮品供应伙伴。",
    "hero.lead": "我们在吉隆坡自家生产新鲜豆浆和凉茶饮品，供应巴生谷各地的咖啡馆、餐厅、咖啡店、酒店和小贩摊位，同时提供即饮杯装、预拌粉和糖浆。",
    "hero.order": "WhatsApp 下单",
    "hero.see": "查看产品",
    "hero.alt": "Soybar 豆浆、冰豆花粉及 DAILY+ 即饮杯装",

    "facts.shops.n": "约 500 家",
    "facts.shops.t": "合作店铺",
    "facts.days.n": "每周 6 天",
    "facts.days.t": "固定路线配送",
    "facts.area.n": "巴生谷",
    "facts.area.t": "全区配送",

    "products.title": "我们的产品",
    "products.sub": "供应咖啡馆、餐厅、咖啡店、酒店和小贩摊位。",
    "cat.soy": "豆浆",
    "cat.drinks": "特色饮品",
    "cat.cups": "即饮杯装",
    "cat.powder": "预拌粉",
    "cat.syrup": "糖浆",
    "p.thin": "淡豆浆 (Thin Soymilk) · 5kg、10kg",
    "p.rich": "浓豆浆 (Rich Soymilk) · 5kg、10kg",
    "p.black": "青仁黑豆浆 (Green Kernel Black Soy) · 5kg、10kg",
    "p.amk": "龙眼罗汉果 (Air Mata Kucing) · 5L",
    "p.ginseng": "洋参菊花 (Ginseng Chrysanthemum) · 5L",
    "p.asam": "桔子酸梅 (Asam Boi) · 5L",
    "c.size": "500ml DAILY+ 杯装",
    "c.original": "原味豆浆",
    "c.black": "黑豆浆",
    "c.cincau": "仙草豆浆",
    "c.ginseng": "洋参菊花",
    "c.asam": "桔子酸梅",
    "c.amk": "龙眼罗汉果",
    "pw.pudding": "冰豆花粉 (Soy Pudding Powder) · 1kg、5kg",
    "pw.bean": "即溶豆粉 (Soy Bean Powder) · 1kg",
    "pw.taufufa": "豆腐花粉 (Taufufa Coagulant)",
    "s.white": "白糖 (White Sugar) · 1.8kg",
    "s.melaka": "椰糖 (Gula Melaka) · 1.8kg",
    "s.ginger": "姜糖 (Ginger Sugar) · 1.8kg",
    "products.note": "最新产品目录及价格，欢迎通过 WhatsApp 询问。",

    "order.title": "订购流程",
    "order.1.t": "通过 WhatsApp 联系我们",
    "order.1.p": "照平常方式发送订单即可，例如「浓豆浆 5kg × 3」。",
    "order.2.t": "我们确认并送货",
    "order.2.p": "我们会回复确认，并在您所在路线的送货日配送：周一和周四、周二和周五，或周三和周六。",
    "order.3.t": "发票与付款",
    "order.3.p": "每次送货都附上发票。可货到付款，已核准的客户也可享有赊账期。",
    "sample.t": "第一次合作？",
    "sample.p": "欢迎预约试用，我们会把产品带到您的店里。",
    "sample.btn": "申请试用",

    "contact.title": "联系我们",
    "contact.hours": "星期一至星期六，早上 8 点至下午 5 点。",
    "contact.company": "公司",
    "contact.reg": "SOYBAR (M) SDN. BHD.<br>注册号码 202201040673 (1486370-H)",
    "contact.address": "地址",
    "contact.email": "电邮",

    "footer.privacy": "隐私声明",
    "footer.home": "首页",
    "privacy.zhnote": "本隐私声明目前提供英文及马来文版本。如有任何疑问，欢迎通过 WhatsApp 或电邮联系我们。"
  };

  var LINKS = {
    zh: {
      "wa.order": "https://wa.me/60177351167?text=" + encodeURIComponent("你好 Soybar，我想下单"),
      "wa.sample": "https://wa.me/60177351167?text=" + encodeURIComponent("你好 Soybar，我想预约试用")
    }
  };

  var STORE = "soybar-lang";

  function saved() {
    try { return localStorage.getItem(STORE); } catch (e) { return null; }
  }
  function save(lang) {
    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }

  function initial() {
    var q = (location.search.match(/[?&]lang=(en|zh)/) || [])[1];
    if (q) return q;
    var s = saved();
    if (s === "en" || s === "zh") return s;
    var langs = navigator.languages || [navigator.language || ""];
    return /^zh/i.test(langs[0] || "") ? "zh" : "en";
  }

  function apply(lang) {
    var zh = lang === "zh";
    document.documentElement.lang = zh ? "zh-Hans" : "en";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el._en === undefined) el._en = el.innerHTML;
      var k = el.getAttribute("data-i18n");
      el.innerHTML = zh && ZH[k] ? ZH[k] : el._en;
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      if (el._enAlt === undefined) el._enAlt = el.getAttribute("alt");
      var k = el.getAttribute("data-i18n-alt");
      el.setAttribute("alt", zh && ZH[k] ? ZH[k] : el._enAlt);
    });

    document.querySelectorAll("[data-i18n-href]").forEach(function (el) {
      if (el._enHref === undefined) el._enHref = el.getAttribute("href");
      var k = el.getAttribute("data-i18n-href");
      el.setAttribute("href", zh && LINKS.zh[k] ? LINKS.zh[k] : el._enHref);
    });

    var t = document.querySelector("title[data-i18n-title]");
    if (t) {
      if (t._en === undefined) t._en = t.textContent;
      var tk = t.getAttribute("data-i18n-title");
      document.title = zh && ZH[tk] ? ZH[tk] : t._en;
    }
    var d = document.querySelector('meta[name="description"][data-i18n-desc]');
    if (d) {
      if (d._en === undefined) d._en = d.getAttribute("content");
      var dk = d.getAttribute("data-i18n-desc");
      d.setAttribute("content", zh && ZH[dk] ? ZH[dk] : d._en);
    }

    document.querySelectorAll("[data-lang-toggle]").forEach(function (b) {
      b.textContent = zh ? "EN" : "中文";
      b.setAttribute("aria-label", zh ? "Switch to English" : "切换至中文");
      b.setAttribute("lang", zh ? "en" : "zh-Hans");
    });
  }

  var current = initial();
  apply(current);

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-lang-toggle]");
    if (!b) return;
    current = current === "zh" ? "en" : "zh";
    save(current);
    apply(current);
  });
})();
