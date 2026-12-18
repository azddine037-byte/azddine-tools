/* AZDDINE AI TOOLS — every tool runs in the browser. No network calls, no AI model. */
(function () {
  var AR = (document.documentElement.lang || 'en').slice(0, 2) === 'ar';

  var T = AR ? {
    result: 'النتيجة تظهر هنا.',
    calc: 'احسب', gen: 'ولّد', conv: 'حوّل', resize: 'تصغير وتنزيل', build: 'أنشئ',
    text: 'النص', lines: 'الأسطر', title: 'العنوان', keyword: 'الكلمة المفتاحية',
    style: 'نوع التحويل', up: 'أحرف كبيرة', low: 'أحرف صغيرة', tcase: 'حالة عنوان',
    length: 'الطول (8 إلى 64)', symbols: 'إضافة رموز',
    pct: 'النسبة (%)', num: 'الرقم', price: 'السعر الأصلي', disc: 'نسبة الخصم (%)',
    revenue: 'الإيراد', cost: 'التكلفة الإجمالية',
    vatprice: 'السعر', vatrate: 'نسبة الضريبة (%)', vatmode: 'الوضع',
    add: 'إضافة الضريبة', remove: 'استخراج الضريبة',
    loanamt: 'مبلغ القرض', rate: 'الفائدة السنوية (%)', years: 'المدة (سنوات)',
    start: 'المبلغ الابتدائي', contrib: 'مساهمة سنوية',
    value: 'القيمة', convtype: 'نوع التحويل',
    dstart: 'تاريخ البداية', dend: 'تاريخ النهاية',
    file: 'اختر صورة', width: 'العرض (بكسل)', height: 'الارتفاع (بكسل)', keep: 'الحفاظ على النسبة',
    words: 'الكلمات', chars: 'الأحرف', charsns: 'بدون مسافات', sents: 'الجمل',
    minutes: 'دقيقة قراءة', wordsN: 'كلمة', profit: 'الربح', margin: 'الهامش',
    discount: 'الخصم', final: 'السعر النهائي', monthly: 'القسط الشهري', total: 'المجموع',
    vat: 'الضريبة', net: 'الصافي', fv: 'القيمة النهائية', paid: 'مجموع ما أودعته',
    days: 'يوماً', chooseboth: 'أدخل التاريخين.', choosefile: 'اختر صورة أولاً.',
    downloaded: 'تم التنزيل: ',
    u_km: 'كيلومتر إلى ميل', u_mi: 'ميل إلى كيلومتر', u_kg: 'كيلوغرام إلى رطل', u_lb: 'رطل إلى كيلوغرام',
    u_cm: 'سنتيمتر إلى إنش', u_in: 'إنش إلى سنتيمتر', u_cf: 'مئوية إلى فهرنهايت', u_fc: 'فهرنهايت إلى مئوية',
    /* content tools */
    topic: 'الموضوع', platform: 'المنصة', count: 'العدد', duration: 'مدة الفيديو (دقيقة)',
    seconds: 'مدة الفيديو (ثانية)', vtitle: 'عنوان الفيديو', seed: 'الكلمة الأساسية',
    niche: 'المجال', subject: 'الموضوع أو المنتج', headline: 'العنوان',
    followers: 'عدد المتابعين', likes: 'الإعجابات', comments: 'التعليقات', shares: 'المشاركات',
    reach: 'الوصول (اختياري)', situation: 'نوع الرسالة', tone: 'النبرة',
    thanks: 'شكر', question: 'سؤال', complaint: 'شكوى', critique: 'انتقاد',
    pro: 'مهنية', friendly: 'ودّية', short: 'مختصرة',
    niche2: 'التخصص', benefit: 'الفائدة للمتابع', cta: 'الدعوة (رابط أو طلب)', style2: 'الأسلوب',
    pickplatform: 'اختر المنصة', yt: 'يوتيوب', tt: 'تيك توك', ig: 'إنستغرام', fb: 'فيسبوك', x: 'إكس', li: 'لينكدإن',
    charsLeft: 'المتبقي', over: 'يتجاوز الحد',
    ideasLabel: 'أفكار', ideasIntro: 'عشر زوايا للمجال:',
    copyHint: 'اختر ما يناسبك وعدّله قبل النشر.'
  } : {
    result: 'Your result will appear here.', calc: 'Calculate', gen: 'Generate', conv: 'Convert',
    resize: 'Resize & download', build: 'Build', text: 'Text', lines: 'Lines', title: 'Title',
    keyword: 'Keyword', style: 'Style', up: 'UPPERCASE', low: 'lowercase', tcase: 'Title Case',
    length: 'Length (8 to 64)', symbols: 'Include symbols', pct: 'Percentage (%)', num: 'Number',
    price: 'Original price', disc: 'Discount (%)', revenue: 'Revenue', cost: 'Total cost',
    vatprice: 'Price', vatrate: 'VAT rate (%)', vatmode: 'Mode', add: 'Add VAT', remove: 'Remove VAT',
    loanamt: 'Loan amount', rate: 'Annual interest rate (%)', years: 'Term (years)',
    start: 'Starting amount', contrib: 'Yearly contribution', value: 'Value', convtype: 'Conversion',
    dstart: 'Start date', dend: 'End date', file: 'Choose image', width: 'Width (pixels)',
    height: 'Height (pixels)', keep: 'Keep aspect ratio', words: 'Words', chars: 'Characters',
    charsns: 'Without spaces', sents: 'Sentences', minutes: 'min read', wordsN: 'words',
    profit: 'Profit', margin: 'Margin', discount: 'Discount', final: 'Final price',
    monthly: 'Monthly payment', total: 'Total paid', vat: 'VAT', net: 'Net', fv: 'Future value',
    paid: 'Total contributed', days: 'day(s)', chooseboth: 'Choose both dates.',
    choosefile: 'Choose an image first.', downloaded: 'Downloaded: ',
    u_km: 'Kilometers to miles', u_mi: 'Miles to kilometers', u_kg: 'Kilograms to pounds',
    u_lb: 'Pounds to kilograms', u_cm: 'Centimeters to inches', u_in: 'Inches to centimeters',
    u_cf: 'Celsius to Fahrenheit', u_fc: 'Fahrenheit to Celsius',
    topic: 'Topic', platform: 'Platform', count: 'Count', duration: 'Duration (minutes)',
    seconds: 'Duration (seconds)', vtitle: 'Video title', seed: 'Seed keyword', niche: 'Niche',
    subject: 'Subject', headline: 'Headline', followers: 'Followers', likes: 'Likes',
    comments: 'Comments', shares: 'Shares', reach: 'Reach (optional)', situation: 'Message type',
    tone: 'Tone', thanks: 'Thanks', question: 'Question', complaint: 'Complaint', critique: 'Critique',
    pro: 'Professional', friendly: 'Friendly', short: 'Short', niche2: 'Niche',
    benefit: 'Benefit for the follower', cta: 'Call to action', style2: 'Style',
    pickplatform: 'Platform', yt: 'YouTube', tt: 'TikTok', ig: 'Instagram', fb: 'Facebook',
    x: 'X', li: 'LinkedIn', charsLeft: 'left', over: 'over the limit',
    ideasLabel: 'Ideas', ideasIntro: 'Ten angles:', copyHint: 'Pick one and edit it before publishing.'
  };

  var PLAT = null;
  var CUR = null;
  function out() { return CUR ? $('.js-result', CUR) : $('.js-result'); }
  var PLAT_LIMITS = {
    yt: [['عنوان الفيديو', 100], ['وصف الفيديو', 5000]],
    tt: [['الوصف', 2200]],
    ig: [['الوصف', 2200], ['البايو', 150]],
    fb: [['المنشور', 63206]],
    x: [['المنشور', 280]],
    li: [['المنشور', 3000], ['العنوان المهني', 220]]
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function val(id) { var e = $('#' + id); return e ? e.value : ''; }
  function num(id) { return Number(val(id)); }
  function f2(n) { return isFinite(n) ? n.toFixed(2) : '—'; }
  function field(label, id, type) {
    var t = type || 'text';
    return '<label>' + label + '<input id="' + id + '" type="' + t + '"' + (t === 'number' ? ' min="0" step="any"' : '') + '></label>';
  }
  /* No result from empty fields or impossible numbers: say what is missing instead. */
  function emptyMsg() {
    return AR ? 'أدخل كل القيم أولاً: الحاسبة لا تعطي نتيجة بخانات فارغة.'
              : 'Fill in every field first: the calculator does not guess missing values.';
  }
  function negMsg() {
    return AR ? 'القيم السالبة غير مقبولة هنا. أدخل صفراً أو رقماً أكبر.'
              : 'Negative values are not accepted here. Enter zero or a larger number.';
  }
  function need(ids, allowNeg) {
    for (var i = 0; i < ids.length; i++) {
      var raw = String(val(ids[i])).trim();
      if (raw === '' || !isFinite(Number(raw))) return emptyMsg();
      if (!allowNeg && Number(raw) < 0) return negMsg();
    }
    return '';
  }
  function junk(x) { return !/[\p{L}\p{N}]/u.test(x || ''); }
  function junkMsg() {
    return AR ? 'اكتب موضوعاً حقيقياً: حروف أو أرقام، لا رموز فقط.'
              : 'Type a real topic with letters or numbers, not just symbols.';
  }
  function area(label, id) { return '<label>' + label + '<textarea id="' + id + '"></textarea></label>'; }
  function select(label, id, opts) {
    return '<label>' + label + '<select id="' + id + '">' + opts.map(function (o) {
      return '<option value="' + o[0] + '">' + o[1] + '</option>';
    }).join('') + '</select></label>';
  }
  function platOpts() {
    return [['yt', T.yt], ['tt', T.tt], ['ig', T.ig], ['fb', T.fb], ['x', T.x], ['li', T.li]];
  }
  function mmss(sec) {
    var m = Math.floor(sec / 60), s = Math.round(sec % 60);
    return m + ':' + (s < 10 ? '0' + s : s);
  }
  function clean(s) { return (s || '').trim().replace(/\s+/g, ' '); }
  function tagify(s) { return clean(s).replace(/[\s،,.\/\\]+/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, ''); }

  var TOOLS = {
    /* ---------- general ---------- */
    words: {
      btn: T.calc, form: function () { return area(T.text, 'txt'); },
      run: function () {
        var raw = val('txt'), t = raw.trim();
        var w = t ? t.split(/\s+/).length : 0;
        return T.words + ': ' + w + '\n' + T.chars + ': ' + raw.length + '\n' + T.charsns + ': ' +
          raw.replace(/\s/g, '').length + '\n' + T.sents + ': ' + ((t.match(/[.!?]+(?=\s|$)/g) || []).length);
      }
    },
    case: {
      btn: T.conv,
      form: function () { return area(T.text, 'txt') + select(T.style, 'style', [['up', T.up], ['low', T.low], ['title', T.tcase]]); },
      run: function () {
        var t = val('txt'), s = val('style');
        if (s === 'up') return t.toUpperCase();
        if (s === 'low') return t.toLowerCase();
        return t.toLowerCase().replace(/\b\w/g, function (c) { return c.toUpperCase(); });
      }
    },
    duplicates: {
      btn: AR ? 'حذف المكرر' : 'Remove duplicates', form: function () { return area(T.lines, 'txt'); },
      run: function () {
        var seen = {}, out = [];
        val('txt').split(/\r?\n/).forEach(function (l) { if (!(l in seen)) { seen[l] = 1; out.push(l); } });
        return out.join('\n');
      }
    },
    slug: {
      btn: T.conv, form: function () { return field(T.title, 'txt'); },
      run: function () {
        return val('txt').toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
          .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
      }
    },
    reading: {
      btn: T.calc, form: function () { return area(T.text, 'txt'); },
      run: function () {
        var t = val('txt').trim();
        var w = t ? t.split(/\s+/).filter(Boolean).length : 0;
        if (!w) return AR ? 'أدخل نصاً أولاً: لا يوجد وقت قراءة لنص فارغ.' : 'Type some text first: an empty text has no reading time.';
        return w + ' ' + T.wordsN + '\n' + (AR ? 'حوالي ' : 'About ') + Math.max(1, Math.ceil(w / 200)) + ' ' + T.minutes;
      }
    },
    password: {
      btn: T.gen,
      form: function () { return field(T.length, 'len', 'number') + '<label class="check"><input id="sym" type="checkbox" checked> ' + T.symbols + '</label>'; },
      init: function () { $('#len').value = 16; },
      run: function () {
        var raw = String(val('len')).trim(), asked = raw === '' ? NaN : Number(raw);
        var len = isFinite(asked) ? Math.min(64, Math.max(8, Math.round(asked))) : 16;
        var note = '';
        if (!isFinite(asked)) {
          note = AR ? 'لم تحدد طولاً صالحاً، فاستعملنا ' + len + ' حرفاً (المدى 8 إلى 64).\n'
                    : 'No valid length was given, so we used ' + len + ' characters (range 8 to 64).\n';
        } else if (asked < 8 || asked > 64) {
          note = AR ? 'الطول المطلوب ' + asked + ' خارج المدى 8 إلى 64، فاستعملنا ' + len + '.\n'
                    : 'The requested length ' + asked + ' is outside 8 to 64, so we used ' + len + '.\n';
        }
        var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789' + ($('#sym').checked ? '!@#$%&*_-+=' : '');
        var a = new Uint32Array(len);
        crypto.getRandomValues(a);
        return note + Array.prototype.map.call(a, function (x) { return chars[x % chars.length]; }).join('');
      }
    },
    percentage: {
      btn: T.calc, form: function () { return field(T.pct, 'p', 'number') + field(T.num, 'v', 'number'); },
      run: function () {
        var e = need(['p', 'v']); if (e) return e;
        return num('p') + '% × ' + num('v') + ' = ' + f2(num('p') * num('v') / 100);
      }
    },
    discount: {
      btn: T.calc, form: function () { return field(T.price, 'p', 'number') + field(T.disc, 'd', 'number'); },
      run: function () {
        var e = need(['p', 'd']); if (e) return e;
        var p = num('p'), d = num('d');
        if (d > 100) return AR ? 'نسبة الخصم لا تتجاوز 100%: لا يوجد خصم أكبر من السعر كله.'
                               : 'A discount cannot be more than 100%: nothing costs less than zero.';
        return T.discount + ': ' + f2(p * d / 100) + '\n' + T.final + ': ' + f2(p * (1 - d / 100));
      }
    },
    profit: {
      btn: T.calc, form: function () { return field(T.revenue, 'r', 'number') + field(T.cost, 'c', 'number'); },
      run: function () {
        var e = need(['r', 'c']); if (e) return e;
        var r = num('r'), c = num('c'), p = r - c;
        return T.profit + ': ' + f2(p) + '\n' + T.margin + ': ' + (r ? f2(p / r * 100) : '0.00') + '%';
      }
    },
    vat: {
      btn: T.calc,
      form: function () { return field(T.vatprice, 'p', 'number') + field(T.vatrate, 'r', 'number') + select(T.vatmode, 'mode', [['add', T.add], ['remove', T.remove]]); },
      run: function () {
        var e = need(['p', 'r']); if (e) return e;
        var p = num('p'), r = num('r') / 100;
        if (val('mode') === 'add') return T.vat + ': ' + f2(p * r) + '\n' + T.total + ': ' + f2(p * (1 + r));
        return T.net + ': ' + f2(p / (1 + r)) + '\n' + T.vat + ': ' + f2(p - p / (1 + r));
      }
    },
    loan: {
      btn: T.calc,
      form: function () { return field(T.loanamt, 'p', 'number') + field(T.rate, 'r', 'number') + field(T.years, 'y', 'number'); },
      run: function () {
        var e = need(['p', 'r', 'y']); if (e) return e;
        var p = num('p'), r = num('r') / 1200, m = num('y') * 12;
        if (!m) return AR ? 'أدخل مدة القرض بالسنوات، أكبر من صفر.' : 'Enter a loan term in years, greater than zero.';
        var v = r ? p * r / (1 - Math.pow(1 + r, -m)) : p / m;
        return T.monthly + ': ' + f2(v) + '\n' + T.total + ': ' + f2(v * m);
      }
    },
    compound: {
      btn: T.calc,
      form: function () { return field(T.start, 'p', 'number') + field(T.rate, 'r', 'number') + field(T.years, 'y', 'number') + field(T.contrib, 'a', 'number'); },
      run: function () {
        var e = need(['p', 'r', 'y', 'a']); if (e) return e;
        var v = num('p'), r = num('r') / 100, y = Math.min(100, num('y')), a = num('a');
        for (var i = 0; i < y; i++) v = v * (1 + r) + a;
        return T.fv + ': ' + f2(v) + '\n' + T.paid + ': ' + f2(num('p') + a * y);
      }
    },
    units: {
      btn: T.conv,
      form: function () {
        return field(T.value, 'v', 'number') + select(T.convtype, 'u', [
          ['km', T.u_km], ['mi', T.u_mi], ['kg', T.u_kg], ['lb', T.u_lb],
          ['cm', T.u_cm], ['in', T.u_in], ['cf', T.u_cf], ['fc', T.u_fc]]);
      },
      init: function () {
        var u = $('#u');
        function fix() { var f = $('#v'); if (f) f.min = (u.value === 'cf' || u.value === 'fc') ? '-1000' : '0'; }
        if (u) { u.addEventListener('change', fix); fix(); }
      },
      run: function () {
        var k = val('u'), temp = (k === 'cf' || k === 'fc');
        var e = need(['v'], temp); if (e) return e;
        var v = num('v');
        var fn = {
          km: function (x) { return x * 0.621371; }, mi: function (x) { return x / 0.621371; },
          kg: function (x) { return x * 2.20462; }, lb: function (x) { return x / 2.20462; },
          cm: function (x) { return x / 2.54; }, 'in': function (x) { return x * 2.54; },
          cf: function (x) { return x * 9 / 5 + 32; }, fc: function (x) { return (x - 32) * 5 / 9; }
        };
        return fn[k](v).toFixed(4);
      }
    },
    dates: {
      btn: T.calc, form: function () { return field(T.dstart, 'a', 'date') + field(T.dend, 'b', 'date'); },
      run: function () {
        var a = new Date(val('a') + 'T00:00:00'), b = new Date(val('b') + 'T00:00:00');
        if (isNaN(a) || isNaN(b)) return T.chooseboth;
        return Math.abs(Math.round((b - a) / 86400000)) + ' ' + T.days;
      }
    },
    image: {
      btn: T.resize,
      form: function () {
        return '<label>' + T.file + '<input id="file" type="file" accept="image/*"></label>' +
          field(T.width, 'w', 'number') + field(T.height, 'h', 'number') +
          '<label class="check"><input id="keep" type="checkbox" checked> ' + T.keep + '</label>';
      },
      run: function () {
        var file = $('#file').files[0], res = out();
        if (!file) return T.choosefile;
        var im = new Image(), url = URL.createObjectURL(file);
        im.onload = function () {
          var w = Math.max(1, num('w') || im.width), h = Math.max(1, num('h') || im.height);
          if ($('#keep').checked) { var s = Math.min(w / im.width, h / im.height); w = Math.round(im.width * s); h = Math.round(im.height * s); }
          var c = document.createElement('canvas');
          c.width = w; c.height = h;
          c.getContext('2d').drawImage(im, 0, 0, w, h);
          c.toBlob(function (blob) {
            var a = document.createElement('a'), u = URL.createObjectURL(blob);
            a.href = u; a.download = 'resized-image.png'; a.click();
            URL.revokeObjectURL(u);
            res.textContent = T.downloaded + w + ' × ' + h;
          }, 'image/png');
          URL.revokeObjectURL(url);
        };
        im.src = url;
        return null;
      }
    },

    /* ---------- content ---------- */
    yttitle: {
      btn: T.gen,
      form: function () { return field(T.keyword, 'kw'); },
      run: function () {
        if (junk(val('kw'))) return junkMsg();
        var k = clean(val('kw')) || (AR ? 'موضوعك' : 'your topic');
        var f = AR ? [
          'كيف تبدأ في ' + k + ' في خمس دقائق',
          k + ': ثلاثة أخطاء تفسد كل شيء',
          'دليل ' + k + ' من الصفر',
          k + ': ما تغيّر هذا العام وما بقي',
          'أفضل طريقة لتعلّم ' + k + ' بلا معلّم',
          k + ' خطوة بخطوة للمبتدئين',
          'لماذا تفشل في ' + k + '؟ الأسباب الحقيقية',
          k + ' مقابل الطريقة القديمة: أيهما أفضل',
          'خمس أدوات تجعل ' + k + ' أسهل',
          k + ': كل ما تحتاج معرفته في عشر دقائق'
        ] : [
          'How to start ' + k + ' in five minutes',
          k + ': three mistakes that ruin everything',
          'A complete guide to ' + k,
          k + ': what changed this year',
          'The fastest way to learn ' + k,
          k + ' step by step for beginners',
          'Why you fail at ' + k,
          k + ' versus the old way',
          'Five tools that make ' + k + ' easier',
          k + ': everything you need in ten minutes'
        ];
        return f.map(function (t, i) {
          var n = t.length;
          return (i + 1) + '. ' + t + ' (' + n + (n > 60 ? (AR ? ' حرفاً — يُقطع' : ' chars — will be cut') : '') + ')';
        }).join('\n');
      }
    },
    ytdesc: {
      btn: T.build,
      form: function () { return field(T.vtitle, 'vt') + field(T.duration, 'dur', 'number'); },
      run: function () {
        if (junk(val('vt'))) return junkMsg();
        var vt = clean(val('vt')) || (AR ? 'عنوان الفيديو' : 'Your video');
        var dur = Math.max(1, Math.min(180, num('dur') || 10));
        var total = dur * 60;
        var n = Math.max(3, Math.min(6, Math.round(dur / 3) + 1));
        var chap = [], step = total / n;
        var names = AR ? ['المقدمة', 'الفكرة الأولى', 'الفكرة الثانية', 'التطبيق', 'الأخطاء', 'الخلاصة']
                       : ['Intro', 'First point', 'Second point', 'In practice', 'Mistakes', 'Wrap-up'];
        for (var i = 0; i < n; i++) chap.push(mmss(i * step) + ' ' + names[i % names.length]);
        var kw = vt.split(/\s+/).filter(function (w) { return w.length > 2; }).slice(0, 4).join('، ');
        return (AR ? 'ستجد في هذا الفيديو ' + vt + ' خطوة بخطوة، مع أمثلة عملية في كل قسم.'
                   : 'This video covers ' + vt + ' step by step, with practical examples in each section.') + '\n\n' +
          (AR ? 'الفصول:' : 'Chapters:') + '\n' + chap.join('\n') + '\n\n' +
          (AR ? 'كلمات مفتاحية: ' : 'Keywords: ') + kw + '\n\n' +
          (AR ? 'إن أفادك الفيديو، اشترك في القناة للمزيد.' : 'If this helped, subscribe for more.');
      }
    },
    script: {
      btn: T.build,
      form: function () { return field(T.topic, 'tp') + field(T.seconds, 'sec', 'number'); },
      run: function () {
        if (junk(val('tp'))) return junkMsg();
        var tp = clean(val('tp')) || (AR ? 'موضوعك' : 'your topic');
        var sec = Math.max(15, Math.min(1800, num('sec') || 60));
        var a = Math.round(sec * 0.08), b = Math.round(sec * 0.12), c = Math.round(sec * 0.60);
        var d = sec - a - b - c;
        var rows = AR ? [
          ['0:00', mmss(a), 'الخطاف', 'لماذا يجب أن يبقى المشاهد: نتيجة أو سؤال حول ' + tp],
          [mmss(a), mmss(a + b), 'المقدمة', 'ما سيحصل عليه المشاهد بالضبط ومن هذا الفيديو'],
          [mmss(a + b), mmss(a + b + c), 'الجسم', 'ثلاث نقاط عن ' + tp + '، لكل نقطة مثال واحد'],
          [mmss(a + b + c), mmss(sec), 'الخاتمة', 'خلاصة في سطر، ثم دعوة واحدة']
        ] : [
          ['0:00', mmss(a), 'Hook', 'Why the viewer should stay'],
          [mmss(a), mmss(a + b), 'Intro', 'What they will get'],
          [mmss(a + b), mmss(a + b + c), 'Body', 'Three points on ' + tp],
          [mmss(a + b + c), mmss(sec), 'Close', 'One line summary, one call to action']
        ];
        return rows.map(function (r) { return r[0] + ' — ' + r[1] + '  |  ' + r[2] + ': ' + r[3]; }).join('\n') +
          '\n\n' + (AR ? 'الكلمات المطلوبة تقريباً: ' + Math.round(sec * 2.4) + ' كلمة.' : 'Words: about ' + Math.round(sec * 2.4) + '.');
      }
    },
    hashtags: {
      btn: T.gen,
      form: function () { return field(T.topic, 'tp') + select(T.platform, 'pf', platOpts()) + field(T.count, 'n', 'number'); },
      init: function () { $('#n').value = 8; if (PLAT && $('#pf')) $('#pf').value = PLAT; },
      run: function () {
        if (junk(val('tp'))) return junkMsg();
        var tp = clean(val('tp')) || (AR ? 'موضوعك' : 'your topic');
        var n = Math.max(3, Math.min(15, num('n') || 8));
        var pf = val('pf');
        var base = tagify(tp);
        var words = tp.split(/\s+/).filter(function (w) { return w.length > 2; }).map(tagify);
        var generic = {
          ig: ['انستغرام', 'ريلز', 'اكسبلور', 'محتوى'],
          tt: ['تيك_توك', 'فوريو', 'ترند'],
          x: ['نقاش', 'تويتر'],
          fb: ['فيسبوك', 'مجتمع'],
          li: ['لينكدإن', 'مهني'],
          yt: ['يوتيوب', 'شورتس']
        }[pf] || [];
        var list = ['#' + base, '#' + base + '_نصائح', '#' + base + '_للمبتدئين']
          .concat(words.map(function (w) { return '#' + w; }))
          .concat(generic.map(function (g) { return '#' + g; }));
        var seen = {}, out = [];
        list.forEach(function (t) { if (!seen[t]) { seen[t] = 1; out.push(t); } });
        return out.slice(0, n).join(' ') + '\n\n' + T.copyHint;
      }
    },
    trend: {
      btn: T.gen,
      form: function () { return field(T.topic, 'tp'); },
      run: function () {
        if (junk(val('tp'))) return junkMsg();
        var tp = clean(val('tp')) || (AR ? 'موضوعك' : 'your topic');
        var base = tagify(tp), w = tp.split(/\s+/)[0] || base;
        var L = AR ? [
          ['واسعة', ['#' + w, '#محتوى', '#عربي']],
          ['متخصصة', ['#' + base, '#' + base + '_نصائح', '#' + base + '_للمبتدئين']],
          ['محلية', ['#' + base + '_المغرب', '#المغرب', '#الدار_البيضاء']]
        ] : [
          ['Broad', ['#' + w, '#content']],
          ['Niche', ['#' + base, '#' + base + '_tips']],
          ['Local', ['#' + base + '_local']]
        ];
        return L.map(function (r) { return r[0] + ': ' + r[1].join(' '); }).join('\n\n') + '\n\n' +
          (AR ? 'تحقّق من كل هاشتاغ في صفحته: إن كانت آخر منشوراته من اليوم فهو حي.' : 'Check each tag on its own page before using it.');
      }
    },
    keywords: {
      btn: T.gen,
      form: function () { return field(T.seed, 'sd'); },
      run: function () {
        if (junk(val('sd'))) return junkMsg();
        var k = clean(val('sd')) || (AR ? 'موضوعك' : 'your topic');
        var rows = AR ? [
          ['تعلّم', ['كيف أبدأ في ' + k, 'كيف أتعلّم ' + k + ' من الصفر', 'أساسيات ' + k + ' للمبتدئين']],
          ['مقارنة', ['الفرق بين ' + k + ' والبديل', 'أفضل طريقة لـ' + k, 'أيهما أفضل في ' + k]],
          ['مشكلة', ['لماذا لا يعمل ' + k, 'أخطاء شائعة في ' + k, 'حل مشكلة ' + k]],
          ['شراء', ['أفضل أداة لـ' + k, 'سعر ' + k, 'هل يستحق ' + k + ' الشراء']]
        ] : [['Learn', ['how to start ' + k, k + ' for beginners']],
              ['Compare', ['best ' + k, 'which ' + k + ' is better']],
              ['Problem', ['why ' + k + ' fails', k + ' mistakes']],
              ['Buy', ['best tool for ' + k, k + ' price']]];
        return rows.map(function (r) { return r[0] + ':\n  - ' + r[1].join('\n  - '); }).join('\n\n');
      }
    },
    ideas: {
      btn: T.gen,
      form: function () { return field(T.niche, 'nc'); },
      run: function () {
        if (junk(val('nc'))) return junkMsg();
        var k = clean(val('nc')) || (AR ? 'مجالك' : 'your niche');
        var f = AR ? [
          ['تعليمي', 'خطوات ' + k + ' من البداية إلى النتيجة'],
          ['تجربة', 'ما تعلّمته بعد شهر من ' + k],
          ['قائمة', 'خمس أدوات لـ' + k],
          ['مقارنة', k + ': الطريقة القديمة مقابل الجديدة'],
          ['خطأ شائع', 'ثلاثة أخطاء في ' + k + ' يرتكبها المبتدئون'],
          ['سؤال', 'ما أصعب شيء في ' + k + '؟'],
          ['كواليس', 'كيف أحضّر ' + k + ' قبل النشر'],
          ['قبل وبعد', k + ': مثال واحد بالتفصيل'],
          ['دحض', 'ما لا يصح قوله عن ' + k],
          ['تحدٍّ', 'سبعة أيام من ' + k + ': النتيجة']
        ] : [['Guide', k + ' step by step'], ['Story', 'What I learned about ' + k],
              ['List', 'Five tools for ' + k], ['Compare', k + ' then versus now'],
              ['Mistake', 'Three beginner mistakes in ' + k], ['Question', 'What is hardest about ' + k + '?'],
              ['Behind', 'How I prepare ' + k], ['Case', 'One ' + k + ' example in detail'],
              ['Myth', 'What is wrong about ' + k], ['Challenge', 'Seven days of ' + k]];
        return T.ideasIntro + '\n' + f.map(function (x, i) { return (i + 1) + '. [' + x[0] + '] ' + x[1]; }).join('\n');
      }
    },
    descgen: {
      btn: T.gen,
      form: function () { return field(T.subject, 'sb'); },
      run: function () {
        if (junk(val('sb'))) return junkMsg();
        var s = clean(val('sb')) || (AR ? 'موضوعك' : 'your subject');
        if (!AR) {
          return '1) ' + s + ' in one line.\n\n2) ' + s + ' explained in three lines, with who it is for and what it solves.\n\n3) Full version: what ' + s + ' includes, who it suits, and one next step.';
        }
        var one = s + ': ما تحتاج معرفته في سطر واحد.';
        var two = 'لمن هذا؟\n' + s + ' موجه لمن يبدأ من الصفر ويريد نتيجة واضحة بلا تعقيد.\nما الذي ستحصل عليه: خطوات مرتبة، وأمثلة، وأخطاء تتجنبها.';
        var full = 'عن ' + s + '\n\n' + s + ' موضوع يتكرر السؤال عنه، وأغلب الأجوبة إما عامة أو طويلة بلا فائدة. هذه الصفحة تعطيك الجواب مرتباً.\n\nما تجده هنا:\n- شرح مباشر في أول فقرة.\n- خطوات قابلة للتنفيذ اليوم.\n- أخطاء شائعة وكيف تتجنبها.\n\nابدأ من الخطوة الأولى، ولا تحاول تطبيق كل شيء في يوم واحد.';
        return one + '  (' + one.length + ')\n\n' + two + '  (' + two.length + ')\n\n' + full + '  (' + full.length + ')';
      }
    },
    headline: {
      btn: T.calc,
      form: function () { return field(T.headline, 'hl'); },
      run: function () {
        var h = clean(val('hl'));
        if (!h) return AR ? 'اكتب عنواناً أولاً.' : 'Type a headline first.';
        if (junk(h)) return junkMsg();
        var len = h.length, score = 0, notes = [];
        score += len <= 60 ? 25 : (len <= 80 ? 12 : 0);
        notes.push((AR ? 'الطول: ' : 'Length: ') + len + ' ' + (len <= 60 ? (AR ? '(مناسب)' : '(good)') : (AR ? '(طويل، يُقطع)' : '(long, will be cut)')));
        var hasNum = /\d|[٠-٩]/.test(h);
        if (hasNum) score += 25;
        notes.push(AR ? (hasNum ? 'فيه رقم أو مدة محددة: نعم' : 'فيه رقم أو مدة محددة: لا') : (hasNum ? 'Concrete number: yes' : 'Concrete number: no'));
        var power = ['كيف', 'دليل', 'أفضل', 'خطأ', 'أخطاء', 'خطوات', 'لماذا', 'مقارنة', 'بلا', 'من الصفر', 'سريع'];
        var found = power.filter(function (w) { return h.indexOf(w) !== -1; });
        if (found.length) score += 25;
        notes.push((AR ? 'كلمات محركة: ' : 'Power words: ') + (found.length ? found.join('، ') : (AR ? 'لا شيء' : 'none')));
        var vague = ['بعض', 'أشياء', 'مواضيع', 'حديث', 'جديد', 'مهم'];
        var bad = vague.filter(function (w) { return h.indexOf(w) !== -1; });
        if (!bad.length) score += 25;
        notes.push((AR ? 'كلمات عامة: ' : 'Vague words: ') + (bad.length ? bad.join('، ') : (AR ? 'لا شيء' : 'none')));
        return (AR ? 'الدرجة: ' : 'Score: ') + score + '/100\n' + notes.join('\n');
      }
    },
    charcount: {
      btn: T.calc,
      form: function () { return area(T.text, 'txt'); },
      run: function () {
        var t = val('txt'), n = t.length;
        var lim = PLAT ? PLAT_LIMITS[PLAT] : [['X', 280], ['Instagram', 2200], ['Facebook', 63206], ['TikTok', 2200], ['YouTube title', 100], ['YouTube description', 5000], ['LinkedIn', 3000]];
        var names = AR ? { 'X': 'إكس', 'Instagram': 'إنستغرام', 'Facebook': 'فيسبوك', 'TikTok': 'تيك توك', 'YouTube title': 'عنوان يوتيوب', 'YouTube description': 'وصف يوتيوب', 'LinkedIn': 'لينكدإن' } : {};
        var out = [(AR ? 'الأحرف: ' : 'Characters: ') + n, (AR ? 'بدون مسافات: ' : 'Without spaces: ') + t.replace(/\s/g, '').length, ''];
        lim.forEach(function (x) {
          var left = x[1] - n;
          out.push((names[x[0]] || x[0]) + ': ' + (left >= 0 ? left + ' ' + T.charsLeft : Math.abs(left) + ' ' + T.over));
        });
        return out.join('\n');
      }
    },
    er: {
      btn: T.calc,
      form: function () {
        return field(T.followers, 'f', 'number') + field(T.likes, 'l', 'number') + field(T.comments, 'c', 'number') +
          field(T.shares, 's', 'number') + field(T.reach, 'r', 'number');
      },
      run: function () {
        var e = need(['f', 'l', 'c', 's']); if (e) return e;
        var f = num('f'), l = num('l'), c = num('c'), s = num('s'), r = num('r');
        var tot = l + c + s;
        var lines = [(AR ? 'التفاعلات: ' : 'Interactions: ') + tot];
        if (f <= 0) {
          lines.push(AR ? 'من المتابعين: لم تُحسب. عدد المتابعين صفر، والنسبة منه بلا معنى؛ أدخل العدد الحقيقي.'
                        : 'By followers: not calculated. With zero followers the rate means nothing; enter the real number.');
        } else {
          var byF = tot / f * 100;
          lines.push((AR ? 'من المتابعين: ' : 'By followers: ') + f2(byF) + '%');
          if (byF > 100) lines.push(AR ? 'تحذير: النسبة فوق 100%. التفاعلات أكثر من عدد المتابعين، وهذا يحدث عادةً في حساب جديد أو فترة طويلة أو أرقام من مصادر مختلفة. تحقق من الأرقام قبل أن تنشر النسبة.'
                                       : 'Warning: this is above 100%. Interactions exceed followers, which usually means a new account, a long window, or numbers from different sources. Check the figures before quoting the rate.');
        }
        if (String(val('r')).trim() !== '') {
          if (r > 0) {
            var byR = tot / r * 100;
            lines.push((AR ? 'من الوصول: ' : 'By reach: ') + f2(byR) + '%');
            if (byR > 100) lines.push(AR ? 'تحذير: التفاعلات أكثر من الوصول، وهو غير ممكن عادةً. تأكد أن الوصول هو عدد الحسابات التي رأت المنشور.'
                                         : 'Warning: interactions exceed reach, which is normally impossible. Make sure reach is the number of accounts that saw the post.');
          } else {
            lines.push(AR ? 'من الوصول: لم تُحسب. الوصول صفر.' : 'By reach: not calculated. Reach is zero.');
          }
        }
        return lines.join('\n');
      }
    },
    besttime: {
      btn: T.gen,
      form: function () { return select(T.pickplatform, 'pf', platOpts()); },
      run: function () {
        var pf = val('pf');
        var w = {
          ig: AR ? 'صباحاً 7:00–9:00، وبعد الظهر 12:00–14:00، ومساءً 19:00–22:00' : '7–9am, 12–2pm, 7–10pm',
          fb: AR ? 'صباحاً 8:00–10:00، وبعد الظهر 13:00–15:00' : '8–10am, 1–3pm',
          tt: AR ? 'مساءً 18:00–22:00، وليلاً 22:00–24:00' : '6–10pm, 10pm–midnight',
          yt: AR ? 'الوقت أقل أهمية: الفيديو يُشاهد لأسابيع، ركّز على العنوان والموضوع' : 'Timing matters less; focus on title and topic',
          x: AR ? 'صباحاً 8:00–10:00، وفي وقت الأخبار' : '8–10am and news hours',
          li: AR ? 'صباح أيام العمل، الثلاثاء إلى الخميس 8:00–10:00' : 'Weekday mornings, Tue–Thu 8–10am'
        }[pf];
        return w + '\n\n' + (AR ? 'هذه نقطة بداية لا وصفة: انشر في نافذة واحدة أربعة أسابيع، ثم غيّر الوقت وحده وقارن متوسط الوصول.'
                                   : 'A starting point: publish in one window for four weeks, then change only the time and compare average reach.');
      }
    },
    replies: {
      btn: T.gen,
      form: function () {
        return select(T.situation, 'si', [['thanks', T.thanks], ['question', T.question], ['complaint', T.complaint], ['critique', T.critique]]) +
          select(T.tone, 'tn', [['pro', T.pro], ['friendly', T.friendly], ['short', T.short]]);
      },
      run: function () {
        var si = val('si'), tn = val('tn');
        var bank = {
          thanks: [AR ? 'شكراً لك، يسعدني أن المحتوى أفادك.' : 'Thank you, glad it helped.',
                   AR ? 'شكراً على كلامك، وسأواصل على هذا المستوى.' : 'Thanks, more coming.',
                   AR ? 'ممتن لمرورك، وإن كان لديك سؤال فأنا هنا.' : 'Appreciate it — ask anything.'],
          question: [AR ? 'سؤال جيد. الجواب المختصر: نعم، وهذا التفصيل: …' : 'Good question. Short answer: yes — details: …',
                     AR ? 'أفهم سؤالك. لأجل الدقة أحتاج معلومة واحدة: …' : 'To answer precisely I need one detail: …',
                     AR ? 'أجبته في هذا الفيديو عند الدقيقة … وإن بقي شيء فأخبرني.' : 'Covered in the video at … tell me if it is still unclear.'],
          complaint: [AR ? 'هذا خطأ منا، ونعتذر. أرسل لنا التفاصيل في رسالة خاصة ونعالجه اليوم.' : 'That is our mistake, sorry. Send details by DM and we will fix it today.',
                      AR ? 'أفهم انزعاجك، ومحقّ فيه. أحتاج رقم الطلب لأتحقق الآن.' : 'I understand, and you are right. I need the order number.',
                      AR ? 'شكراً لأنك أخبرتنا. عالجنا المشكلة، وأخبرني إن تكررت.' : 'Thanks for telling us. Fixed — tell me if it happens again.'],
          critique: [AR ? 'وجهة نظرك مفهومة، وأتفق أن الجزء … كان يمكن أن يكون أوضح.' : 'Fair point — that part could have been clearer.',
                     AR ? 'أختلف معك في … وأسبابي أن …، وأحب أن أسمع رأيك.' : 'I see it differently because …, happy to hear your view.',
                     AR ? 'ملاحظة مفيدة، وسآخذها في الحساب في المحتوى القادم.' : 'Useful note, I will apply it next time.']
        }[si];
        var tail = tn === 'short' ? '' : (tn === 'friendly' ? (AR ? ' 🙌' : ' 🙌') : (AR ? '\n\nمع التحية، فريق الموقع.' : '\n\nBest regards.'));
        return bank.map(function (x, i) { return (i + 1) + '. ' + x + tail; }).join('\n\n');
      }
    },
    igbio: {
      btn: T.gen,
      form: function () { return field(T.niche2, 'nc') + field(T.benefit, 'bn') + field(T.cta, 'ct'); },
      run: function () {
        if (junk(val('nc'))) return junkMsg();
        var nc = clean(val('nc')) || (AR ? 'تخصصك' : 'your niche');
        var bn = clean(val('bn')) || (AR ? 'فائدة واضحة' : 'a clear benefit');
        var ct = clean(val('ct')) || (AR ? 'الرابط في الوصف' : 'link below');
        var list = [
          nc + ' | ' + bn + ' | ' + ct,
          nc + '\n' + bn + '\n' + ct,
          nc + ' — ' + bn,
          (AR ? 'أعلّمك ' : 'I teach ') + nc + ' | ' + bn,
          nc + ' | ' + ct
        ];
        return list.map(function (b, i) { return (i + 1) + '. ' + b + '  (' + b.replace(/\n/g, ' ').length + ')'; }).join('\n\n');
      }
    },
    ttbio: {
      btn: T.gen,
      form: function () { return field(T.niche2, 'nc') + select(T.style2, 'st', [['direct', AR ? 'مباشر' : 'Direct'], ['warm', AR ? 'ودود' : 'Warm'], ['question', AR ? 'سؤال' : 'Question']]); },
      run: function () {
        if (junk(val('nc'))) return junkMsg();
        var nc = clean(val('nc')) || (AR ? 'تخصصك' : 'your niche');
        var st = val('st');
        var list = {
          direct: [nc + ' | كل يوم جديد', nc + ' بلا تعقيد', nc + ': خطوة كل يوم'],
          warm: [nc + ' بحب | اسألني أي شيء', nc + ' معك خطوة بخطوة', 'هنا نتعلّم ' + nc + ' معاً'],
          question: ['هل تريد إتقان ' + nc + '؟', nc + ': من أين تبدأ؟', 'ما أصعب شيء في ' + nc + '؟']
        }[st];
        return list.map(function (b, i) { return (i + 1) + '. ' + b + '  (' + b.length + ')'; }).join('\n\n');
      }
    },
    thumbidea: {
      btn: T.gen,
      form: function () { return field(T.topic, 'tp'); },
      run: function () {
        if (junk(val('tp'))) return junkMsg();
        var tp = clean(val('tp')) || (AR ? 'موضوعك' : 'your topic');
        var f = AR ? [
          ['قبل / بعد', 'نصف الشاشة خام ونصفها بعد المعالجة', '«الفرق واضح»', 'محايد، بلا ابتسامة'],
          ['وجه قريب', 'الوجه يملأ ثلث الصورة، والعين في الثلث الأعلى', '«ثلاثة أخطاء»', 'قلق خفيف'],
          ['رقم كبير', 'رقم ضخم في الوسط وخلفية داكنة', '«7 إعدادات»', 'بلا وجه'],
          ['مقارنة', 'شيئان متقابلان وسهم بينهما', '«أيهما أفضل؟»', 'حياد'],
          ['لقطة شاشة', 'واجهة حقيقية مع دائرة حمراء على الموضع المهم', '«هنا المشكلة»', 'بلا وجه'],
          ['أيقونة بسيطة', 'أيقونة واحدة كبيرة وخلفية بلون واحد', 'كلمة واحدة', 'بلا وجه']
        ] : [
          ['Before / after', 'Split screen, raw on one side', '"Clear difference"', 'Neutral'],
          ['Close face', 'Face fills a third of the frame', '"Three mistakes"', 'Slight worry'],
          ['Big number', 'One huge number on a dark background', '"7 settings"', 'No face'],
          ['Comparison', 'Two subjects, one arrow between them', '"Which is better?"', 'Neutral'],
          ['Screenshot', 'Real interface with the key spot circled', '"Here it is"', 'No face'],
          ['Simple icon', 'One large icon, single background colour', 'One word', 'No face']
        ];
        return (AR ? 'أفكار لموضوع: ' : 'Ideas for: ') + tp + '\n\n' + f.map(function (x, i) {
          return (i + 1) + '. ' + x[0] + '\n   ' + (AR ? 'التكوين: ' : 'Layout: ') + x[1] +
            '\n   ' + (AR ? 'النص: ' : 'Text: ') + x[2] + '\n   ' + (AR ? 'التعبير: ' : 'Expression: ') + x[3];
        }).join('\n\n');
      }
    }
  };

  function render(container, id, platform) {
    PLAT = platform || null;
    CUR = container;
    var t = TOOLS[id];
    if (!t) { container.innerHTML = '<p class="hint">—</p>'; return; }
    container.innerHTML = '<div class="form">' + t.form() +
      '<button class="btn btn-primary js-run" type="button">' + t.btn + '</button>' +
      '<div class="result js-result" aria-live="polite">' + T.result + '</div></div>';
    if (t.init) t.init();
    $('.js-run', container).addEventListener('click', function () {
      var out = t.run();
      if (out !== null && out !== undefined) $('.js-result', container).textContent = out;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
    var menu = $('#menu'), nav = $('#nav');
    if (menu && nav) menu.addEventListener('click', function () { nav.classList.toggle('open'); });

    Array.prototype.forEach.call(document.querySelectorAll('[data-tool-page]'), function (box) {
      render(box, box.getAttribute('data-tool-page'), box.getAttribute('data-platform'));
    });

    var grid = $('#grid');
    if (grid) {
      var cat = 'all', search = $('#search');
      function filter() {
        var q = (search && search.value.toLowerCase()) || '';
        Array.prototype.forEach.call(grid.querySelectorAll('article'), function (c) {
          var show = (cat === 'all' || c.dataset.cat === cat) && c.dataset.name.indexOf(q) !== -1;
          c.style.display = show ? '' : 'none';
        });
      }
      if (search) search.addEventListener('input', filter);
      Array.prototype.forEach.call(document.querySelectorAll('.filters button'), function (b) {
        b.addEventListener('click', function () {
          Array.prototype.forEach.call(document.querySelectorAll('.filters button'), function (x) { x.classList.remove('active'); });
          b.classList.add('active'); cat = b.dataset.filter; filter();
        });
      });
    }
  });
})();
