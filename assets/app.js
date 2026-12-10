/* AZDDINE TOOLS - tool logic, bilingual, runs entirely in the browser */
(function () {
  var LANG = (document.documentElement.lang || 'en').slice(0, 2) === 'ar' ? 'ar' : 'en';
  var AR = LANG === 'ar';

  var T = AR ? {
    result: 'النتيجة كتظهر هنا.',
    calc: 'احسب', gen: 'ولّد', conv: 'حوّل', go: 'شغّل', resize: 'صغّر وحمّل',
    text: 'النص', lines: 'الأسطر', title: 'العنوان',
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
    downloaded: 'تم التحميل: ',
    u_km: 'كيلومتر إلى ميل', u_mi: 'ميل إلى كيلومتر', u_kg: 'كيلوغرام إلى رطل', u_lb: 'رطل إلى كيلوغرام',
    u_cm: 'سنتمتر إلى إنش', u_in: 'إنش إلى سنتمتر', u_cf: 'مئوية إلى فهرنهايت', u_fc: 'فهرنهايت إلى مئوية'
  } : {
    result: 'Your result will appear here.',
    calc: 'Calculate', gen: 'Generate', conv: 'Convert', go: 'Run', resize: 'Resize & download',
    text: 'Text', lines: 'Lines', title: 'Title',
    style: 'Style', up: 'UPPERCASE', low: 'lowercase', tcase: 'Title Case',
    length: 'Length (8 to 64)', symbols: 'Include symbols',
    pct: 'Percentage (%)', num: 'Number', price: 'Original price', disc: 'Discount (%)',
    revenue: 'Revenue', cost: 'Total cost',
    vatprice: 'Price', vatrate: 'VAT rate (%)', vatmode: 'Mode',
    add: 'Add VAT', remove: 'Remove VAT',
    loanamt: 'Loan amount', rate: 'Annual interest rate (%)', years: 'Term (years)',
    start: 'Starting amount', contrib: 'Yearly contribution',
    value: 'Value', convtype: 'Conversion',
    dstart: 'Start date', dend: 'End date',
    file: 'Choose image', width: 'Width (pixels)', height: 'Height (pixels)', keep: 'Keep aspect ratio',
    words: 'Words', chars: 'Characters', charsns: 'Without spaces', sents: 'Sentences',
    minutes: 'min read', wordsN: 'words', profit: 'Profit', margin: 'Margin',
    discount: 'Discount', final: 'Final price', monthly: 'Monthly payment', total: 'Total paid',
    vat: 'VAT', net: 'Net', fv: 'Future value', paid: 'Total contributed',
    days: 'day(s)', chooseboth: 'Choose both dates.', choosefile: 'Choose an image first.',
    downloaded: 'Downloaded: ',
    u_km: 'Kilometers to miles', u_mi: 'Miles to kilometers', u_kg: 'Kilograms to pounds', u_lb: 'Pounds to kilograms',
    u_cm: 'Centimeters to inches', u_in: 'Inches to centimeters', u_cf: 'Celsius to Fahrenheit', u_fc: 'Fahrenheit to Celsius'
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function val(id) { return $('#' + id).value; }
  function num(id) { return Number(val(id)); }
  function f2(n) { return isFinite(n) ? n.toFixed(2) : '—'; }
  function field(label, id, type) { return '<label>' + label + '<input id="' + id + '" type="' + (type || 'text') + '"></label>'; }
  function area(label, id) { return '<label>' + label + '<textarea id="' + id + '"></textarea></label>'; }
  function select(label, id, opts) {
    return '<label>' + label + '<select id="' + id + '">' + opts.map(function (o) {
      return '<option value="' + o[0] + '">' + o[1] + '</option>';
    }).join('') + '</select></label>';
  }

  var TOOLS = {
    words: {
      btn: T.calc,
      form: function () { return area(T.text, 'txt'); },
      run: function () {
        var raw = val('txt'), t = raw.trim();
        var w = t ? t.split(/\s+/).length : 0;
        return T.words + ': ' + w + '\n' + T.chars + ': ' + raw.length + '\n' + T.charsns + ': ' +
          raw.replace(/\s/g, '').length + '\n' + T.sents + ': ' + ((t.match(/[.!?]+(?=\s|$)/g) || []).length);
      }
    },
    case: {
      btn: T.conv,
      form: function () {
        return area(T.text, 'txt') + select(T.style, 'style', [['up', T.up], ['low', T.low], ['title', T.tcase]]);
      },
      run: function () {
        var t = val('txt'), s = val('style');
        if (s === 'up') return t.toUpperCase();
        if (s === 'low') return t.toLowerCase();
        return t.toLowerCase().replace(/\b\w/g, function (c) { return c.toUpperCase(); });
      }
    },
    duplicates: {
      btn: AR ? 'احذف المكرر' : 'Remove duplicates',
      form: function () { return area(T.lines, 'txt'); },
      run: function () {
        var seen = {}, out = [];
        val('txt').split(/\r?\n/).forEach(function (l) { if (!(l in seen)) { seen[l] = 1; out.push(l); } });
        return out.join('\n');
      }
    },
    slug: {
      btn: T.conv,
      form: function () { return field(T.title, 'txt'); },
      run: function () {
        return val('txt').toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
          .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
      }
    },
    reading: {
      btn: T.calc,
      form: function () { return area(T.text, 'txt'); },
      run: function () {
        var w = val('txt').trim().split(/\s+/).filter(Boolean).length;
        return w + ' ' + T.wordsN + '\n' + (AR ? 'حوالي ' : 'About ') + Math.max(1, Math.ceil(w / 200)) + ' ' + T.minutes;
      }
    },
    password: {
      btn: T.gen,
      form: function () {
        return field(T.length, 'len', 'number') + '<label class="check"><input id="sym" type="checkbox" checked> ' + T.symbols + '</label>';
      },
      init: function () { $('#len').value = 16; },
      run: function () {
        var len = Math.min(64, Math.max(8, num('len') || 16));
        var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789' + ($('#sym').checked ? '!@#$%&*_-+=' : '');
        var a = new Uint32Array(len);
        crypto.getRandomValues(a);
        return Array.prototype.map.call(a, function (x) { return chars[x % chars.length]; }).join('');
      }
    },
    percentage: {
      btn: T.calc,
      form: function () { return field(T.pct, 'p', 'number') + field(T.num, 'v', 'number'); },
      run: function () { return num('p') + '% × ' + num('v') + ' = ' + f2(num('p') * num('v') / 100); }
    },
    discount: {
      btn: T.calc,
      form: function () { return field(T.price, 'p', 'number') + field(T.disc, 'd', 'number'); },
      run: function () {
        var p = num('p'), d = num('d');
        return T.discount + ': ' + f2(p * d / 100) + '\n' + T.final + ': ' + f2(p * (1 - d / 100));
      }
    },
    profit: {
      btn: T.calc,
      form: function () { return field(T.revenue, 'r', 'number') + field(T.cost, 'c', 'number'); },
      run: function () {
        var r = num('r'), c = num('c'), p = r - c;
        return T.profit + ': ' + f2(p) + '\n' + T.margin + ': ' + (r ? f2(p / r * 100) : '0.00') + '%';
      }
    },
    vat: {
      btn: T.calc,
      form: function () {
        return field(T.vatprice, 'p', 'number') + field(T.vatrate, 'r', 'number') +
          select(T.vatmode, 'mode', [['add', T.add], ['remove', T.remove]]);
      },
      run: function () {
        var p = num('p'), r = num('r') / 100;
        if (val('mode') === 'add') return T.vat + ': ' + f2(p * r) + '\n' + T.total + ': ' + f2(p * (1 + r));
        return T.net + ': ' + f2(p / (1 + r)) + '\n' + T.vat + ': ' + f2(p - p / (1 + r));
      }
    },
    loan: {
      btn: T.calc,
      form: function () { return field(T.loanamt, 'p', 'number') + field(T.rate, 'r', 'number') + field(T.years, 'y', 'number'); },
      run: function () {
        var p = num('p'), r = num('r') / 1200, m = num('y') * 12;
        if (!m) return '—';
        var v = r ? p * r / (1 - Math.pow(1 + r, -m)) : p / m;
        return T.monthly + ': ' + f2(v) + '\n' + T.total + ': ' + f2(v * m);
      }
    },
    compound: {
      btn: T.calc,
      form: function () {
        return field(T.start, 'p', 'number') + field(T.rate, 'r', 'number') +
          field(T.years, 'y', 'number') + field(T.contrib, 'a', 'number');
      },
      run: function () {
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
      run: function () {
        var v = num('v'), k = val('u');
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
      btn: T.calc,
      form: function () { return field(T.dstart, 'a', 'date') + field(T.dend, 'b', 'date'); },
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
        var file = $('#file').files[0], res = $('#result');
        if (!file) return T.choosefile;
        var im = new Image(), url = URL.createObjectURL(file);
        im.onload = function () {
          var w = Math.max(1, num('w') || im.width), h = Math.max(1, num('h') || im.height);
          if ($('#keep').checked) {
            var s = Math.min(w / im.width, h / im.height);
            w = Math.round(im.width * s); h = Math.round(im.height * s);
          }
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
    }
  };

  function render(container, id) {
    var t = TOOLS[id];
    if (!t) return;
    container.innerHTML = '<div class="form">' + t.form() +
      '<button id="run" type="button">' + t.btn + '</button>' +
      '<div class="result" id="result" aria-live="polite">' + T.result + '</div></div>';
    if (t.init) t.init();
    $('#run', container).addEventListener('click', function () {
      var out = t.run();
      if (out !== null && out !== undefined) $('#result', container).textContent = out;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
    var menu = $('#menu'), nav = $('#nav');
    if (menu && nav) menu.addEventListener('click', function () { nav.classList.toggle('open'); });

    var box = document.querySelector('[data-tool-page]');
    if (box) render(box, box.getAttribute('data-tool-page'));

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
