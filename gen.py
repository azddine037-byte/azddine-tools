# -*- coding: utf-8 -*-
"""Generate AZDDINE AI TOOLS: Arabic-first static site, 30 tools, 18 guides, English mirror.

Environment:
  BASE         site origin+path used in canonical/hreflang/sitemap (no trailing slash)
  CANON_CLEAN  "1" -> canonical URLs without .html (Vercel cleanUrls), "0" -> keep .html
"""
import os, re, json, html
from data_a import TOOLS_A
from data_b import TOOLS_B
from data_c import TOOLS_C
from data_d import TOOLS_D
from data_e import TOOLS_E
from limits import LIMITS
from data_faq import FAQ
from guides_a import GUIDES_A
from guides_b import GUIDES_B
from guides_c import GUIDES_C
from guides_d import GUIDES_D
from guides_e import GUIDES_E
from guides_f import GUIDES_F
from core import CORE
import logos

BASE = os.environ.get("BASE", "https://azddine-tools.vercel.app").rstrip("/")
CANON_CLEAN = os.environ.get("CANON_CLEAN", "1") == "1"
OUT = os.environ.get("OUT", "/tmp/site/azddine-tools")
LAST_MOD = "2026-12-11"
VERIFY = "pAV99ZoF2zuJjifKEMo0UAmSX6yXz7gntvWcQgp_ZBE"
VERIFY2 = "HjfSfieE9qyni6Vrm0CRE0kW7uZ67JsUZQASVC-BUKc"
GA = ('<script async src="https://www.googletagmanager.com/gtag/js?id=G-EHTMB01YTV"></script>'
      "<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}"
      "gtag('js',new Date());gtag('config','G-EHTMB01YTV');</script>")
CSS_V = "20261211k"

def norm_general(t):
    return {"slug": t["slug"], "id": t["id"], "cat": t["cat"], "icon": t["icon"],
            "platforms": [], "ar": t["ar"], "en": t["en"], "faq": FAQ.get(t["slug"], [])}

def norm_content(t):
    return {"slug": t["slug"], "id": t["id"], "cat": "content", "icon": t["icon"],
            "platforms": t["platforms"], "ar": t["ar"], "en": None, "faq": t["ar"].get("faq", [])}

GEN = [norm_general(t) for t in TOOLS_A + TOOLS_B]
CON = [norm_content(t) for t in TOOLS_C + TOOLS_D + TOOLS_E]
ALL = GEN + CON
BY_SLUG = {t["slug"]: t for t in ALL}
GUIDES = GUIDES_A + GUIDES_B + GUIDES_C + GUIDES_F + GUIDES_D + GUIDES_E
assert len(GEN) == 15 and len(CON) == 16 and len(GUIDES) == 19, (len(GEN), len(CON), len(GUIDES))


PLATFORMS = [
 {"key": "yt", "slug": "youtube", "name": "يوتيوب", "color": "#FF0000", "soft": "rgba(255,0,0,.14)",
  "tagline": "عناوين، ووصف، وصور مصغرة لفيديو يُشاهد إلى النهاية",
  "limits": ["عنوان الفيديو: 100 حرف", "الوصف: 5000 حرف", "ما يظهر من العنوان: نحو 60 حرفاً"],
  "inline": ["yttitle", "ytdesc", "thumbidea"],
  "cards": ["charcount", "headline", "keyword-research", "ideas", "video-script", "hashtags"]},
 {"key": "tt", "slug": "tiktok", "name": "تيك توك", "color": "#FE2C55", "soft": "rgba(254,44,85,.14)",
  "tagline": "سكربت قصير، وهاشتاغات، وبايو في ثمانين حرفاً",
  "limits": ["البايو: 80 حرفاً", "الوصف: 2200 حرف", "أول ثلاث ثوانٍ تقرر الباقي"],
  "inline": ["script", "hashtags", "ttbio"],
  "cards": ["charcount", "ideas", "thumbidea", "trend", "er"]},
 {"key": "ig", "slug": "instagram", "name": "إنستغرام", "color": "#E1306C", "soft": "rgba(225,48,108,.14)",
  "tagline": "بايو، وهاشتاغات، ووصف منشور يُقرأ كاملاً",
  "limits": ["البايو: 150 حرفاً", "الوصف: 2200 حرف", "ما يظهر قبل «المزيد»: نحو 125 حرفاً"],
  "inline": ["igbio", "hashtags", "descgen"],
  "cards": ["charcount", "ideas", "thumbidea", "er", "trend"]},
 {"key": "fb", "slug": "facebook", "name": "فيسبوك", "color": "#1877F2", "soft": "rgba(24,119,242,.14)",
  "tagline": "منشورات طويلة، وعناوين تُقرأ في التصفح",
  "limits": ["المنشور: 63206 حرفاً", "ما يظهر قبل «عرض المزيد»: نحو 480 حرفاً", "الهاشتاغ لا يضيف توزيعاً"],
  "inline": ["descgen", "headline"],
  "cards": ["charcount", "hashtags", "ideas"]},
 {"key": "x", "slug": "x", "name": "إكس", "color": "#E9F4EE", "soft": "rgba(233,244,238,.12)",
  "tagline": "مئتان وثمانون حرفاً، وعنوان يقول كل شيء",
  "limits": ["المنشور: 280 حرفاً", "الروابط تُحسب بطول ثابت", "الهاشتاغ جزء من النص لا ملحق"],
  "inline": ["charcount", "headline"],
  "cards": ["hashtags", "keyword-research", "descgen"]},
 {"key": "li", "slug": "linkedin", "name": "لينكدإن", "color": "#0A66C2", "soft": "rgba(10,102,194,.16)",
  "tagline": "عنوان مهني في 220 حرفاً، ومنشور بمقدمة واضحة",
  "limits": ["العنوان المهني: 220 حرفاً", "المنشور: 3000 حرف", "ما يظهر قبل «المزيد»: نحو 200 حرف"],
  "inline": ["descgen", "headline"],
  "cards": ["charcount", "keyword-research", "ideas"]},
]
PLAT_BY_KEY = {p["key"]: p for p in PLATFORMS}


