/* ============================================================
   أدوات السوشيال ميديا — منطق الأدوات
   كل الحسابات تجري في المتصفح. لا خادم، لا مفتاح API، لا إرسال بيانات.
   ============================================================ */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var val = function (id) { var e = document.getElementById(id); return e ? String(e.value || "").trim() : ""; };
  var intval = function (id, d) { var n = parseInt(val(id), 10); return isNaN(n) ? d : n; };
  var on = function (id, ev, fn) { var e = document.getElementById(id); if (e) e.addEventListener(ev, fn); };
  var show = function (id, html) { var e = document.getElementById(id); if (!e) return; e.innerHTML = html; e.classList.add("on"); };
  var hide = function (id) { var e = document.getElementById(id); if (e) { e.classList.remove("on"); e.innerHTML = ""; } };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var uniq = function (a) { var s = [], seen = {}; a.forEach(function (x) { var k = x.trim(); if (k && !seen[k]) { seen[k] = 1; s.push(k); } }); return s; };
  var num = function (n) { return String(Math.round(n)); };

  /* ---------- نسخ إلى الحافظة ---------- */
  function bindCopy() {
    $$("[data-copy]").forEach(function (btn) {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", function () {
        var sel = btn.getAttribute("data-copy");
        var src = sel === "prev" ? btn.closest(".result").querySelector(".out") : $(sel);
        if (!src) return;
        var txt = src.innerText || src.textContent || "";
        var done = function () {
          var old = btn.textContent;
          btn.textContent = "تم النسخ ✓";
          setTimeout(function () { btn.textContent = old; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(done, function () { fallback(txt, done); });
        } else { fallback(txt, done); }
      });
    });
  }
  function fallback(txt, done) {
    var ta = document.createElement("textarea");
    ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ---------- 1. محلّل العنوان ---------- */
  var PLATFORM_LIMITS = {
    youtube: { ideal: [40, 70], max: 100, name: "يوتيوب" },
    tiktok: { ideal: [20, 55], max: 150, name: "تيك توك" },
    instagram: { ideal: [30, 60], max: 125, name: "إنستغرام" },
    facebook: { ideal: [40, 80], max: 200, name: "فيسبوك" },
    x: { ideal: [40, 100], max: 280, name: "إكس" },
    linkedin: { ideal: [40, 90], max: 200, name: "لينكدإن" }
  };

  var POWER_AR = ["سر", "أسرار", "كيف", "أفضل", "طريقة", "خطوات", "دليل", "مجاني", "مجانا", "خطأ", "أخطاء", "توقف", "ابدأ", "جديد", "سريع", "سهل", "قوي", "حقيقي", "عملي", "بدون", "قبل", "بعد", "الآن", "مجرّب", "مجربة", "نصائح", "حقيقة", "لماذا", "كيفية", "أخيراً", "تلقائي", "احترافي", "بالمجان"];

  function toolHeadline() {
    var run = function () {
      var t = val("headline");
      var p = (document.getElementById("platform") || {}).value || "youtube";
      var L = PLATFORM_LIMITS[p] || PLATFORM_LIMITS.youtube;
      if (!t) { hide("result"); return; }
      var chars = t.length;
      var words = t.split(/\s+/).filter(Boolean).length;
      var found = POWER_AR.filter(function (w) { return t.indexOf(w) > -1; });
      var hasNum = /[0-9٠-٩]/.test(t);
      var hasQ = /[؟?]/.test(t);
      var hasEmoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/u.test(t);
      var hasBracket = /[\[\]()【】|｜]/.test(t);
      var hasYou = /(^|[\s،.!؟:؛\-])(أنت|انت|لك|عندك|جرب|جرّب|اكتشف|تعلم|شاهد|حمل|ابدأ)(?=[\s،.!؟:؛\-]|$)/.test(t);
      var tooLong = chars > L.max;
      var inIdeal = chars >= L.ideal[0] && chars <= L.ideal[1];
      var tooShort = chars < L.ideal[0] * 0.6;
      var repeated = /(.)\1{3,}/.test(t);
      var allWordsShort = words > 0 && t.split(/\s+/).every(function (w) { return w.length <= 2; });

      var score = 52;
      var checks = [];
      var add = function (cls, mark, text) { checks.push('<li class="' + cls + '"><span class="mark">' + mark + "</span><span>" + text + "</span></li>"); };

      if (tooLong) { score -= 26; add("no", "✕", "أطول من الحد: " + chars + " حرفاً والحد الأقصى في " + L.name + " هو " + L.max + " حرفاً."); }
      else if (inIdeal) { score += 16; add("ok", "✓", "الطول مناسب: " + chars + " حرفاً داخل المجال المثالي (" + L.ideal[0] + "–" + L.ideal[1] + ")."); }
      else if (tooShort) { score -= 9; add("warn", "!", "قصير جداً: " + chars + " حرفاً. العنوان القصير يضيّع فرصة وضع الكلمة المفتاحية."); }
      else { score += 5; add("warn", "!", "الطول مقبول لكنه خارج المجال الأفضل (" + L.ideal[0] + "–" + L.ideal[1] + " حرفاً)."); }

      if (found.length) { score += Math.min(10, 4 + found.length * 2); add("ok", "✓", "فيه كلمة تجذب الانتباه: " + found.slice(0, 4).join("، ") + "."); }
      else { add("no", "✕", "ما فيه حتى كلمة من كلمات الجذب (كيف، أفضل، سر، خطأ، دليل...). زيد وحدة."); }

      if (hasNum) { score += 9; add("ok", "✓", "فيه رقم. الأرقام كتزيد الوضوح وكتخلي الوعد محدد."); }
      else { add("warn", "!", "بلا رقم. جرّب «5 أخطاء» أو «في 3 دقائق» باش يكون الوعد محدد."); }

      if (hasYou) { score += 7; add("ok", "✓", "كيخاطب المشاهد مباشرة (أنت، لك، جرّب)."); }
      else { add("warn", "!", "ما كيخاطبش المشاهد. صياغة موجهة ليه كترفع نسبة النقر."); }

      if (hasBracket) { score += 4; add("ok", "✓", "فيه قوس أو فاصل كيخلي العنوان مقروء بسرعة."); }
      if (hasQ) { score += 3; add("ok", "✓", "سؤال. كيخلي المشاهد يحس أن الجواب ناقص عندو."); }
      if (hasEmoji) { score += p === "linkedin" ? -3 : 4; add(p === "linkedin" ? "warn" : "ok", p === "linkedin" ? "!" : "✓", p === "linkedin" ? "الإيموجي فـلينكدإن كيقلل الجدية." : "فيه إيموجي، وهادشي كيساعد فـتيك توك وإنستغرام."); }
      if (repeated) { score -= 8; add("no", "✕", "فيه حرف معاود بزاف. كيبان سبام."); }
      if (allWordsShort && words > 4) { score -= 5; add("warn", "!", "كلمات قصيرة بزاف. حسّن الصياغة باش تكون طبيعية."); }
      if (words < 3) { score -= 6; add("no", "✕", "أقل من 3 كلمات. ما فيهش معلومات كافية."); }

      score = Math.max(5, Math.min(97, score));
      var verdict = score >= 80 ? "عنوان قوي" : score >= 60 ? "مقبول، وينفع يتحسن" : score >= 40 ? "ضعيف، خاصو تعديل" : "ضعيف بزاف، عاود اكتبو من الصفر";
      var bar = '<div class="score-num">' + score + '<small> / 100 — ' + verdict + "</small></div>" +
        '<div class="score-bar"><i style="width:' + score + '%"></i></div>' +
        '<p class="copy-note">' + chars + " حرفاً · " + words + " كلمات · " + L.name + " (الحد " + L.max + ")</p>";
      show("result", bar + '<ul class="checks">' + checks.join("") + "</ul>");
    };
    on("analyze", "click", run);
    on("headline", "input", function () { if (val("headline")) run(); else hide("result"); });
  }

  /* ---------- 2. مولّد الوصف ---------- */
  var HOOKS = {
    vdi: ["فهاد الفيديو غادي نوريك", "بغيت نشارك معاك", "جبت ليك", "اليوم غادي نهضر على"],
    direct: ["فهاد الفيديو:", "الموضوع واضح:", "باختصار:", "غادي ندخل دغيا فالموضوع:"],
    tali: ["قبل ما نبدا، خليني نوضح ليك", "خاصك تعرف أول حاجة", "البداية هي أهم حاجة", "خلينا نبداو من الأساس:"],
    excited: ["واخا؟ إيه! غادي نوريك", "هادا شي حاجة خاصك تشوفها", "مستعد؟ عندي ليك", "تخيل معايا:"]
  };
  var CTAS = {
    "": ["اشترك فالقناة باش توصلك الأدوات الجديدة.", "خلي تعليق بالنتيجة ديالك.", "شارك الفيديو مع شي واحد محتاجو."],
    sub: ["اشترك فالقناة وفعّل الجرس.", "ماتنساش الاشتراك، كل أسبوع فيديو جديد."],
    comment: ["كتب فالتعليقات شنو هي تجربتك.", "خلي تعليق بسؤالك وغادي نجاوب."],
    link: ["الروابط كاملة فالوصف.", "الأداة فالرابط فالوصف."]
  };

  function toolDescription() {
    var run = function () {
      var topic = val("topic"), aud = val("audience"), p = (document.getElementById("platform") || {}).value || "youtube";
      var tone = (document.getElementById("tone") || {}).value || "vdi";
      var kws = val("keywords").split(/[,،\n]/).map(function (s) { return s.trim(); }).filter(Boolean);
      var cta = (document.getElementById("cta") || {}).value || "";
      if (!topic) { hide("result"); return; }
      var hook = pick(HOOKS[tone] || HOOKS.vdi);
      var bullets = kws.length ? kws : [topic];
      var out = [];
      for (var i = 0; i < 3; i++) {
        var b = ["", "", ""];
        b[0] = hook + " " + topic + "." + (aud ? "\nلمن: " + aud : "");
        b[1] = "فهاد الفيديو غادي تلقى:\n" + bullets.slice(0, 4).map(function (k, n) { return "• " + (n === 0 ? topic + " من البداية" : k + " بشرح مبسط"); }).join("\n");
        b[2] = pick(CTAS[cta] || CTAS[""]) + "\n\n#" + topic.replace(/\s+/g, "_") + " #" + (p === "tiktok" ? "fyp" : "محتوى_عربي");
        out.push(b.join("\n\n"));
        hook = pick(HOOKS[tone] || HOOKS.vdi);
      }
      show("result", '<h3>3 نسخ، اختار اللي كيناسبك</h3><div class="out">' + out.map(function (t, i) { return "— نسخة " + (i + 1) + " —\n" + t; }).join("\n\n") + "</div>" +
        '<div class="copy-line"><span class="copy-note">' + (kws.length ? kws.length + " كلمات مفتاحية مستعملة" : "زيد كلمات مفتاحية باش يخرج الوصف أغنى") + '</span><button class="btn btn-soft btn-sm" data-copy="prev" type="button">نسخ</button></div>');
      bindCopy();
    };
    on("generate", "click", run);
  }

  /* ---------- 3. مولّد الهاشتاغات ---------- */
  function toolHashtags() {
    var run = function () {
      var topic = val("topic"), p = (document.getElementById("platform") || {}).value || "instagram";
      var count = Math.max(3, Math.min(30, intval("count", 12)));
      if (!topic) { hide("result"); return; }
      var base = topic.replace(/[#،,]/g, " ").split(/\s+/).filter(Boolean);
      var joined = base.join("_");
      var tags = ["#" + joined, "#" + joined + "2026", "#" + base[0] + "للمبتدئين", "#كيف_" + joined, "#أفضل_" + joined, "#أسرار_" + joined, "#تعلم_" + joined, "#" + base[0] + "_عربي", "#نصائح_" + joined, "#" + joined + "_خطوة_بخطوة"];
      var extra = {
        tiktok: ["#fyp", "#foryou", "#تيك_توك", "#explore", "#foryoupage"],
        instagram: ["#explore", "#reels", "#انستغرام", "#ريلز", "#explorepage"],
        youtube: ["#shorts", "#يوتيوب", "#youtube"],
        facebook: ["#فيديو", "#facebook", "#محتوى"],
        x: ["#تويتر", "#thread", "#x"],
        linkedin: ["#لينكدإن", "#linkedin", "#محتوى_مهني"]
      }[p] || [];
      var list = uniq(tags).concat(uniq(extra)).slice(0, count);
      var out = list.join(" ");
      show("result", '<h3>' + list.length + ' هاشتاغ</h3><div class="out">' + esc(out) + "</div>" +
        '<div class="copy-line"><span class="copy-note">' + out.length + " حرفاً · " + list.length + " هاشتاغ · " + (PLATFORM_LIMITS[p] || {}).name + "</span>" +
        '<button class="btn btn-soft btn-sm" data-copy="prev" type="button">نسخ</button></div>' +
        '<p class="copy-note" style="margin-top:14px">خلّي الهاشتاغ الأول هو الأقرب للموضوع. الهاشتاغات العامة بحال fyp كتبان للناس اللي ما عندهمش علاقة بالمحتوى، وغالباً ما كتجيبش متابعين.</p>');
      bindCopy();
    };
    on("generate", "click", run);
  }

  /* ---------- 4. مساعد الكلمات المفتاحية ---------- */
  function toolKeywords() {
    var run = function () {
      var seed = val("seed");
      var intent = (document.getElementById("intent") || {}).value || "all";
      if (!seed) { hide("result"); return; }
      var mods = [
        ["كيف", "معلوماتي", "شرح/فيديو"],
        ["أفضل", "تجاري", "مقارنة"],
        ["طريقة", "معلوماتي", "دليل خطوة بخطوة"],
        ["دليل", "معلوماتي", "مقال طويل"],
        ["", "معلوماتي", "صفحة تعريفية"],
        ["للمبتدئين", "معلوماتي", "دليل مبتدئين"],
        ["مجانا", "تجاري", "قائمة أدوات"],
        ["بدون", "معلوماتي", "حل بديل"],
        ["مقابل", "تجاري", "مقارنة"],
        ["أسعار", "تجاري", "صفحة أسعار"],
        ["شرح", "معلوماتي", "فيديو"],
        ["خطوة بخطوة", "معلوماتي", "دليل"],
        ["تجربتي مع", "معلوماتي", "تجربة شخصية"],
        ["هل", "معلوماتي", "إجابة قصيرة"],
        ["2026", "معلوماتي", "تحديث سنوي"]
      ];
      var rows = mods.map(function (m) {
        var phrase = (m[0] ? m[0] + " " + seed : seed).replace(/\s+/g, " ");
        var words = phrase.split(" ").length;
        var comp = words <= 2 ? "مرتفعة" : words === 3 ? "متوسطة" : "منخفضة";
        return { phrase: phrase, intent: m[1], format: m[2], comp: comp };
      }).filter(function (r) { return intent === "all" || r.intent === intent; });
      var body = rows.map(function (r, i) {
        return (i + 1) + ". " + r.phrase + "\n   النية: " + r.intent + " · منافسة تقديرية: " + r.comp + " · أنسب شكل: " + r.format;
      }).join("\n");
      show("result", '<h3>' + rows.length + ' فكرة كلمات مفتاحية حول «' + esc(seed) + '»</h3><div class="out">' + esc(body) + "</div>" +
        '<div class="copy-line"><span class="copy-note">المنافسة تقديرية حسب طول العبارة، ماشي أرقام بحث حقيقية.</span><button class="btn btn-soft btn-sm" data-copy="prev" type="button">نسخ اللائحة</button></div>' +
        '<div class="callout amber" style="margin-top:18px"><strong>خاص تعرف:</strong> هاد الأداة كتبني أفكار عبارات، ما كتجيبش حجم البحث الحقيقي. باش تشوف الحجم، دخّل هاد العبارات فـGoogle Keyword Planner أو فـGoogle Trends وشوف اللي عندو طلب فعلي.</div>');
      bindCopy();
    };
    on("generate", "click", run);
  }

  /* ---------- 5. عداد الأحرف حسب المنصة ---------- */
  var COUNTER_ROWS = [
    { k: "عنوان يوتيوب", max: 100, note: "يوتيوب كيقصّ العنوان فالبحث بعد ~60 حرفاً" },
    { k: "وصف يوتيوب", max: 5000, note: "أول 157 حرفاً كيبانو قبل «المزيد»" },
    { k: "وصف تيك توك", max: 2200, note: "أول سطرين هو اللي كيبانو" },
    { k: "وصف إنستغرام", max: 2200, note: "كيتقص بعد 125 حرفاً فالتغذية" },
    { k: "بايو إنستغرام", max: 150, note: "المجال المريح 120–150" },
    { k: "منشور فيسبوك", max: 63206, note: "المنشورات القصيرة كتوصل كثر" },
    { k: "منشور لينكدإن", max: 3000, note: "كيتقص بعد ~210 حرفاً" },
    { k: "تغريدة إكس", max: 280, note: "الحد الأساسي للحساب العادي" }
  ];
  function toolCounter() {
    var render = function () {
      var t = val("text");
      var chars = t.length, noSpace = t.replace(/\s/g, "").length;
      var words = t.split(/\s+/).filter(Boolean).length;
      var lines = t ? t.split(/\n/).length : 0;
      var rows = COUNTER_ROWS.map(function (r) {
        var left = r.max - chars;
        var pct = Math.min(100, (chars / r.max) * 100);
        var cls = chars > r.max ? "over" : pct > 90 ? "near" : "ok";
        var label = chars > r.max ? "تجاوز بـ" + Math.abs(left) : "باقي " + left;
        return "<tr><td>" + r.k + '<div class="copy-note">' + r.note + "</div></td>" +
          '<td class="num"><span class="pill ' + cls + '">' + label + "</span>" +
          '<div class="mini-bar"><i class="' + cls + '" style="width:' + pct + '%"></i></div></td></tr>';
      }).join("");
      show("result", '<h3>العدد الحالي</h3><div class="out">' + chars + " حرفاً (بالمسافات) · " + noSpace + " حرفاً بلا مسافات · " + words + " كلمة · " + lines + " سطر</div>" +
        '<table class="counter-table"><thead><tr><th>المنصة / الحقل</th><th>الحالة</th></tr></thead><tbody>' + rows + "</tbody></table>");
    };
    on("text", "input", render);
    render();
  }

  window.SM = { $: $, val: val, show: show, hide: hide, esc: esc, bindCopy: bindCopy, intval: intval, on: on,
    headline: toolHeadline, desc: toolDescription, hashtags: toolHashtags, keywords: toolKeywords, counter: toolCounter };
})();

/* ============================================================
   الجزء الثاني: من مولّد الأفكار حتى البايو
   ============================================================ */
(function () {
  "use strict";
  var $ = window.SM.$, val = window.SM.val, show = window.SM.show, hide = window.SM.hide,
      esc = window.SM.esc, bindCopy = window.SM.bindCopy, intval = window.SM.intval, on = window.SM.on;
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };

  /* ---------- 6. مولّد أفكار المحتوى ---------- */
  var IDEA_TPL = [
    "{n}: 5 أخطاء كتوقف المبتدئين",
    "كيفاش تبدا فـ{n} من الصفر فـ2026",
    "جربت {n} لمدة 30 يوم — هادشي اللي وقع",
    "أرخص طريقة باش تدير {n}",
    "{n}: شنو كتستعمل فالمجال؟",
    "أدوات {n} اللي كنستعمل كل نهار",
    "الأسئلة اللي كتتكرر على {n} — جاوبت عليهم",
    "خطة {n} فـ7 أيام",
    "شنو كنت خصني نعرف قبل ما نبدا فـ{n}",
    "3 طرق باش تربح من {n}",
    "{a}: هاد الفيديو ليك إلا كنت كتعاني مع {n}",
    "أسوأ نصيحة سمعتها على {n}",
    "من الصفر حتى أول نتيجة فـ{n}",
    "{n} بلا فلوس: واش ممكن؟",
    "قارنت 3 طرق فـ{n} — هاك النتيجة",
    "كل خطوة فـ{n} بالتفصيل",
    "أسرار {n} اللي ما كيقولهاش الناس",
    "واش {n} مازال كيخدم فـ2026؟",
    "قبل وبعد: كيفاش تبدل {n} فشهر",
    "{n} فـ10 دقائق: ملخص كامل"
  ];
  function toolIdeas() {
    on("generate", "click", function () {
      var n = val("niche"), a = val("audience") || "المبتدئين";
      var count = Math.max(5, Math.min(20, intval("count", 10)));
      if (!n) { hide("result"); return; }
      var pool = IDEA_TPL.map(function (t) { return t.replace(/\{n\}/g, n).replace(/\{a\}/g, a); });
      var out = [];
      var used = {};
      while (out.length < count && out.length < pool.length) {
        var idx = Math.floor(Math.random() * pool.length);
        if (used[idx]) continue;
        used[idx] = 1;
        out.push(pool[idx]);
      }
      var body = out.map(function (t, i) { return (i + 1) + ". " + t; }).join("\n");
      show("result", "<h3>" + out.length + " فكرة على «" + esc(n) + "»</h3><div class=\"out\">" + esc(body) + "</div>" +
        '<div class="copy-line"><span class="copy-note">كل فكرة كتبدا بزاوية مختلفة: خطأ، تجربة، مقارنة، خطة، رأي.</span>' +
        '<button class="btn btn-soft btn-sm" data-copy="prev" type="button">نسخ اللائحة</button></div>');
      bindCopy();
    });
  }

  /* ---------- 7. كاتب سكربت الفيديو ---------- */
  function ts(sec) {
    var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }
  function toolScript() {
    on("generate", "click", function () {
      var topic = val("topic"), dur = intval("duration", 60);
      var style = (document.getElementById("style") || {}).value || "tali";
      var points = val("points").split(/[\n،,]/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (!topic) { hide("result"); return; }
      var hookSec = Math.min(5, Math.max(3, Math.round(dur * 0.08)));
      var ctaSec = Math.max(5, Math.round(dur * 0.12));
      var bodySec = dur - hookSec - ctaSec;
      var beats = points.length ? points : ["شنو هو " + topic, "علاش خاصك تهتم", "كيفاش تبدا عملياً", "الخطأ الشائع", "الخطوة الجاية"];
      var per = Math.max(5, Math.round(bodySec / beats.length));
      var hooks = {
        tali: "فهاد الفيديو غادي نشرح " + topic + " خطوة بخطوة، بلا تعقيد.",
        direct: topic + " — فهاد الفيديو غادي تلقى الجواب مباشرة.",
        excited: "واخا، " + topic + "؟ غادي نكشف ليك كلشي فدقائق.",
        story: "أول مرة جربت " + topic + "، غلطت فهاد الحاجة. غادي نحكيلك القصة."
      };
      var lines = [];
      lines.push("00:00 — المقدمة (الخطاف)");
      lines.push(hooks[style] || hooks.tali);
      lines.push("قول ليه شنو غادي يخرج من الفيديو: النتيجة، ماشي غير الموضوع.");
      lines.push("");
      var t = hookSec;
      beats.forEach(function (b, i) {
        lines.push(ts(t) + " — المحور " + (i + 1) + ": " + b);
        lines.push("شرح: " + b + " فجملتين، بمثال واحد من الواقع.");
        lines.push("دليل بصري: لقطة شاشة، جدول، أو مثال قبل/بعد.");
        lines.push("");
        t += per;
      });
      lines.push(ts(Math.max(t, dur - ctaSec)) + " — الخاتمة والدعوة");
      lines.push("لخّص فجملة وحدة، وعاود النتيجة اللي وعدت بيها فالبداية.");
      lines.push("دعوة وحدة بلا زعامة: اشترك، ولا خلي تعليق، ولا حمّل الأداة.");
      lines.push("");
      lines.push("المدة المستهدفة: " + ts(dur) + " · عدد المحاور: " + beats.length + " · ~" + (dur * 2.5).toFixed(0) + " كلمة.");
      var body = lines.join("\n");
      show("result", '<h3>سكربت جاهز</h3><div class="out">' + esc(body) + "</div>" +
        '<div class="copy-line"><span class="copy-note">عدّل الجمل باش تكون بصوتك. السكربت هيكل، ماشي نص نهائي.</span>' +
        '<button class="btn btn-soft btn-sm" data-copy="prev" type="button">نسخ</button></div>');
      bindCopy();
    });
  }

  /* ---------- 8. مولّد عناوين يوتيوب ---------- */
  var YT_TPL = [
    "{k}: 5 أخطاء كتخليك تخسر الوقت",
    "كيفاش تعمل {k} فـ5 دقائق",
    "{k} من الصفر — دليل كامل 2026",
    "هادشي اللي ما كيقولوهش ليك على {k}",
    "{k} بلا فلوس: الطريقة الصحيحة",
    "جربت {k} لمدة 30 يوم — النتيجة",
    "أفضل 3 طرق: {k}",
    "{k} خطوة بخطوة للمبتدئين",
    "توقف! قبل ما تبدا {k} شوف هاد الفيديو",
    "{k} فـ2026: شنو تبدّل وشنو بقى"
  ];
  function toolYTTitle() {
    on("generate", "click", function () {
      var k = val("keyword");
      if (!k) { hide("result"); return; }
      var rows = YT_TPL.map(function (t) {
        var title = t.replace(/\{k\}/g, k);
        var n = title.length;
        var cls = n > 100 ? "over" : n > 70 ? "near" : "ok";
        return { t: title, n: n, cls: cls };
      }).sort(function (a, b) { return a.n - b.n; });
      var body = rows.map(function (r, i) { return (i + 1) + ". " + r.t + "  [" + r.n + "]"; }).join("\n");
      var html = rows.map(function (r) {
        return '<li class="' + (r.cls === "ok" ? "ok" : r.cls === "near" ? "warn" : "no") + '"><span class="mark">' +
          (r.cls === "ok" ? "✓" : r.cls === "near" ? "!" : "✕") + "</span><span>" + esc(r.t) +
          ' <span class="copy-note">(' + r.n + " حرفاً)</span></span></li>";
      }).join("");
      show("result", '<h3>10 عناوين حول «' + esc(k) + '»</h3><div class="out">' + esc(body) + "</div>" +
        '<ul class="checks">' + html + "</ul>" +
        '<div class="copy-line"><span class="copy-note">✓ مناسب · ! قريب من الحد · ✕ طويل على الظهور فالبحث</span>' +
        '<button class="btn btn-soft btn-sm" data-copy="prev" type="button">نسخ</button></div>');
      bindCopy();
    });
  }

  /* ---------- 9. وصف يوتيوب بالطوابع الزمنية ---------- */
  function toolYTDesc() {
    on("generate", "click", function () {
      var sum = val("summary"), ch = val("chapters"), kws = val("keywords");
      if (!sum && !ch) { hide("result"); return; }
      var lines = ch.split(/\n/).map(function (l) { return l.trim(); }).filter(Boolean);
      var parsed = [], warn = [];
      lines.forEach(function (l) {
        var m = l.match(/^(\d{1,2}:)?(\d{1,2}):(\d{2})\s*[-–—:]*\s*(.+)$/) || l.match(/^(\d{1,2}):(\d{2})\s*[-–—:]*\s*(.+)$/);
        if (m && m.length === 5) parsed.push({ s: m[1] ? parseInt(m[1], 10) * 3600 + parseInt(m[2], 10) * 60 + parseInt(m[3], 10) : parseInt(m[2], 10) * 60 + parseInt(m[3], 10), label: m[4] });
        else if (m && m.length === 4) parsed.push({ s: parseInt(m[1], 10) * 60 + parseInt(m[2], 10), label: m[3] });
        else if (l) warn.push("ما فهمتش السطر: " + l + " (الكتابة الصحيحة 01:30 اسم المقطع)");
      });
      parsed.sort(function (a, b) { return a.s - b.s; });
      if (parsed.length && parsed[0].s !== 0) warn.push("أول مقطع خاصو يبدا فـ00:00 باش يوتيوب يفعّل الفصول.");
      var chapters = parsed.map(function (p) { return ts(p.s) + " " + p.label; }).join("\n");
      var kw = kws.split(/[,،\n]/).map(function (s) { return s.trim(); }).filter(Boolean);
      var out = (sum || "") + "\n\n" + (chapters ? "الفصول:\n" + chapters + "\n\n" : "") +
        (kw.length ? "المحتوى فهاد الفيديو كيدور على: " + kw.join("، ") + ".\n\n" : "") +
        "🔗 الروابط:\n- الموقع: \n- الأداة: \n\n" +
        "#" + (kw[0] ? kw[0].replace(/\s+/g, "_") : "محتوى_عربي");
      show("result", '<h3>الوصف جاهز</h3><div class="out">' + esc(out) + "</div>" +
        '<div class="copy-line"><span class="copy-note">' + out.length + " حرفاً من 5000 · " + parsed.length + " فصل</span>" +
        '<button class="btn btn-soft btn-sm" data-copy="prev" type="button">نسخ</button></div>' +
        (warn.length ? '<div class="callout amber">' + warn.map(esc).join("<br>") + "</div>" : ""));
      bindCopy();
    });
  }

  /* ---------- 10 و 11. مولّد البايو ---------- */
  function bioBuilder(prefix, max, ctaList) {
    on("generate", "click", function () {
      var name = val(prefix + "name"), field = val(prefix + "field"),
          value = val(prefix + "value"), cta = val(prefix + "cta");
      if (!field && !value) { hide("result"); return; }
      var variants = [
        [name, field, value, cta].filter(Boolean).join("\n"),
        ["✦ " + (field || name), value, "↓ " + (cta || "الرابط لتحت")].filter(Boolean).join("\n"),
        [(name ? name + " | " : "") + (field || ""), "• " + (value || ""), "👉 " + (cta || "شوف الرابط")].filter(Boolean).join("\n")
      ];
      var html = variants.map(function (v, i) {
        var n = v.length;
        var cls = n > max ? "over" : n > max * 0.9 ? "near" : "ok";
        return "<div style=\"margin-bottom:18px\"><div class=\"copy-note\">نسخة " + (i + 1) + " — " + n + " حرفاً" +
          ' <span class="pill ' + cls + '">' + (n > max ? "طويلة بـ" + (n - max) : "داخل الحد") + "</span></div>" +
          '<div class="out">' + esc(v) + "</div></div>";
      }).join("");
      show("result", "<h3>3 نسخ للبايو</h3>" + html +
        '<p class="copy-note">الحد فهاد الحقل ' + max + " حرفاً. البايو خاصها تقول: شكون أنت، شنو كتقدم، وشنو يدير الزائر.</p>");
    });
  }
  function toolIGBio() { bioBuilder("ig-", 150); }
  function toolTTBio() { bioBuilder("tt-", 80); }

  window.SM2 = {
    ideas: toolIdeas, script: toolScript, yttitle: toolYTTitle,
    ytdesc: toolYTDesc, igbio: toolIGBio, ttbio: toolTTBio
  };
})();

/* ============================================================
   الجزء الثالث: حسابات وتوصيات، ثم التشغيل
   ============================================================ */
(function () {
  "use strict";
  var val = window.SM.val, show = window.SM.show, hide = window.SM.hide, esc = window.SM.esc,
      bindCopy = window.SM.bindCopy, intval = window.SM.intval, on = window.SM.on;
  var fmt = function (n) { return (Math.round(n * 100) / 100).toString(); };

  /* ---------- 12. حاسبة معدل التفاعل ---------- */
  var BENCH = {
    instagram: { low: 1, good: 3, great: 6, label: "إنستغرام" },
    tiktok: { low: 3, good: 6, great: 10, label: "تيك توك" },
    youtube: { low: 2, good: 4, great: 8, label: "يوتيوب" },
    facebook: { low: 0.5, good: 1, great: 2.5, label: "فيسبوك" },
    linkedin: { low: 1, good: 2.5, great: 5, label: "لينكدإن" }
  };
  function toolER() {
    on("generate", "click", function () {
      var p = (document.getElementById("platform") || {}).value || "instagram";
      var f = intval("followers", 0), l = intval("likes", 0), c = intval("comments", 0),
          s = intval("saves", 0), sh = intval("shares", 0), r = intval("reach", 0);
      if (!f && !r) { hide("result"); return; }
      var inter = l + c + s + sh;
      var erF = f ? (inter / f) * 100 : 0;
      var erR = r ? (inter / r) * 100 : 0;
      var b = BENCH[p] || BENCH.instagram;
      var base = r ? erR : erF;
      var verdict = base >= b.great ? "ممتاز — أعلى من المتوسط بواضح" :
        base >= b.good ? "جيد — فوق المتوسط" :
        base >= b.low ? "عادي — داخل المجال المعتاد" : "ضعيف — أقل من المعتاد";
      var advice = base >= b.good
        ? "التفاعل ماشي هو المشكل. ركّز على تكرار هاد الشكل من المحتوى وقياس الوصول."
        : "جرّب تكتب سؤال واضح فآخر المنشور، ورد على أول 10 تعليقات فالساعة الأولى. التفاعل كيتبنى من الحوار ماشي من اللايكات.";
      var rows = '<div class="out">' +
        "مجموع التفاعل: " + inter + "\n" +
        "معدل التفاعل بالنسبة للمتابعين: " + fmt(erF) + "%\n" +
        (r ? "معدل التفاعل بالنسبة للوصول: " + fmt(erR) + "%\n" : "") +
        "المتوسط فـ" + b.label + ": من " + b.low + "% حتى " + b.great + "%\n\n" +
        "التقييم: " + verdict + "</div>";
      show("result", "<h3>النتيجة</h3>" + rows +
        '<div class="callout mint" style="margin-top:16px"><strong>شنو دير بهاد الرقم:</strong> ' + advice + "</div>" +
        '<p class="copy-note">حسبنا (لايكات + تعليقات + حفظ + مشاركات) ÷ ' + (r ? "الوصول" : "المتابعين") + ". إلا عطيتي الوصول، الحساب كيكون أدق بزاف.</p>");
    });
  }

  /* ---------- 13. أفضل وقت للنشر ---------- */
  var SLOTS = {
    youtube: [["14:00", "16:00", "الجمهور كيتصفح بعد الغدا"], ["19:00", "22:00", "الوقت الأقوى للمشاهدة الطويلة"], ["09:00", "11:00", "نهاية الأسبوع الصباح"]],
    tiktok: [["06:00", "09:00", "قبل الخدمة وقبل الدراسة"], ["12:00", "14:00", "استراحة الغدا"], ["19:00", "23:00", "الذروة اليومية"]],
    instagram: [["11:00", "13:00", "استراحة الغدا"], ["19:00", "21:00", "بعد العشاء"], ["08:00", "09:00", "الصباح الباكر"]],
    facebook: [["09:00", "11:00", "الصباح فالعمل"], ["13:00", "16:00", "بعد الغدا"], ["20:00", "22:00", "المساء"]],
    linkedin: [["08:00", "10:00", "قبل بداية العمل"], ["12:00", "13:00", "استراحة الغدا"], ["17:00", "18:00", "آخر النهار"]]
  };
  var DAYS = {
    youtube: "الخميس والجمعة والسبت",
    tiktok: "الثلاثاء والخميس والجمعة",
    instagram: "الاثنين والأربعاء والجمعة",
    facebook: "الأربعاء والخميس والجمعة",
    linkedin: "الثلاثاء والأربعاء"
  };
  function toolTime() {
    on("generate", "click", function () {
      var p = (document.getElementById("platform") || {}).value || "instagram";
      var region = (document.getElementById("region") || {}).value || "ma";
      var slots = SLOTS[p] || SLOTS.instagram;
      var regionName = { ma: "المغرب", gulf: "الخليج", egypt: "مصر", eu: "أوروبا", us: "أمريكا الشمالية" }[region] || "المغرب";
      var rows = slots.map(function (s, i) {
        return (i + 1) + ". من " + s[0] + " حتى " + s[1] + " — " + s[2];
      }).join("\n");
      var out = "المنصة: " + (BENCH[p] || {}).label + "\nالمنطقة: " + regionName + "\n\n" +
        "أحسن ثلاث نوافذ:\n" + rows + "\n\n" +
        "أحسن أيام: " + (DAYS[p] || "") + "\n\n" +
        "طريقة الاستعمال: انشر فنافذة وحدة لمدة أسبوعين، وسجّل الوصول (ماشي اللايكات) فكل مرة. من بعد بدّل النافذة وقارن.";
      show("result", '<h3>توصية مبدئية</h3><div class="out">' + esc(out) + "</div>" +
        '<div class="callout amber" style="margin-top:16px"><strong>هادي نقطة بداية ماشي جواب نهائي.</strong> أحسن وقت هو الوقت اللي كيكون فيه جمهورك أنت متصل. جوج أرقام فأدوات التحليل ديالك (Insights / Analytics) كيقولو ليك الحقيقة أكثر من أي جدول عام.</div>' +
        '<p class="copy-note">إلا كان جمهورك فأوروبا أو أمريكا، حوّل الأوقات لمنطقتهم، ماشي لمنطقتك.</p>');
    });
  }

  /* ---------- 14. قوالب الردود ---------- */
  var REPLIES = {
    مدح: {
      vdi: ["شكراً بزاف، هادشي كيشجعني نكمل 🙏", "فرحت بهذا التعليق. واش عندك شي موضوع بغيتي نتكلم عليه؟", "ميرسي ليك! شارك المنشور مع شي واحد كيحتاجو."],
      mhni: ["شكراً على المتابعة، سعيد أن المحتوى كان مفيداً.", "تقديري ليك. إلا عندك اقتراح لموضوع قادم، مرحبا بيه.", "شكراً، هاد التفاعل هو اللي كيخلي المحتوى يكبر."],
      marh: ["شكراً! نتا أول واحد كيقولها اليوم 😄", "هاد التعليق خليه فالإطار 😂 شكراً بزاف", "ميرسي! جيتي فرحتيني، غادي نزيد فهاد الاتجاه."]
    },
    سؤال: {
      vdi: ["سؤال زوين. الجواب باختصار: ... وإلا بغيتي، غادي ندير عليه فيديو كامل.", "إيه، ممكن. الخطوات هي: 1) ... 2) ... 3) ... وإلا بقا شي حاجة قول ليا.", "سؤالك مهم. غادي نجاوبك بالتفصيل هنا، وإلا حتاج الأمر نديرو موضوع بوحدو."],
      mhni: ["سؤال فمحلو. الجواب: ... وإلا بغيتي التوثيق، عندي مصدر كنقدر نشاركو معاك.", "شكراً على السؤال. باش يكون الجواب دقيق: ...", "نقطة مهمة. غادي نجاوبك فجوج جمل ونزيد التفاصيل إلا بغيتي."],
      marh: ["سؤال فمحلو 👌 باختصار: ...", "إيه سولتي على الحاجة اللي كيسول عليها الجميع 😅 الجواب: ...", "والله سؤال زوين. هاك الجواب: ..."]
    },
    انتقاد: {
      vdi: ["شكراً على الصراحة. واش تقدر توضح ليا فين بالضبط؟ بغيت نفهم قبل ما نجاوب.", "كنقبل الملاحظة. إلا كان خطأ فالمعلومات، غادي نصححو ونشكرك.", "مفهوم، وكناخد الملاحظة فالحسبان. كل رأي كيساعد."],
      mhni: ["شكراً على الملاحظة. إلا كان فيها خطأ تقني، مرحبا بالتوضيح باش نصححو.", "كنقدر النقد البنّاء. واش عندك مثال محدد باش نفهم المقصود؟", "ملاحظتك مسجلة. غادي نراجع النقطة ونجاوب بالتفصيل."],
      marh: ["ماشي كل الناس غادي تعجبهم نفس الحاجة، وهادي عادية 🙂 واش شي حاجة محددة نقدر نحسنها؟", "كناخدها كملاحظة، شكراً. وإلا عندك طريقة أحسن، وريني.", "متفقين ماشي متفاقمين 🙌 قول ليا شنو كان ناقص بالضبط."]
    },
    سبام: {
      vdi: ["غادي نحيد هاد التعليق حيت فيه رابط ماشي متعلق بالموضوع.", "هاد التعليق كيبان إعلان. كنحيدو وكنسجل الحساب.", "ما كنجاوبش على الروابط، ولكن إلا كان عندك سؤال حقيقي مرحبا بيه."],
      mhni: ["هاد التعليق خارج الموضوع، غادي يتحيد.", "كنحيد الروابط غير المتعلقة. إلا كنت مهتم فعلاً بالموضوع، كتب سؤالك بلا روابط.", "تم التبليغ على التعليق. شكراً."],
      marh: ["😂 لا شكراً على الإعلان.", "هادشي سبام، وغادي يطير.", "ما كنسوّقش هنا، ولكن مرحبا بأي سؤال حقيقي."]
    },
    تعاون: {
      vdi: ["مرحبا! صيفط ليا التفاصيل فـDM: شنو كتقترح بالضبط، والجمهور ديالك.", "شكراً على الاهتمام. كنخدم غير مع العلامات اللي عندها علاقة مباشرة بالمحتوى.", "ممكن، ولكن خاصني نعرف الميزانية والمنتج قبل ما نقرر."],
      mhni: ["شكراً على التواصل. صيفط ليا عرضاً مكتوباً فيه النطاق، المدة، والمقابل.", "مرحبا بالتعاون. كنراجع الطلبات مرة فالأسبوع، وغادي نرد عليك.", "قبل أي اتفاق، خاصني نشوف أمثلة على حملات سابقة."],
      marh: ["مرحبا 👋 صيفط التفاصيل ونديرو حديث.", "تعاون؟ ممكن، ولكن بالشفافية: المنتج خاصو يكون بجوج.", "صيفط ليا الاقتراح فـDM وغنشوف."]
    }
  };
  function toolReplies() {
    on("generate", "click", function () {
      var sc = (document.getElementById("scenario") || {}).value || "مدح";
      var tone = (document.getElementById("tone") || {}).value || "vdi";
      var set = (REPLIES[sc] || REPLIES["مدح"])[tone] || (REPLIES[sc] || REPLIES["مدح"]).vdi;
      var out = set.map(function (r, i) { return (i + 1) + ". " + r; }).join("\n\n");
      var extra = sc === "سبام"
        ? "نصيحة: فحالة السبام ما كتجاوبش باش ما تعطيش للتعليق ظهوراً. حيّد وبلّغ، وسد الباب."
        : sc === "انتقاد"
        ? "نصيحة: جاوب على الفكرة ماشي على النبرة. إلا كان النقد فيه إهانة، حيّدو بلا نقاش."
        : "نصيحة: الردود القصيرة كتخلق حوار أكثر من الردود الطويلة.";
      show("result", '<h3>3 ردود جاهزة</h3><div class="out">' + esc(out) + "</div>" +
        '<div class="copy-line"><span class="copy-note">' + sc + " · " + (tone === "vdi" ? "ودّي" : tone === "mhni" ? "مهني" : "مرح") + "</span>" +
        '<button class="btn btn-soft btn-sm" data-copy="prev" type="button">نسخ</button></div>' +
        '<div class="callout" style="margin-top:16px">' + extra + "</div>");
      bindCopy();
    });
  }

  /* ---------- 15. أفكار هاشتاغات رائجة ---------- */
  function toolTrend() {
    on("generate", "click", function () {
      var p = (document.getElementById("platform") || {}).value || "tiktok";
      var niche = val("niche");
      if (!niche) { hide("result"); return; }
      var m = new Date().getMonth();
      var season = m <= 1 ? ["#شتاء", "#عام_جديد", "#تحدي_2026", "#أهداف_2026"]
        : m <= 4 ? ["#ربيع", "#رمضان", "#عيد", "#تجديد"]
        : m <= 7 ? ["#صيف", "#عطلة", "#سفر", "#بحر"]
        : m <= 10 ? ["#العودة_للمدارس", "#خريف", "#2026", "#بداية_جديدة"]
        : ["#شتاء", "#نهاية_السنة", "#2026", "#حصاد_السنة"];
      var ever = ["#تحدي_30_يوم", "#نصيحة_اليوم", "#تعلم_كل_يوم", "#من_الصفر", "#تجربتي", "#خطوة_بخطوة"];
      var nicheTags = niche.replace(/[#،,]/g, " ").split(/\s+/).filter(Boolean).map(function (w) { return "#" + w; });
      var plat = {
        tiktok: ["#fyp", "#foryou", "#تيك_توك"],
        instagram: ["#reels", "#explore", "#انستغرام"],
        youtube: ["#shorts", "#يوتيوب"],
        facebook: ["#فيديو", "#ريلز"],
        x: ["#thread"],
        linkedin: ["#لينكدإن"]
      }[p] || [];
      var out = "هاشتاغات المجال:\n" + nicheTags.join(" ") + "\n\n" +
        "هاشتاغات موسمية (الشهر الحالي):\n" + season.join(" ") + "\n\n" +
        "هاشتاغات تفاعل:\n" + ever.join(" ") + "\n\n" +
        "هاشتاغات المنصة:\n" + plat.join(" ");
      show("result", '<h3>ثلاث طبقات من الهاشتاغات</h3><div class="out">' + esc(out) + "</div>" +
        '<div class="copy-line"><span class="copy-note">استعمل 3–5 من كل طبقة، ماشي كلشي مرة وحدة.</span>' +
        '<button class="btn btn-soft btn-sm" data-copy="prev" type="button">نسخ</button></div>' +
        '<div class="callout amber" style="margin-top:16px"><strong>التحقق واجب:</strong> الهاشتاغ الرائج كيتبدل من نهار لنهار. قبل ما تنشر، شوف صفحة الاستكشاف ولا صفحة الرائج فالمنصة ديالك وشوف واش الهاشتاغ مازال كيتستعمل.</div>');
      bindCopy();
    });
  }

  window.SM3 = { er: toolER, time: toolTime, replies: toolReplies, trend: toolTrend };
})();

/* ============================================================
   التشغيل: كل صفحة كتنادي الأداة ديالها حسب data-tool
   ============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  var t = document.body.getAttribute("data-tool") || "";
  var reg = {
    "headline-analyzer": function () { window.SM.headline(); },
    "description-generator": function () { window.SM.desc(); },
    "hashtag-generator": function () { window.SM.hashtags(); },
    "keyword-research": function () { window.SM.keywords(); },
    "character-counter": function () { window.SM.counter(); },
    "content-ideas": function () { window.SM2.ideas(); },
    "video-script": function () { window.SM2.script(); },
    "youtube-title": function () { window.SM2.yttitle(); },
    "youtube-description": function () { window.SM2.ytdesc(); },
    "instagram-bio": function () { window.SM2.igbio(); },
    "tiktok-bio": function () { window.SM2.ttbio(); },
    "engagement-rate": function () { window.SM3.er(); },
    "best-time": function () { window.SM3.time(); },
    "reply-drafts": function () { window.SM3.replies(); },
    "trending-hashtags": function () { window.SM3.trend(); }
  };
  if (reg[t]) { try { reg[t](); } catch (e) { if (window.console) console.error(e); } }
  window.SM.bindCopy();
});
