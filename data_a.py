# -*- coding: utf-8 -*-
# Tools 1-8: Arabic + English page content.
TOOLS_A = [
{
 "slug": "word-counter", "id": "words", "cat": "text", "icon": "Aa",
 "ar": {
  "name": "عدّاد الكلمات",
  "title": "عدّاد الكلمات والأحرف والجمل — احسب نصك فوراً",
  "desc": "عدّاد كلمات وأحرف وجمل يعمل داخل متصفحك. الصق النص واحصل على العدد فوراً دون رفع أي شيء إلى سيرفر.",
  "lead": "الصق أي نص وستحصل على عدد الكلمات والأحرف (مع المسافات وبدونها) وعدد الجمل. كل شيء يحدث داخل متصفحك، ولا يُرسل النص إلى أي مكان، لذلك يصلح للمسودات والرسائل الخاصة.",
  "what": [
   "يعدّ الكلمات بفصلها بالمسافات، وهو ما تعتمده أغلب منصات النشر عند تحديد حد أقصى.",
   "يعطي عدد الأحرف مرتين: مرة مع المسافات وعلامات الترقيم، ومرة بدون المسافات، لأن كثيراً من الحقول تطلب الرقم الثاني.",
   "يقدّر عدد الجمل من علامات الترقيم (. ! ?)، فيعطيك صورة سريعة عن طول الجمل."
  ],
  "sample": "أعلنت الشركة عن نتائجها المالية لسنة 2026. بلغت المبيعات 4.2 مليون درهم بزيادة 18% عن السنة الماضية. وذكر التقرير أن الفريق وسّع نشاطه إلى ثلاث مدن جديدة.",
  "example_note": "لو لصقت هذا النص، سيظهر لك العدّاد النتيجة التالية. لاحظ الفرق بين عدد الأحرف مع المسافات وبدونها، وهو الخطأ الأول الذي يقع فيه الناس عند تعبئة الحقول.",
  "when": [
   "لديك حد أقصى للكلمات في مقال أو مسوّدة تقديم، وتريد التأكد قبل الإرسال.",
   "تكتب وصفاً لمنتج أو منشوراً في حقل يحدد عدد الأحرف.",
   "تراجع نصاً أكاديمياً وتريد معرفة ما إذا كانت الجمل طويلة أكثر من اللازم."
  ],
  "mistakes": [
   "استعمال عدد الأحرف مع المسافات في حقل يطلب العدد بدون مسافات، فيُرفض النص عند الحد.",
   "الاعتقاد أن النص الطويل أفضل: الطول لا يعني جودة، وقارئ الويب يترك النص المتراكم.",
   "عدّ الجمل يدوياً في نص فيه ترقيم عربي وإنجليزي مختلط، بينما العدّاد يعتمد علامات الترقيم فقط."
  ]
 },
 "en": {
  "name": "Word Counter",
  "title": "Word Counter — Count Words, Characters and Sentences",
  "desc": "Count words, characters and sentences in any text. Everything runs in your browser, nothing is uploaded.",
  "lead": "Paste any text and get the word count, character count with and without spaces, and the number of sentences. The text never leaves your browser, so it is safe for drafts and private notes.",
  "what": [
   "Counts words by splitting on whitespace, the same rule most publishing platforms use for word limits.",
   "Reports characters twice: with spaces and punctuation, and without spaces, because many form fields ask for the second number.",
   "Estimates sentence count from end punctuation (. ! ?), which gives a quick read on sentence length."
  ],
  "sample": "The company reported its 2026 results. Sales reached 4.2 million dirhams, up 18% on last year. The report said the team expanded into three new cities.",
  "example_note": "Paste this sample and you get the numbers below. Note the gap between characters with spaces and without: that difference is the most common cause of a rejected form field.",
  "when": [
   "A submission has a word limit and you want to check before sending.",
   "You are writing a product description or a post into a field with a character limit.",
   "You are reviewing a draft and want to see whether the sentences run too long."
  ],
  "mistakes": [
   "Using the character count with spaces in a field that measures without spaces, so the text is rejected at the limit.",
   "Assuming longer is better. Length is not quality, and readers leave long walls of text.",
   "Counting sentences by eye in text that mixes languages, while the counter only follows punctuation."
  ]
 }
},
{
 "slug": "case-converter", "id": "case", "cat": "text", "icon": "Aa",
 "ar": {
  "name": "محوّل حالة الأحرف",
  "title": "محوّل حالة الأحرف — كبير، صغير، وعناوين",
  "desc": "حوّل النص اللاتيني إلى أحرف كبيرة أو صغيرة أو حالة عنوان، داخل المتصفح مباشرة.",
  "lead": "هذه الأداة تعمل على الحروف اللاتينية (A-Z). تحوّل نصاً مكتوباً كله بأحرف كبيرة إلى حروف صغيرة، أو العكس، أو إلى حالة العنوان. مفيدة عند نسخ نص من ملف قديم أو من جدول بيانات بحالة أحرف غير موحّدة.",
  "what": [
   "UPPERCASE يحوّل كل حرف لاتيني إلى حرف كبير، وlowercase إلى حرف صغير.",
   "Title Case يجعل أول حرف من كل كلمة كبيراً والباقي صغيراً.",
   "الحروف العربية لا تتغير لأن العربية لا تعرف حالة الأحرف، وهذا سلوك متوقع لا خطأ."
  ],
  "sample": "azddine tools online calculator",
  "example_note": "النص أعلاه يتحول إلى: AZDDINE TOOLS ONLINE CALCULATOR، أو azddine tools online calculator، أو Azddine Tools Online Calculator حسب الاختيار.",
  "when": [
   "تجهيز عناوين أعمدة أو أزرار في واجهة موقع بحالة أحرف موحّدة.",
   "تنظيف قائمة أسماء أو مدن نُسخت من مصدر مكتوب كله بأحرف كبيرة.",
   "تحويل نص إنجليزي إلى أحرف صغيرة قبل توليد رابط أو بريد إلكتروني."
  ],
  "mistakes": [
   "انتظار تغيير في النص العربي: لا يوجد في العربية حرف كبير وحرف صغير.",
   "استعمال Title Case مع أسماء تقنية مثل iPhone أو eBay فتتغيّر كتابتها الصحيحة.",
   "تحويل اختصارات مثل SEO أو API إلى أحرف صغيرة داخل عنوان، فتضعف القراءة."
  ]
 },
 "en": {
  "name": "Case Converter",
  "title": "Case Converter — Uppercase, Lowercase and Title Case",
  "desc": "Convert text to uppercase, lowercase or title case in your browser.",
  "lead": "Convert any text between uppercase, lowercase and title case. Useful when a list, a heading or a table column arrives with mixed capitalisation and you need one consistent style.",
  "what": [
   "UPPERCASE turns every Latin letter into a capital, lowercase turns every letter small.",
   "Title Case capitalises the first letter of each word and lowers the rest.",
   "Non-Latin scripts are left as they are, because they have no upper and lower case."
  ],
  "sample": "azddine tools online calculator",
  "example_note": "The sample becomes AZDDINE TOOLS ONLINE CALCULATOR, azddine tools online calculator, or Azddine Tools Online Calculator depending on the style you pick.",
  "when": [
   "Normalising headings, buttons or table columns to one capitalisation style.",
   "Cleaning a list of names or cities that was pasted in capitals.",
   "Lowercasing text before building an email address or a URL slug."
  ],
  "mistakes": [
   "Using Title Case on brand names such as iPhone or eBay and breaking their real spelling.",
   "Lowercasing acronyms like SEO or API inside a heading, which makes it harder to read.",
   "Assuming the tool changes Arabic text. It cannot: Arabic has no letter case."
  ]
 }
},
{
 "slug": "duplicate-line-remover", "id": "duplicates", "cat": "text", "icon": "≡",
 "ar": {
  "name": "حذف الأسطر المكررة",
  "title": "حذف الأسطر المكررة — نظّف القوائم مع الحفاظ على الترتيب",
  "desc": "احذف الأسطر المتكررة من أي قائمة واحتفظ بترتيب أول ظهور لكل سطر.",
  "lead": "الصق قائمة فيها أسطر مكررة وستحصل على نسخة نظيفة تحتفظ بترتيب أول ظهور لكل سطر. الأداة تتعامل مع الأسطر كما هي، لذلك سطر فيه مسافة زائدة في آخره يُعدّ سطراً مختلفاً، وهذا مقصود.",
  "what": [
   "يقارن الأسطر حرفاً بحرف ويحذف كل تكرار بعد الظهور الأول.",
   "يحافظ على الترتيب الأصلي، بخلاف أدوات الفرز التي تعيد ترتيب القائمة.",
   "يعمل محلياً في المتصفح، فالقوائم الكبيرة أو الحساسة لا تُرفع إلى سيرفر."
  ],
  "sample": "marrakech\ncasablanca\nrabat\ncasablanca\ntanger\nrabat\nagadir",
  "example_note": "هذه القائمة فيها 7 أسطر، منها 2 مكرر، فتصبح 5 أسطر: marrakech، casablanca، rabat، tanger، agadir، وبنفس ترتيب أول ظهور.",
  "when": [
   "تنظيف قائمة بريد أو قائمة كلمات مفتاحية نُسخت من مصادر متعددة.",
   "حذف روابط أو أسماء مكررة من قائمة عمل قبل إرسالها.",
   "تنظيف عمود نُسخ من جدول بيانات فيه صفوف متطابقة."
  ],
  "mistakes": [
   "ترك مسافات زائدة في نهاية السطر ثم التعجب من بقاء السطر «المكرر».",
   "توقّع حذف التكرار داخل السطر الواحد: الأداة تعمل على مستوى السطر الكامل.",
   "استخدام أداة فرز مع الحذف ثم فقدان الترتيب الأصلي الذي تحتاجه القائمة."
  ]
 },
 "en": {
  "name": "Duplicate Line Remover",
  "title": "Duplicate Line Remover — Clean Lists, Keep the Order",
  "desc": "Remove repeated lines from any list and keep the original order of first appearance.",
  "lead": "Paste a list with repeated lines and get a clean copy that keeps the order of first appearance. Comparison is exact, so a line with a trailing space counts as a different line, which is usually what you want when you clean real data.",
  "what": [
   "Compares lines exactly and drops every repeat after the first occurrence.",
   "Keeps the original order, unlike a sort-and-unique approach that reshuffles the list.",
   "Runs locally in the browser, so large or private lists are never uploaded."
  ],
  "sample": "marrakech\ncasablanca\nrabat\ncasablanca\ntanger\nrabat\nagadir",
  "example_note": "This list has 7 lines with 2 repeats, so it becomes 5 lines in the same order: marrakech, casablanca, rabat, tanger, agadir.",
  "when": [
   "Cleaning an email list or keyword list merged from several sources.",
   "Dropping repeated links or names from a working list before sending it.",
   "Cleaning a pasted spreadsheet column that contains identical rows."
  ],
  "mistakes": [
   "Leaving trailing spaces on lines and then wondering why a repeat survived.",
   "Expecting duplicates inside one line to be removed. The tool works line by line.",
   "Sorting first and then losing the order the list was built in."
  ]
 }
},
{
 "slug": "text-to-slug", "id": "slug", "cat": "text", "icon": "#",
 "ar": {
  "name": "تحويل النص إلى رابط",
  "title": "تحويل العنوان إلى Slug — روابط نظيفة بالعربية والإنجليزية",
  "desc": "حوّل عنوان مقال أو صفحة إلى slug نظيف صالح في الروابط، مع دعم الحروف العربية.",
  "lead": "الـslug هو الجزء الأخير من الرابط بعد آخر شرطة مائلة. هذه الأداة تحوّله إلى شكل نظيف: بلا مسافات، بلا علامات ترقيم، وبشرطات بين الكلمات. تدعم الحروف العربية والأرقام، لأن المتصفحات ومحركات البحث تقبل الروابط العربية بشكل صحيح.",
  "what": [
   "تحذف علامات الترقيم والأقواس والرموز التي تُشوّه الرابط.",
   "تستبدل المسافات بشرطة واحدة، وتدمج الشرطات المتتالية.",
   "تحافظ على الحروف العربية والأرقام، وتحوّل الحروف اللاتينية إلى صغيرة."
  ],
  "sample": "كيف تحسب الضريبة على القيمة المضافة في 2026؟",
  "example_note": "النتيجة: كيف-تحسب-الضريبة-على-القيمة-المضافة-في-2026 — بلا علامة استفهام وبلا مسافات. وبالنص الإنجليزي «10 Common SEO Mistakes (2026)» تصبح النتيجة 10-common-seo-mistakes-2026.",
  "when": [
   "تنشر مقالاً على ووردبريس أو مدونة وتريد رابطاً مقروءاً بدل رابط فيه رموز.",
   "تسمّي صفحات موقع ثابت (من نحن، سياسة الخصوصية) قبل بناء الموقع.",
   "تجهّز أسماء ملفات أو صور متوافقة مع الويب."
  ],
  "mistakes": [
   "تغيير الرابط بعد النشر، فتتعطّل الروابط القديمة والزيارات القادمة من محركات البحث.",
   "استعمال slug طويل جداً فيه كل كلمات العنوان، بينما الأفضل 3 إلى 6 كلمات.",
   "ترك حروف كبيرة أو رموز في الرابط فيصبح غير متوقّع عند نسخه أو مشاركته."
  ]
 },
 "en": {
  "name": "Text to Slug",
  "title": "Text to Slug — Clean URLs for Arabic and English Titles",
  "desc": "Turn a title into a clean URL slug, with Arabic letters supported.",
  "lead": "A slug is the last part of a URL after the final slash. This tool turns a title into a clean slug: no spaces, no punctuation, dashes between words. Arabic letters and digits are kept, because browsers and search engines handle Arabic URLs correctly.",
  "what": [
   "Removes punctuation, brackets and symbols that make a URL hard to read or share.",
   "Replaces spaces with a single dash and collapses runs of dashes.",
   "Keeps Arabic letters and digits, and lowercases Latin letters."
  ],
  "sample": "10 Common SEO Mistakes (2026)",
  "example_note": "The sample becomes 10-common-seo-mistakes-2026. An Arabic title such as كيف تحسب الضريبة على القيمة المضافة في 2026؟ becomes كيف-تحسب-الضريبة-على-القيمة-المضافة-في-2026.",
  "when": [
   "Publishing an article and wanting a readable URL instead of one full of symbols.",
   "Naming static pages (about, privacy policy) before the site is built.",
   "Preparing file names for images or downloads that are safe on the web."
  ],
  "mistakes": [
   "Changing a slug after publishing, which breaks old links and search traffic.",
   "Using every word of the title. Three to six words is usually enough.",
   "Leaving capitals or symbols in the slug so it behaves unpredictably when copied."
  ]
 }
},
{
 "slug": "reading-time", "id": "reading", "cat": "text", "icon": "◷",
 "ar": {
  "name": "وقت القراءة",
  "title": "حساب وقت القراءة — كم دقيقة يحتاج مقالك؟",
  "desc": "قدّر وقت قراءة نص بناء على عدد كلماته، بمعدل 200 كلمة في الدقيقة.",
  "lead": "وقت القراءة رقم يظهر أعلى المقالات ليعرف القارئ ما ينتظره. الأداة تحسب عدد الكلمات وتقسمه على 200 كلمة في الدقيقة، وهو المعدل الشائع في أدوات النشر. النتيجة تقريبية، وتصلح لإعطاء القارئ فكرة لا لإعطائه وعداً دقيقاً.",
  "what": [
   "يعدّ الكلمات ثم يقسم على 200 كلمة في الدقيقة ويقرّب للأعلى.",
   "يعرض عدد الكلمات أيضاً حتى ترى أساس الحساب.",
   "يعمل على النص الملصوق فقط، بلا روابط ولا صور ولا وقت تحميل."
  ],
  "sample": "sample1500",
  "example_note": "نص من 1500 كلمة يعطي 8 دقائق تقريباً. مقال من 600 كلمة يعطي 3 دقائق، وقصيدة من 120 كلمة تعطي دقيقة واحدة.",
  "when": [
   "تنشر مقالاً على مدونة أو موقع وتريد إظهار وقت القراءة أعلى الصفحة.",
   "تخطّط لمحتوى فيديو أو بودكاست وتحوّل النص إلى وقت تقديري.",
   "تقارن طول مقالاتك بمقالات منافسيك في نفس الموضوع."
  ],
  "mistakes": [
   "التعامل مع 200 كلمة/دقيقة كقاعدة ثابتة: القراءة التقنية أبطأ، والتصفّح أسرع.",
   "إهمال الصور والفيديو والجداول داخل المقال، وهي تزيد الوقت الفعلي.",
   "نسيان أن القارئ العربي قد يقرأ أبطأ قليلاً من المعدل المحسوب للنصوص الإنجليزية."
  ]
 },
 "en": {
  "name": "Reading Time",
  "title": "Reading Time Calculator — How Long Is Your Article?",
  "desc": "Estimate reading time from word count at 200 words per minute.",
  "lead": "Reading time tells a visitor what they are committing to. This tool counts the words and divides by 200 words per minute, the rate most publishing tools use. It is an estimate, not a promise: good for setting expectations, not for measuring anyone's speed.",
  "what": [
   "Counts words, divides by 200 words per minute and rounds up.",
   "Shows the word count too, so you can see the basis of the number.",
   "Counts only the text you paste: no images, links or page load time."
  ],
  "sample": "sample1500",
  "example_note": "1,500 words gives about 8 minutes. A 600-word post gives 3 minutes, and a 120-word note gives 1 minute.",
  "when": [
   "You publish articles and want a reading time label at the top.",
   "You are planning a video or podcast and need a rough speaking time.",
   "You want to compare your article length with competing pages on the same topic."
  ],
  "mistakes": [
   "Treating 200 wpm as a fixed rule. Technical reading is slower, skimming is faster.",
   "Ignoring images, video and tables in the article, which add real time.",
   "Forgetting that readers of other scripts often read a little slower than the English baseline."
  ]
 }
},
{
 "slug": "password-generator", "id": "password", "cat": "text", "icon": "⌑",
 "ar": {
  "name": "مولّد كلمات السر",
  "title": "مولّد كلمات سر عشوائية — داخل متصفحك فقط",
  "desc": "ولّد كلمة سر عشوائية بطول تختاره، باستخدام مولّد الأرقام العشوائية الآمن في المتصفح.",
  "lead": "كلمة السر القوية هي التي لا يمكن تخمينها ولا تتكرر بين حسابين. هذه الأداة تبني كلمة سر من حروف وأرقام ورموز عشوائية باستخدام مولّد الأرقام الآمن في المتصفح، ولا تُرسل النتيجة إلى أي سيرفر ولا تُخزَّن في أي مكان.",
  "what": [
   "تستخدم crypto.getRandomValues، وهو المولّد المخصص للاستخدامات الأمنية في المتصفح.",
   "تسمح باختيار الطول من 8 إلى 64 حرفاً، مع أو بدون رموز.",
   "تستبعد الحروف المتشابهة (O و0 وl و1) لتقليل أخطاء الكتابة اليدوية."
  ],
  "sample": "16",
  "example_note": "كلمة سر من 16 حرفاً مع رموز تعطي احتمال تخمين ضئيلاً جداً. أما كلمة سر من 8 أحرف من حروف صغيرة فقط فتُخترق بالقوة الغاشمة في وقت قصير جداً بأجهزة اليوم.",
  "when": [
   "تنشئ حساباً جديداً على موقع وتحتاج كلمة سر فريدة.",
   "تغيّر كلمة سر قديمة استعملتها في أكثر من حساب.",
   "تجهّز كلمة سر لمودم أو راوتر أو قاعدة بيانات محلية."
  ],
  "mistakes": [
   "استخدام نفس كلمة السر في كل الحسابات، فأي تسريب في موقع واحد يفتح الباقي.",
   "إرسال كلمة السر عبر واتساب أو البريد أو حفظها في ملاحظة غير محمية.",
   "الاكتفاء بـ8 أحرف، وهو طول لم يعد كافياً في 2026."
  ]
 },
 "en": {
  "name": "Password Generator",
  "title": "Password Generator — Strong Random Passwords in Your Browser",
  "desc": "Generate a random password of the length you choose, using the browser's secure random generator.",
  "lead": "A strong password is one nobody can guess and that you use on one account only. This tool builds one from random letters, digits and symbols using the browser's secure random generator. The result is never sent anywhere and never stored.",
  "what": [
   "Uses crypto.getRandomValues, the browser generator intended for security work.",
   "Lets you pick a length from 8 to 64 characters, with or without symbols.",
   "Skips look-alike characters (O, 0, l, 1) to reduce typing mistakes."
  ],
  "sample": "16",
  "example_note": "A 16-character password with symbols is effectively unguessable. Eight lowercase letters only is a different story: modern hardware can brute-force that in a short time.",
  "when": [
   "You are creating a new account and need a unique password.",
   "You are replacing a password that is reused on more than one site.",
   "You need a password for a router, a modem or a local database."
  ],
  "mistakes": [
   "Reusing one password everywhere, so a single leak opens every account.",
   "Sending the password over chat or email, or keeping it in an unprotected note.",
   "Stopping at 8 characters, which is no longer enough in 2026."
  ]
 }
},
{
 "slug": "percentage-calculator", "id": "percentage", "cat": "calc", "icon": "％",
 "ar": {
  "name": "حساب النسبة المئوية",
  "title": "حساب النسبة المئوية — كم يساوي 18% من مبلغ؟",
  "desc": "احسب نسبة مئوية من أي رقم فوراً، مع النتيجة مضبوطة إلى رقمين بعد الفاصلة.",
  "lead": "النسبة المئوية جزء من مئة. لحساب نسبة من رقم، اضرب الرقم في النسبة ثم اقسم على 100. الأداة تقوم بهذا مباشرة وتعطيك النتيجة، وهي كافية لحساب عمولة أو رسم أو زيادة أو حصة من مبلغ.",
  "what": [
   "يحسب النسبة من رقم: 18% من 4500 يساوي 810.",
   "يعرض النتيجة برقمين بعد الفاصلة، وهو ما تحتاجه في الفواتير.",
   "يعمل في الاتجاه المباشر فقط: من النسبة إلى القيمة. أما معرفة النسبة بين رقمين فتحتاج قسمة الجزء على الكل ثم الضرب في 100."
  ],
  "sample": "18|4500",
  "example_note": "مثال من الواقع: عمولة 18% على بيع بقيمة 4500 درهم تساوي 810 دراهم، ويبقى للبائع 3690 درهماً قبل التكاليف.",
  "when": [
   "تحسب عمولة بيع أو وساطة أو تسويق بالعمولة.",
   "تحسب زيادة في الأجر أو في سعر خدمة.",
   "تحسب حصة من ميزانية أو من أرباح شراكة."
  ],
  "mistakes": [
   "الخلط بين النسبة المئوية والنقطة المئوية: الانتقال من 4% إلى 6% هو زيادة بنقطتين، وزيادة بنسبة 50%.",
   "عكس العملية: إذا كان 810 هو 18%، فالمبلغ الأصلي هو 810 ÷ 0.18 وليس 810 × 0.18.",
   "التقريب في وسط الحساب ثم مقارنة النتيجة بفاتورة محسوبة بدقة."
  ]
 },
 "en": {
  "name": "Percentage Calculator",
  "title": "Percentage Calculator — What Is 18% of a Number?",
  "desc": "Calculate a percentage of any number instantly, rounded to two decimals.",
  "lead": "A percentage is a part of a hundred. To find a percentage of a number, multiply the number by the percentage and divide by 100. The tool does that for you, which is enough for a commission, a fee, a raise or a share of a budget.",
  "what": [
   "Finds the part: 18% of 4,500 is 810.",
   "Rounds to two decimals, the format invoices use.",
   "Works one way only: from a percentage to an amount. To find what percentage one number is of another, divide the part by the whole and multiply by 100."
  ],
  "sample": "18|4500",
  "example_note": "Real case: an 18% commission on a 4,500 dirham sale is 810 dirhams, leaving the seller 3,690 dirhams before costs.",
  "when": [
   "You are calculating a sales, referral or affiliate commission.",
   "You are applying a percentage increase to a salary or a price.",
   "You are working out a share of a budget or of partnership profit."
  ],
  "mistakes": [
   "Confusing percentage points with percent: going from 4% to 6% is two points, but a 50% increase.",
   "Reversing the calculation: if 810 is 18% of something, the total is 810 ÷ 0.18, not 810 × 0.18.",
   "Rounding in the middle of a calculation, then comparing with an invoice computed exactly."
  ]
 }
},
{
 "slug": "discount-calculator", "id": "discount", "cat": "calc", "icon": "%",
 "ar": {
  "name": "حساب الخصم",
  "title": "حساب الخصم — السعر بعد التخفيض وكم وفّرت",
  "desc": "احسب قيمة الخصم والسعر النهائي لأي منتج: أدخل السعر الأصلي والنسبة، واحصل على المبلغ المخصوم والسعر بعد الخصم.",
  "lead": "أدخل السعر الأصلي ونسبة الخصم لتحصل على قيمة الخصم والسعر النهائي. مفيد قبل الشراء وأثناء البيع، لأنه يمنعك من الحكم على العرض من حجم النسبة وحدها.",
  "what": [
   "يحسب قيمة الخصم: 25% من 1200 درهم تساوي 300 درهم.",
   "يعرض السعر النهائي بعد الخصم: 900 درهم في نفس المثال.",
   "يستعمل السعر الأصلي فقط، فلا يخلط بين السعر بعد خصم سابق والسعر الأصلي."
  ],
  "sample": "1200|25",
  "example_note": "منتج بـ1200 درهم عليه خصم 25%: قيمة الخصم 300 درهم، والسعر النهائي 900 درهم. وإذا أضفت الضريبة بعد الخصم، تُحسب على 900 لا على 1200.",
  "when": [
   "تقارن عرضين بنسبتي خصم مختلفتين على نفس المنتج.",
   "تحسب سعر البيع النهائي قبل إعداد فاتورة.",
   "تتحقق من خصم ظهر في صفحة دفع وتريد التأكد من الحساب."
  ],
  "mistakes": [
   "جمع نسبتي خصم متتاليتين: خصم 20% ثم 20% آخر ليس 40%، بل 36% من السعر الأصلي.",
   "حساب الضريبة على السعر الأصلي بعد الخصم، فتظهر فاتورة أعلى من المتوقع.",
   "مقارنة الخصم بسعر «أصلي» رفعه البائع قبل التخفيض."
  ]
 },
 "en": {
  "name": "Discount Calculator",
  "title": "Discount Calculator — Sale Price and Amount Saved",
  "desc": "Find the discount amount and the final price for any product.",
  "lead": "Enter the original price and the discount rate to get the amount saved and the final price. Useful before you buy and when you sell, because it stops you judging an offer by the size of the percentage alone.",
  "what": [
   "Calculates the discount: 25% off 1,200 dirhams is 300 dirhams.",
   "Shows the final price: 900 dirhams in the same example.",
   "Uses the original price only, so a previous discount does not get mixed in."
  ],
  "sample": "1200|25",
  "example_note": "A 1,200 dirham product at 25% off: 300 dirhams off, final price 900. Tax added after the discount is charged on 900, not on 1,200.",
  "when": [
   "You are comparing two different discounts on the same product.",
   "You need the final selling price before writing an invoice.",
   "You want to check a discount shown at checkout."
  ],
  "mistakes": [
   "Adding two discounts together: 20% then another 20% is 36% off, not 40%.",
   "Charging tax on the original price after a discount, which produces a higher invoice than expected.",
   "Comparing against an 'original' price the seller raised just before the sale."
  ]
 }
},
]