PLAT_INTRO = {
 "yt": {"h": "كيف يعمل يوتيوب فعلاً",
  "paras": [
   "يوتيوب محرك بحث قبل أن يكون خلاصة فيديوهات: يكتب الناس ما يريدون مشاهدته، فتظهر لهم عناوين ووصف وصورة مصغرة، ويقررون في ثانية واحدة. لذلك العنوان هو أهم ما تكتبه، والوصف ليس نصاً تكميلياً بل المكان الذي يفهم منه يوتيوب موضوع الفيديو.",
   "عنوان الفيديو يقبل 100 حرف، لكن ما يظهر في نتائج البحث والخلاصة نحو 60 حرفاً، فالمعنى المهم يجب أن يأتي أولاً. والوصف يقبل 5000 حرف، وأول سطرين منه يظهران قبل زر «المزيد»، وهما ما يقرأه المشاهد قبل أن يقرر. أما الفصول فتحتاج أن تبدأ من 00:00 وأن تكون ثلاثة على الأقل، كل فصل عشر ثوانٍ أو أكثر.",
   "الترتيب الذي يعمل: ابدأ بالكلمات المفتاحية لتعرف ما يُبحث عنه فعلاً، ثم اكتب ثلاثة عناوين واختبر أطولها وأقصرها، ثم ابنِ وصفاً فيه الفصول والكلمات، وأخيراً اختر صورة مصغرة تُقرأ على شاشة صغيرة."
  ],
  "tips": [
   "العنوان الذي يَعِد بشيء لا يقدمه الفيديو يخفض وقت المشاهدة، وهو ما يقيسه يوتيوب قبل أي شيء آخر.",
   "الفصول تزيد وقت المشاهدة لأن المشاهد يجد ما يريده بدل أن يتنقل عشوائياً.",
   "الوصف الفارغ يخسر بحثاً كان يمكن أن يأتي منه.",
   "الصورة المصغرة تُقرأ في حجم صغير: ثلاثة عناصر كافية، والنص القصير أفضل من الجملة."
  ]},
 "tt": {"h": "كيف يعمل تيك توك فعلاً",
  "paras": [
   "تيك توك لا يبدأ من النص: يبدأ من الفيديو، وأول ثلاث ثوانٍ تحدد إن كان المشاهد سيبقى. الوصف يقبل 2200 حرف، لكن ما يظهر أسفل الفيديو جزء صغير منه والباقي يحتاج ضغطاً، والبايو أقصر: 80 حرفاً، وأقل منه أفضل.",
   "ما يعمل على تيك توك: وصف يشرح الفكرة في سطر، ثم ثلاثة إلى خمسة هاشتاغات دقيقة الصلة. العشرات لا تضيف توزيعاً وتشتت الموضوع، والكلمات المنطوقة والمكتوبة على الشاشة تهم أكثر من الوصف نفسه.",
   "الترتيب: اكتب السكربت أولاً (خطاف، ثم الفكرة، ثم الخاتمة)، ثم اختر البايو، ثم أضف الهاشتاغات. الوصف لا ينقذ فيديو بلا خطاف."
  ],
  "tips": [
   "الخطاف يقول النتيجة أو السؤال في أول جملة، لا يعرّف بك.",
   "البايو الواضح يقول ماذا يجد المتابع عندك، لا من أنت.",
   "هاشتاغ واحد دقيق أفضل من عشرة عامة.",
   "الوصف الطويل بلا فواصل يُقرأ ككتلة واحدة؛ اكسر الأسطر."
  ]},
 "ig": {"h": "كيف يعمل إنستغرام فعلاً",
  "paras": [
   "إنستغرام يبدأ بالصورة، لكن البايو هو ما يحوّل الزائر إلى متابع: 150 حرفاً فقط، فيها سطر واضح لما يقدمه الحساب، وإيموجي واحد يفصل السطور إن احتجت. والوصف يقبل 2200 حرف، لكن ما يظهر قبل «المزيد» نحو 125 حرفاً، فالمعنى يجب أن يكتمل قبلها.",
   "الهاشتاغات على إنستغرام ما زالت مفيدة، لكن بثلاثة إلى خمسة دقيقة الصلة، في الوصف أو في أول تعليق، لا في كتلة من ثلاثين. والنص البديل للصورة يساعد في الوصول وفي البحث داخل التطبيق.",
   "الترتيب: البايو أولاً لأن كل منشور يعيد الزائر إلى الحساب، ثم الوصف، ثم الهاشتاغات."
  ],
  "tips": [
   "سطر البايو الأول هو ما يقرأه الزائر قبل أن يضغط متابعة.",
   "الوصف الذي يبدأ بسؤال أو نتيجة يعمل أفضل من الوصف الذي يبدأ بتحية.",
   "لا تكرر كتلة الهاشتاغات نفسها في كل منشور؛ الصلة بالموضوع أهم من العدد.",
   "أول صورة في الكاروسيل هي التي تُقرأ في التصفح، فاجعلها واضحة وحدها."
  ]},
 "fb": {"h": "كيف يعمل فيسبوك فعلاً",
  "paras": [
   "فيسبوك يسمح بمنشور طويل، حتى 63206 حرفاً، لكن ما يظهر قبل «عرض المزيد» نحو 480 حرفاً، أي نحو ستة أسطر. لذلك تُكتب الفكرة والنتيجة في أول سطرين، والتفاصيل بعدها لمن يريد أن يكمل.",
   "الهاشتاغ على فيسبوك لا يضيف توزيعاً يُذكر، والمنشور الذي يعمل هو الذي يُشارَك لأنه يقول شيئاً واضحاً. وفي المجموعات تحتاج الصياغة إلى سؤال مباشر أكثر من إعلان.",
   "الترتيب: جملة أولى تُقرأ وحدها، ثم منشور يشرح، ثم الرابط في آخره لا في أوله."
  ],
  "tips": [
   "أول سطرين يقرران إن كان أحد سيضغط «عرض المزيد».",
   "منشور يطلب تفاعلاً واحداً واضحاً يعمل أفضل من منشور يطلب كل شيء.",
   "الرابط في نهاية المنشور يُفتح أكثر من الرابط في أوله.",
   "المنشور الطويل بلا فواصل يُقرأ ككتلة ويُتجاوز."
  ]},
 "x": {"h": "كيف يعمل إكس فعلاً",
  "paras": [
   "إكس مساحة ضيقة: 280 حرفاً، والروابط تُحسب بطول ثابت مهما كان طولها، والهاشتاغ جزء من النص لا ملحق به. لذلك كل كلمة تُحسب، والاختصار ليس أسلوباً بل ضرورة.",
   "السلسلة تحل ضيق المساحة، لكن أول منشور فيها يجب أن يقف وحده ويشرح لماذا يقرأ أحد الباقي. والاقتباس وإعادة النشر ينقلان الفكرة أكثر مما ينقلها الهاشتاغ.",
   "الترتيب: اكتب الفكرة في سطر واحد، ثم احسب الحروف، ثم أضف رابطاً واحداً فقط."
  ],
  "tips": [
   "280 حرفاً تشمل المسافات وعلامات الترقيم والهاشتاغ.",
   "هاشتاغ واحد أو اثنان كافٍ، وأكثر منه يبدو إزعاجاً.",
   "الرابط يستهلك جزءاً من المساحة، فاكتب ما يشرح لماذا يُفتح.",
   "المنشور الذي يمكن الرد عليه يُشارَك أكثر من المنشور الذي يُقرأ ويُنسى."
  ]},
 "li": {"h": "كيف يعمل لينكدإن فعلاً",
  "paras": [
   "لينكدإن صفحة مهنية لا خلاصة ترفيه: العنوان المهني يقبل 220 حرفاً ويظهر في البحث والاقتراحات، والمنشور يقبل 3000 حرف، وما يظهر قبل «المزيد» نحو 200 حرف.",
   "ما يعمل: عنوان مهني يقول التخصص والنتيجة لا المسمى الوظيفي فقط، ومنشور يبدأ بجملة واحدة واضحة ثم يشرح، بلا مقدمة طويلة. وضع الرابط بعد شرح الفكرة أفضل من وضعه في أول سطر.",
   "الترتيب: العنوان المهني أولاً لأنه يظهر في كل تفاعل، ثم المنشور."
  ],
  "tips": [
   "العنوان المهني ليس مسمى وظيفياً: قل ما تفعله ولمن.",
   "أول سطرين يقرران إن كان أحد سيضغط «المزيد».",
   "منشور يروي تجربة بأرقام يعمل أفضل من منشور عام.",
   "المنشورات الطويلة بلا فواصل تُقرأ أقل."
  ]},
}
for _p in PLATFORMS:
    _p.update(PLAT_INTRO[_p["key"]])

CATS = [("text", "النص", "أدوات النص"), ("calc", "الحسابات", "الحاسبات المالية"),
        ("image", "الصور", "أدوات الصور"), ("content", "المحتوى", "أدوات صناعة المحتوى")]
CAT_TITLE = {k: full for k, _, full in CATS}

L = {
 "ar": {
  "home": "/index.html", "about": "/about.html", "contact": "/contact.html",
  "privacy": "/privacy.html", "terms": "/terms.html", "guides": "/guides/index.html",
  "tools": "/tools/index.html", "dir": "rtl", "lang": "ar",
  "what": "ما تفعله الأداة", "example": "مثال محسوب", "when": "متى تستخدمها",
  "mistakes": "أخطاء شائعة", "related": "أدوات ذات صلة", "free": "أداة مجانية",
  "faq": "أسئلة متكررة", "crumbs_home": "الرئيسية", "crumbs_tools": "الأدوات",
  "open": "افتح الأداة", "inputs": "المدخلات",
  "st_words": "الكلمات", "st_chars": "الأحرف مع المسافات",
  "st_chars_ns": "الأحرف بدون مسافات", "st_sent": "الجمل",
  "guides_read": "اقرأ المقال", "guides_more": "مقالات أخرى",
  "guide_related": "أدوات مرتبطة بهذا المقال", "guides_on_tool": "مقالات تشرح هذه الأداة",
  "updated": "آخر تحديث",
  "toolnote": "تعمل هذه الأداة بالكامل داخل متصفحك: لا يُرسل ما تكتبه إلى أي خادم، ولا يوجد نموذج ذكاء اصطناعي داخلها. النتيجة تأتي من قواعد وقوالب واضحة.",
  "browser_only": "يعمل في المتصفح", "for_platform": "مخصصة لـ", "limits": "متى لا تكفي هذه الأداة",
 },
 "en": {
  "home": "/en/index.html", "about": "/en/about.html", "contact": "/en/contact.html",
  "privacy": "/en/privacy.html", "terms": "/en/terms.html", "guides": "/en/index.html",
  "tools": "/en/index.html", "dir": "ltr", "lang": "en",
  "what": "What this tool does", "example": "Worked example", "when": "When to use it",
  "mistakes": "Common mistakes", "related": "Related tools", "free": "Free tool",
  "faq": "FAQ", "crumbs_home": "Home", "crumbs_tools": "Tools",
  "open": "Open tool", "inputs": "Inputs",
  "st_words": "Words", "st_chars": "Characters with spaces",
  "st_chars_ns": "Characters without spaces", "st_sent": "Sentences",
  "guides_read": "Read the guide", "guides_more": "More guides",
  "guide_related": "Tools related to this guide", "guides_on_tool": "Guides about this tool",
  "updated": "Last updated",
  "toolnote": "This tool runs entirely in your browser: nothing you type is sent to a server, and there is no AI model inside it.",
  "browser_only": "Runs in the browser", "for_platform": "For", "limits": "When this tool is not enough",
 }
}

CUR = "index.html"

def esc(s): return html.escape(s, quote=False)

def url_for(lang, kind, slug=None):
    if kind == "tool": return ("/tools/" if lang == "ar" else "/en/tools/") + slug + ".html"
    if kind == "guide": return "/guides/" + slug + ".html"
    return L[lang][kind]

def rel(path):
    d = os.path.dirname(CUR) or "."
    return os.path.relpath(path.lstrip("/"), d)

def canon(path):
    p = path
    if p.endswith("/index.html"):
        p = p[:-len("index.html")]
        if CANON_CLEAN and p != "/":
            p = p.rstrip("/")
    elif CANON_CLEAN:
        p = re.sub(r"\.html$", "", p)
    if not p.startswith("/"): p = "/" + p
    if p == "/":
        return BASE + ("" if CANON_CLEAN else "/")
    return BASE + p

def head(lang, title, desc, path_ar, path_en=None, extra="", kind="website"):
    c = canon(path_ar)
    alts = f'<link rel="alternate" hreflang="ar" href="{canon(path_ar)}">'
    if path_en:
        alts += f'<link rel="alternate" hreflang="en" href="{canon(path_en)}">'
    alts += f'<link rel="alternate" hreflang="x-default" href="{canon(path_ar)}">'
    og = ('<meta property="og:type" content="' + kind + '"><meta property="og:site_name" content="AZDDINE AI TOOLS">'
          '<meta property="og:locale" content="' + ("ar_MA" if lang == "ar" else "en_US") + '">'
          f'<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}">'
          f'<meta property="og:url" content="{c}">'
          f'<meta property="og:image" content="{BASE}/assets/og.png">'
          '<meta name="twitter:card" content="summary_large_image">'
          f'<meta name="twitter:title" content="{esc(title)}"><meta name="twitter:description" content="{esc(desc)}">')
    pre = (f'<link rel="preload" href="{rel("/assets/fonts/cairo-arabic.woff2")}" as="font" type="font/woff2" crossorigin>'
           if lang == "ar" else "")
    return ("<head><meta charset=\"utf-8\">"
            f"<meta name=\"google-site-verification\" content=\"{VERIFY}\">"
            f"<meta name=\"google-site-verification\" content=\"{VERIFY2}\">"
            "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">"
            f"<title>{esc(title)}</title><meta name=\"description\" content=\"{esc(desc)}\">"
            "<meta name=\"robots\" content=\"index,follow,max-image-preview:large\">"
            f"<meta name=\"theme-color\" content=\"#07100d\"><link rel=\"canonical\" href=\"{c}\">{alts}{og}"
            f"<link rel=\"icon\" href=\"{rel('/assets/favicon.svg')}\" type=\"image/svg+xml\">"
            + pre +
            f"<link rel=\"stylesheet\" href=\"{rel('/assets/style.css')}?v={CSS_V}\">" + extra + GA + "</head>")


def longdesc(base, extra="", n=156):
    t = (base or "").strip()
    e = (extra or "").strip()
    if e and e not in t:
        t = (t + " " + e).strip()
    t = " ".join(t.split())
    if len(t) > n:
        t = t[:n].rsplit(" ", 1)[0].rstrip("،,.؛;: ") + "…"
    return t

def jsonld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False) + "</script>"

def header(lang, core):
    other = L["en" if lang == "ar" else "ar"]
    home = rel(url_for(lang, "home"))
    return (f'<header><a class="logo" href="{home}"><i>A</i> AZDDINE <b>AI TOOLS</b></a>'
            '<button id="menu" aria-label="القائمة">☰</button><nav id="nav" aria-label="التنقل الرئيسي">'
            f'<a href="{rel(url_for(lang,"tools"))}">{esc(core["nav_tools"])}</a>'
            f'<a href="{rel(url_for(lang,"guides"))}">{esc(core["nav_guides"])}</a>'
            f'<a href="{rel(url_for(lang,"about"))}">{esc(core["nav_about"])}</a>'
            f'<a href="{rel(url_for(lang,"contact"))}">{esc(core["nav_contact"])}</a>'
            f'<a class="lang" href="{rel(url_for("en" if lang=="ar" else "ar","home"))}" '
            f'hreflang="{"en" if lang=="ar" else "ar"}">{esc(core["lang_switch"])}</a>'
            '</nav></header>')

def footer(lang, core):
    note = ("موقع مستقل: ليس تابعاً لأي من المنصات المذكورة ولا معتمداً منها، والأسماء والعلامات ملك أصحابها."
            if lang == "ar" else
            "An independent site: not affiliated with or endorsed by any platform named here; marks belong to their owners.")
    return ('<footer><b>AZDDINE AI TOOLS</b>'
            f'<p>{esc(core["footer_note"])}</p>'
            f'<p class="footnote">{esc(note)}</p><div>'
            f'<a href="{rel(url_for(lang,"about"))}">{esc(core["nav_about"])}</a>'
            f'<a href="{rel(url_for(lang,"contact"))}">{esc(core["nav_contact"])}</a>'
            f'<a href="{rel(url_for(lang,"privacy"))}">{esc(core["privacy"]["h1"])}</a>'
            f'<a href="{rel(url_for(lang,"terms"))}">{esc(core["terms"]["h1"])}</a></div>'
            f'<small>© <span id="year"></span> AZDDINE AI TOOLS</small></footer>')

def page(lang, core, title, desc, path_ar, path_en, body, extra_head="", kind="website"):
    return ("<!doctype html><html lang=\"" + L[lang]["lang"] + "\" dir=\"" + L[lang]["dir"] + "\">"
            + head(lang, title, desc, path_ar, path_en, extra_head, kind)
            + "<body>" + header(lang, core) + body + footer(lang, core)
            + '<script src="' + rel("/assets/app.js") + '?v=' + CSS_V + '" defer></script></body></html>')

def write(relpath, content):
    p = os.path.join(OUT, relpath)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        f.write(content)

def word_stats(text):
    return (len(text.split()), len(text), len(re.sub(r"\s", "", text)),
            len(re.findall(r"[.!?]+(?=\s|$)", text.strip())))

def sample_block(lang, t, tl):
    d = t["ar"] if lang == "ar" else t["en"]
    if t["id"] == "words":
        w, c, cns, s = word_stats(d["sample"])
        rows = [(tl["st_words"], w), (tl["st_chars"], c), (tl["st_chars_ns"], cns), (tl["st_sent"], s)]
        table = "".join(f"<tr><th>{esc(k)}</th><td>{v}</td></tr>" for k, v in rows)
        return (f'<blockquote class="sample">{esc(d["sample"])}</blockquote>'
                f'<table class="calc"><tbody>{table}</tbody></table><p>{esc(d["example_note"])}</p>')
    if t["id"] == "reading":
        rows = "".join(f"<tr><th>{n} {esc(tl['st_words'])}</th><td>{max(1,-(-n//200))}</td></tr>" for n in (1500, 600, 120))
        return f'<table class="calc"><tbody>{rows}</tbody></table><p>{esc(d["example_note"])}</p>'
    ex = d.get("example") or d.get("example_note") or ""
    return f'<p>{esc(ex)}</p>'

def platform_marks(t, size=16):
    return "".join(logos.icon(p, size) for p in t["platforms"])

def card(t, lang):
    d = t["ar"] if lang == "ar" else t["en"]
    u = rel(url_for(lang, "tool", t["slug"]))
    plats = f'<span class="plats">{platform_marks(t)}</span>' if t["platforms"] else ""
    return (f'<article data-cat="{t["cat"]}" data-name="{esc(d["name"]).lower()}">'
            f'{plats}<span class="icon">{esc(t["icon"])}</span>'
            f'<h3><a href="{u}">{esc(d["name"])}</a></h3><p>{esc(d["desc"])}</p>'
            f'<a class="cardlink" href="{u}">{esc(L[lang]["open"])} ←</a></article>')

def home_page(lang, core):
    h = core["home"]
    stats = "".join(f'<div><b>{esc(a)}</b><span>{esc(b)}</span></div>' for a, b in h["stats"])
    if lang == "ar":
        pcards = "".join(
            f'<a class="pcard" href="{rel("/platforms/%s.html" % p["slug"])}" '
            f'style="--pf:{p["color"]};--pf-soft:{p["soft"]}">'
            f'<span class="pmark">{logos.icon(p["key"], 42)}</span>'
            f'<h3>{esc(p["name"])}</h3><p>{esc(p["tagline"])}</p>'
            f'<span class="pcount">{len(set(p["inline"] + p["cards"]))} أدوات ←</span></a>'
            for p in PLATFORMS)
        platforms_block = ('<section class="section tight" id="platforms"><div class="head"><div>'
                           '<span class="eyebrow">PLATFORMS</span><h2>اختر المنصة التي تعمل عليها</h2>'
                           '<p class="phint">لكل منصة أدواتها وحدودها: أحرف العنوان، والوصف، والبايو. '
                           'ادخل من المنصة لتجد أدواتها.</p></div></div>'
                           f'<div class="platforms">{pcards}</div>'
                           f'<p class="alltools"><a href="{rel(url_for("ar","tools"))}">كل الأدوات ←</a></p></section>')
        gcards = "".join(
            f'<article><small>{esc(g["kicker"])}</small><h3><a href="{rel(url_for("ar","guide",g["slug"]))}">{esc(g["h1"])}</a></h3>'
            f'<p>{esc(g["intro"][:130])}…</p>'
            f'<a class="cardlink" href="{rel(url_for("ar","guide",g["slug"]))}">{esc(L[lang]["guides_read"])} ←</a></article>'
            for g in GUIDES[:6])
        ai_box = ('<section class="section"><div class="ai-box"><h2>لماذا «AI» في اسم الموقع؟</h2>'
                  '<p>لأن هذه الأدوات تُستعمل عادةً مع عمل الذكاء الاصطناعي: تكتب بها العناوين والأوصاف '
                  'والسكربتات، ثم تنشرها أو تمرّرها إلى أداة أخرى. لكن الأداة نفسها لا تحتوي على نموذج '
                  'ذكاء اصطناعي: كل شيء يُحسب في متصفحك بقواعد مكتوبة، وترى نتيجتها فوراً.</p><ul>'
                  '<li>لا يُرسل النص الذي تكتبه إلى أي خادم، ولا يوجد اتصال بأي نموذج خارجي.</li>'
                  '<li>النتائج قوالب وقواعد واضحة، لا اختلاق: ما تدخله هو ما تحصل عليه.</li>'
                  '<li>كل أداة تشرح في صفحتها ما تفعله بالضبط، ومتى لا تصلح للاستعمال.</li>'
                  '</ul></div></section>')
    else:
        tools = [t for t in ALL if t["en"]]
        platforms_block = (f'<section class="section" id="tools"><div class="head"><div>'
                           f'<span class="eyebrow">TOOLBOX</span><h2>{esc(h["tools_h"])}</h2></div></div>'
                           f'<div class="grid" id="grid">{"".join(card(t, lang) for t in tools)}</div></section>')
        gcards = "".join(f'<article><small>{esc(c)}</small><h3>{esc(t2)}</h3><p>{esc(p)}</p></article>'
                         for c, t2, p in h["guides"])
        ai_box = ""
    anchor = "#platforms" if lang == "ar" else "#tools"
    if lang == "ar":
        hero_html = (f'<section class="hero compact"><span class="eyebrow">{esc(core["tagline"])}</span>'
                     f'<h1>{h["h1"]}</h1><p>{esc(h["lead"])}</p></section>')
    else:
        hero_html = (f'<section class="hero"><span class="eyebrow">{esc(core["tagline"])}</span><h1>{h["h1"]}</h1>'
                     f'<p>{esc(h["lead"])}</p><a class="cta" href="{anchor}">{esc(h["cta"])}</a>'
                     f'<div class="note">{esc(h["note"])}</div></section>')
    body = (f'<main>' + hero_html
            + platforms_block + f'<div class="stats">{stats}</div>' + ai_box +
            f'<section class="section" id="guides"><span class="eyebrow">GUIDES</span><h2>{esc(h["guides_h"])}</h2>'
            f'<div class="guidegrid">{gcards}</div>'
            f'<p class="alltools"><a href="{rel(url_for(lang,"guides"))}">كل المقالات ←</a></p></section>'
            f'<section class="banner"><h2>{esc(h["banner_h"])}</h2><p>{esc(h["banner_p"])}</p>'
            f'<a class="cta" href="{anchor}">{esc(h["banner_cta"])}</a></section></main>')
    return page(lang, core, h["title"], h["desc"], url_for(lang, "home"),
                url_for("en" if lang == "ar" else "ar", "home"), body)


def platform_page(core, p):
    tl = L["ar"]
    path = "/platforms/%s.html" % p["slug"]
    blocks = []
    for tid in p["inline"]:
        t = next(x for x in ALL if x["id"] == tid)
        d = t["ar"]
        blocks.append(
            f'<section class="pblock"><h2>{esc(d["name"])}</h2>'
            f'<div class="toolbox" data-tool-page="{tid}" data-platform="{p["key"]}" '
            f'style="--pf:{p["color"]}"></div>'
            f'<p class="toolnote">{esc(tl["toolnote"])}</p>'
            f'<p class="alltools"><a href="{rel(url_for("ar","tool",t["slug"]))}">شرح الأداة كاملاً ←</a></p></section>')
    more = [x for x in ALL if x["id"] in p["cards"]]
    more_cards = "".join(card(t, "ar") for t in more)
    used_slugs = [next(x for x in ALL if x["id"] == i)["slug"] for i in p["inline"]] + [t["slug"] for t in more]
    tg = [g for g in GUIDES if any(s in g["related"] for s in used_slugs)][:3]
    guides_block = ""
    if tg:
        guides_block = ('<section class="catsec"><h2>مقالات تفيدك هنا</h2><div class="guidegrid">' +
                        "".join(f'<article><small>{esc(g["kicker"])}</small><h3>'
                                f'<a href="{rel(url_for("ar","guide",g["slug"]))}">{esc(g["h1"])}</a></h3>'
                                f'<p>{esc(g["intro"][:120])}…</p></article>' for g in tg) + "</div></section>")
    limits = "".join(f'<span class="badge">{esc(x)}</span>' for x in p["limits"])
    ld = [{"@context": "https://schema.org", "@type": "CollectionPage", "name": "أدوات " + p["name"],
           "url": canon(path), "inLanguage": "ar", "description": p["tagline"]},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": tl["crumbs_home"], "item": canon("/index.html")},
              {"@type": "ListItem", "position": 2, "name": "أدوات " + p["name"], "item": canon(path)}]}]
    body = (f'<main><section class="pband" style="--pf:{p["color"]};--pf-soft:{p["soft"]}">'
            f'<div class="content wide"><nav class="crumbs" aria-label="Breadcrumb">'
            f'<a href="{rel(url_for("ar","home"))}">{esc(tl["crumbs_home"])}</a><span>/</span>'
            f'<span>أدوات {esc(p["name"])}</span></nav>'
            f'<div class="phead"><span class="pmark big">{logos.icon(p["key"], 52)}</span>'
            f'<div><h1>أدوات {esc(p["name"])}</h1><p class="lead">{esc(p["tagline"])}</p>'
            f'<div class="badge-row">{limits}</div></div></div></div></section>'
            f'<div class="content wide">'
            f'<section class="ped"><h2>{esc(p["h"])}</h2>'
            + "".join(f'<p>{esc(x)}</p>' for x in p["paras"]) +
            '<ul>' + "".join(f'<li>{esc(x)}</li>' for x in p["tips"]) + '</ul></section>'
            f'<section class="catsec" id="tools"><h2>أدوات تعمل مباشرة على {esc(p["name"])}</h2>'
            + "".join(blocks) + '</section>'
            f'<section class="catsec"><h2>أدوات أخرى مفيدة هنا</h2><div class="grid">{more_cards}</div></section>'
            + guides_block +
            f'<p class="alltools"><a href="{rel(url_for("ar","tools"))}">كل الأدوات ←</a> · '
            f'<a href="{rel(url_for("ar","guides"))}">كل المقالات ←</a></p></div></main>')
    return page("ar", core, "أدوات " + p["name"] + " — " + p["tagline"] + " | أدوات أزدين",
                longdesc("أدوات عربية لـ" + p["name"] + ": " + "، ".join(
                    next(x for x in ALL if x["id"] == i)["ar"]["name"] for i in p["inline"]) +
                    ". تعمل داخل المتصفح بلا تسجيل.", p["paras"][0]),
                path, None, body, "".join(jsonld(x) for x in ld))


def tools_index(lang, core):
    blocks = []
    for key, _, full in CATS:
        items = [t for t in ALL if t["cat"] == key and (lang == "ar" or t["en"])]
        if not items: continue
        blocks.append(f'<section class="catsec" id="{key}"><h2>{esc(full)} <span class="count">({len(items)})</span></h2>'
                      f'<div class="grid">{"".join(card(t, lang) for t in items)}</div></section>')
    body = (f'<main class="content wide"><nav class="crumbs" aria-label="Breadcrumb">'
            f'<a href="{rel(url_for(lang,"home"))}">{esc(L[lang]["crumbs_home"])}</a><span>/</span><span>الأدوات</span></nav>'
            '<h1>كل الأدوات</h1>'
            '<p class="lead">واحدة وثلاثون أداة تعمل داخل متصفحك، مرتبة حسب ما تريد أن تفعله: النص، والحسابات المالية، '
            'والصور، وصناعة المحتوى. لكل أداة صفحتها الخاصة مع مثال محسوب وأخطاء شائعة وأسئلة متكررة.</p>'
            + "".join(blocks) + "</main>")
    return page(lang, core, "كل الأدوات — 31 أداة عربية تعمل في متصفحك | أدوات أزدين",
                "قائمة كاملة بواحدة وثلاثين أداة: عدّاد الكلمات، حاسبات النسبة والضريبة والقرض، تصغير الصور، وأدوات عناوين يوتيوب والهاشتاغات ومعدل التفاعل.",
                url_for(lang, "tools"), url_for("en" if lang == "ar" else "ar", "tools"), body)

def content_page(lang, core, key):
    c = core[key]
    blocks = "".join(f'<h2>{esc(t)}</h2><p>{esc(p)}</p>' for t, p in c.get("blocks", []))
    if key == "contact":
        blocks = (f'<p class="lead">{esc(c["lead"])}</p><p class="mail"><b>{esc(c["email_label"])}:</b> '
                  f'<a href="mailto:{c["email"]}">{esc(c["email"])}</a></p>'
                  f'<h2>{esc(c["tips_h"])}</h2><ul>' + "".join(f"<li>{esc(x)}</li>" for x in c["tips"]) +
                  f'</ul><h2>{esc(c["time_h"])}</h2><p>{esc(c["time_p"])}</p>')
    elif key in ("privacy", "terms"):
        blocks = f'<p class="updated">{esc(c["updated"])}</p>' + blocks
    if c.get("html_file"):
        other = "en" if lang == "ar" else "ar"
        return page(lang, core, c["title"], c["desc"], L[lang][key], L[other][key],
                    '<main class="content">' + open(c["html_file"], encoding="utf-8").read() + "</main>")
    body = (f'<main class="content"><nav class="crumbs" aria-label="Breadcrumb">'
            f'<a href="{rel(url_for(lang,"home"))}">{esc(L[lang]["crumbs_home"])}</a><span>/</span>'
            f'<span>{esc(c["h1"])}</span></nav><h1>{esc(c["h1"])}</h1>{blocks}</main>')
    other = "en" if lang == "ar" else "ar"
    return page(lang, core, c["title"], c["desc"], L[lang][key], L[other][key], body)

def tool_page(lang, core, t):
    tl = L[lang]
    d = t["ar"] if lang == "ar" else t["en"]
    pa = url_for(lang, "tool", t["slug"])
    pe = url_for("en" if lang == "ar" else "ar", "tool", t["slug"]) if (t["en"] or lang == "en") else None
    rel_tools = [x for x in ALL if x["cat"] == t["cat"] and x["slug"] != t["slug"] and (lang == "ar" or x["en"])][:3]
    if len(rel_tools) < 3:
        rel_tools += [x for x in ALL if x["slug"] != t["slug"] and x not in rel_tools and (lang == "ar" or x["en"])][:3 - len(rel_tools)]
    related = "".join(f'<a class="rel" href="{rel(url_for(lang,"tool",x["slug"]))}">{esc((x["ar"] if lang=="ar" else x["en"])["name"])}</a>'
                      for x in rel_tools)
    faqs = t["faq"] if lang == "ar" else []
    faq_html = ""
    if faqs:
        faq_html = (f'<section class="faq"><h2>{esc(tl["faq"])}</h2>' +
                    "".join(f'<details><summary>{esc(q)}</summary><div><p>{esc(a)}</p></div></details>' for q, a in faqs) + "</section>")
    guide_html = ""
    if lang == "ar":
        tg = [g for g in GUIDES if t["slug"] in g["related"]]
        if tg:
            guide_html = (f'<section class="related"><h2>{esc(tl["guides_on_tool"])}</h2><div class="relgrid">' +
                          "".join(f'<a class="rel" href="{rel(url_for("ar","guide",g["slug"]))}">{esc(g["h1"])}</a>' for g in tg) +
                          "</div></section>")
    badges = f'<span class="badge brand">{esc(CAT_TITLE[t["cat"]])}</span><span class="badge">{esc(tl["browser_only"])}</span>'
    if t["platforms"]:
        for pk in t["platforms"]:
            pl = PLAT_BY_KEY[pk]
            badges += (f'<a class="badge pbadge" href="{rel("/platforms/%s.html" % pl["slug"])}" '
                       f'style="--pf:{pl["color"]};--pf-soft:{pl["soft"]}">{logos.icon(pk, 14)}'
                       f'<span>{esc(pl["name"])}</span></a>')
    ld = [{"@context": "https://schema.org", "@type": "WebApplication", "name": d["name"],
           "url": canon(pa), "description": d["desc"], "applicationCategory": "UtilitiesApplication",
           "operatingSystem": "Any", "inLanguage": lang,
           "offers": {"@type": "Offer", "price": "0", "priceCurrency": "MAD"}},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": tl["crumbs_home"], "item": canon(url_for(lang, "home"))},
              {"@type": "ListItem", "position": 2, "name": d["name"], "item": canon(pa)}]}]
    if faqs:
        ld.append({"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": "ar",
                   "mainEntity": [{"@type": "Question", "name": q,
                                   "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faqs]})
    body = (f'<main class="content tool-page"><nav class="crumbs" aria-label="Breadcrumb">'
            f'<a href="{rel(url_for(lang,"home"))}">{esc(tl["crumbs_home"])}</a><span>/</span>'
            f'<a href="{rel(url_for(lang,"tools"))}">{esc(tl["crumbs_tools"])}</a><span>/</span>'
            f'<span>{esc(d["name"])}</span></nav>'
            f'<div class="badge-row">{badges}</div><h1>{esc(d["name"])}</h1><p class="lead">{esc(d["lead"])}</p>'
            f'<div class="toolbox" data-tool-page="{t["id"]}"></div>'
            f'<p class="toolnote">{esc(tl["toolnote"])}</p>'
            f'<h2>{esc(tl["what"])}</h2><ul>' + "".join(f"<li>{esc(x)}</li>" for x in d["what"]) + "</ul>"
            f'<h2>{esc(tl["example"])}</h2>' + sample_block(lang, t, tl) +
            f'<h2>{esc(tl["when"])}</h2><ul>' + "".join(f"<li>{esc(x)}</li>" for x in d["when"]) + "</ul>"
            f'<h2>{esc(tl["mistakes"])}</h2><ul>' + "".join(f"<li>{esc(x)}</li>" for x in d["mistakes"]) + "</ul>"
            + ((f'<h2>{esc(tl["limits"])}</h2><p class="lim">{esc(LIMITS[t["slug"]])}</p>') if (lang == "ar" and t["slug"] in LIMITS) else "")
            + faq_html + guide_html +
            f'<section class="related"><h2>{esc(tl["related"])}</h2><div class="relgrid">{related}</div></section></main>')
    return page(lang, core, d["title"], longdesc(d["desc"], d.get("lead", "")), pa, pe, body, "".join(jsonld(x) for x in ld), kind="article")

def guides_index(core):
    ar = L["ar"]
    def block(items):
        return "".join(
            f'<article><small>{esc(g["kicker"])}</small><h2><a href="{rel(url_for("ar","guide",g["slug"]))}">{esc(g["h1"])}</a></h2>'
            f'<p>{esc(g["intro"][:200])}{"…" if len(g["intro"]) > 200 else ""}</p>'
            f'<a class="cardlink" href="{rel(url_for("ar","guide",g["slug"]))}">{esc(ar["guides_read"])} ←</a></article>'
            for g in items)
    body = (f'<main class="content wide"><nav class="crumbs" aria-label="Breadcrumb">'
            f'<a href="{rel(url_for("ar","home"))}">{esc(ar["crumbs_home"])}</a><span>/</span><span>المقالات</span></nav>'
            '<h1>مقالات تشرح الأساس</h1>'
            '<p class="lead">تسعة عشر مقالاً تجيب على أسئلة تتكرر: كيف تُحسب الضريبة وهامش الربح، وكم كلمة يحتاج '
            'مقالك، وكيف تُكتب عناوين يوتيوب ووصف الفيديو والهاشتاغات، وكيف تُقرأ أرقام التفاعل. كل مقال مبني '
            'على أرقام وأمثلة، لا على كلام عام.</p>'
            f'<section class="catsec"><h2>الحسابات والمال والنصوص <span class="count">(6)</span></h2>'
            f'<div class="guidegrid">{block(GUIDES[:6])}</div></section>'
            f'<section class="catsec"><h2>صناعة المحتوى <span class="count">(13)</span></h2>'
            f'<div class="guidegrid">{block(GUIDES[6:])}</div></section></main>')
    return page("ar", core, "المقالات — حسابات ونصوص وصناعة محتوى | أدوات أزدين",
                "تسعة عشر مقالاً عربياً: الضريبة، وهامش الربح، والقروض، وحجم الصور، وكلمات السر، وعناوين يوتيوب، ووصف الفيديو، والهاشتاغات، ومعدل التفاعل.",
                "/guides/index.html", None, body)

def guide_page(core, g):
    ar = L["ar"]
    path = "/guides/" + g["slug"] + ".html"
    if g.get("raw_main"):
        body = '<main class="content article">' + open(g["raw_main"], encoding="utf-8").read() + "</main>"
        return page("ar", core, g["title"], g["desc"], path, None, body, g.get("ld_html", ""), kind="article")
    secs = "".join(f'<h2>{esc(h)}</h2>' + "".join(f"<p>{esc(p)}</p>" for p in ps) for h, ps in g["sections"])
    tools = "".join(f'<a class="rel" href="{rel(url_for("ar","tool",s))}">{esc(BY_SLUG[s]["ar"]["name"])}</a>'
                    for s in g["related"])
    others = [x for x in GUIDES if x["slug"] != g["slug"]][:3]
    more = "".join(f'<a class="rel" href="{rel(url_for("ar","guide",x["slug"]))}">{esc(x["h1"])}</a>' for x in others)
    ld = [{"@context": "https://schema.org", "@type": "Article", "headline": g["h1"],
           "description": g["desc"], "inLanguage": "ar", "url": canon(path),
           "datePublished": LAST_MOD, "dateModified": LAST_MOD,
           "author": {"@type": "Organization", "name": "AZDDINE AI TOOLS"},
           "publisher": {"@type": "Organization", "name": "AZDDINE AI TOOLS"}},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": ar["crumbs_home"], "item": canon("/index.html")},
              {"@type": "ListItem", "position": 2, "name": "المقالات", "item": canon("/guides/index.html")},
              {"@type": "ListItem", "position": 3, "name": g["h1"], "item": canon(path)}]}]
    body = (f'<main class="content article"><nav class="crumbs" aria-label="Breadcrumb">'
            f'<a href="{rel(url_for("ar","home"))}">{esc(ar["crumbs_home"])}</a><span>/</span>'
            f'<a href="{rel(url_for("ar","guides"))}">المقالات</a><span>/</span><span>{esc(g["kicker"])}</span></nav>'
            f'<article><span class="eyebrow">{esc(g["kicker"])}</span><h1>{esc(g["h1"])}</h1>'
            f'<p class="updated">{esc(ar["updated"])}: 11 ديسمبر 2026</p>'
            f'<p class="lead">{esc(g["intro"])}</p>{secs}'
            f'<div class="takeaway"><b>الخلاصة:</b> {esc(g["takeaway"])}</div></article>'
            f'<section class="related"><h2>{esc(ar["guide_related"])}</h2><div class="relgrid">{tools}</div></section>'
            f'<section class="related"><h2>{esc(ar["guides_more"])}</h2><div class="relgrid">{more}</div></section></main>')
    return page("ar", core, g["title"], longdesc(g["desc"], g["intro"]), path, None, body, "".join(jsonld(x) for x in ld), kind="article")

def sitemap():
    entries = []
    def add(pa, pe=None):
        alts = f'<xhtml:link rel="alternate" hreflang="ar" href="{canon(pa)}"/>'
        if pe:
            alts += f'<xhtml:link rel="alternate" hreflang="en" href="{canon(pe)}"/>'
        alts += f'<xhtml:link rel="alternate" hreflang="x-default" href="{canon(pa)}"/>'
        entries.append(f'<url><loc>{canon(pa)}</loc><lastmod>{LAST_MOD}</lastmod>{alts}</url>')
        if pe:
            entries.append(f'<url><loc>{canon(pe)}</loc><lastmod>{LAST_MOD}</lastmod>{alts}</url>')
    add("/index.html", "/en/index.html")
    for k in ("about", "contact", "privacy", "terms"):
        add("/" + k + ".html", "/en/" + k + ".html")
    add("/tools/index.html")
    for pl in PLATFORMS:
        add("/platforms/%s.html" % pl["slug"])
    for t in GEN:
        add("/tools/" + t["slug"] + ".html", "/en/tools/" + t["slug"] + ".html")
    for t in CON:
        add("/tools/" + t["slug"] + ".html")
    add("/guides/index.html")
    for g in GUIDES:
        add("/guides/" + g["slug"] + ".html")
    return ('<?xml version="1.0" encoding="UTF-8"?>'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
            + "".join(entries) + "</urlset>")

def build(relpath, fn, *args):
    global CUR
    CUR = relpath
    write(relpath, fn(*args))

def main():
    for f in ("index.html", "about.html", "contact.html", "privacy.html", "terms.html"):
        p = os.path.join(OUT, f)
        if os.path.exists(p):
            os.remove(p)
    core_ar, core_en = CORE["ar"], CORE["en"]
    build("index.html", home_page, "ar", core_ar)
    build("tools/index.html", tools_index, "ar", core_ar)
    for pl in PLATFORMS:
        build("platforms/%s.html" % pl["slug"], platform_page, core_ar, pl)
    for k in ("about", "contact", "privacy", "terms"):
        build(k + ".html", content_page, "ar", core_ar, k)
    for t in ALL:
        build("tools/" + t["slug"] + ".html", tool_page, "ar", core_ar, t)
    build("guides/index.html", guides_index, core_ar)
    for g in GUIDES:
        build("guides/" + g["slug"] + ".html", guide_page, core_ar, g)
    build("en/index.html", home_page, "en", core_en)
    for k in ("about", "contact", "privacy", "terms"):
        build("en/" + k + ".html", content_page, "en", core_en, k)
    for t in GEN:
        build("en/tools/" + t["slug"] + ".html", tool_page, "en", core_en, t)
    CUR = "sitemap.xml"
    write("sitemap.xml", sitemap())
    write("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + BASE + "/sitemap.xml\n")
    write(".nojekyll", "")
    write("vercel.json", json.dumps({"cleanUrls": True, "trailingSlash": False}, indent=2) + "\n")
    print("BASE", BASE, "CANON_CLEAN", CANON_CLEAN,
          "files:", sum(len(fs) for _, _, fs in os.walk(OUT)))

if __name__ == "__main__":
    main()
