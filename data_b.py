# -*- coding: utf-8 -*-
# Tools 9-15: Arabic + English page content.
TOOLS_B = [
{
 "slug": "profit-margin-calculator", "id": "profit", "cat": "calc", "icon": "↗",
 "ar": {
  "name": "هامش الربح",
  "title": "حساب هامش الربح — الربح ونسبته من الإيراد",
  "desc": "احسب الربح وهامش الربح من الإيراد والتكلفة، مع النسبة المئوية.",
  "lead": "هامش الربح يخبرك كم يبقى من كل مئة درهم بيع بعد طرح التكلفة. الأداة تحسب الربح بطرح التكلفة من الإيراد، ثم تحسب الهامش كنسبة من الإيراد، وهي النسبة التي تستعملها المحاسبة والتسعير.",
  "what": [
   "يحسب الربح: الإيراد ناقص التكلفة.",
   "يحسب الهامش: الربح مقسوماً على الإيراد ثم مضروباً في 100.",
   "يعتمد التكلفة التي تدخلها، فإن أدخلت التكلفة المباشرة فقط فالهامش هامش إجمالي."
  ],
  "sample": "15000|11000",
  "example_note": "إيراد 15,000 درهم وتكلفة 11,000 درهم: الربح 4,000 درهم، والهامش 26.67% من الإيراد. أي أن كل 100 درهم بيع تترك لك 26.67 درهماً قبل المصاريف الثابتة.",
  "when": [
   "تسعير منتج جديد وتريد معرفة الهامش قبل الإعلان عن السعر.",
   "مقارنة منتجين أو قناتي بيع لمعرفة أيهما أكثر ربحية.",
   "تقييم حملة إعلانية: هل الإيراد بعد الإعلان يترك هامشاً معقولاً؟"
  ],
  "mistakes": [
   "الخلط بين الهامش والزيادة على التكلفة: نفس المثال يعطي زيادة 36.36% على التكلفة، وهي نسبة مختلفة عن 26.67%.",
   "نسيان التكاليف الثابتة (الكراء، الاشتراكات، الإعلان)، فيبدو الهامش مرتفعاً والربح الحقيقي ضعيفاً.",
   "حساب الهامش بالقسمة على التكلفة بدل الإيراد، فتظهر نسبة أعلى من الحقيقة."
  ]
 },
 "en": {
  "name": "Profit Margin",
  "title": "Profit Margin Calculator — Profit and Margin Percentage",
  "desc": "Calculate profit and profit margin from revenue and cost.",
  "lead": "Profit margin tells you what is left of every hundred you sell after cost. The tool subtracts cost from revenue to get profit, then expresses that profit as a share of revenue, which is the number accounting and pricing use.",
  "what": [
   "Profit: revenue minus cost.",
   "Margin: profit divided by revenue, times 100.",
   "The cost you enter decides the meaning: direct cost only gives a gross margin."
  ],
  "sample": "15000|11000",
  "example_note": "Revenue 15,000 dirhams with cost 11,000: profit 4,000, margin 26.67% of revenue. Every 100 dirhams sold leaves 26.67 before fixed costs.",
  "when": [
   "Pricing a new product and checking the margin before you publish the price.",
   "Comparing two products or two sales channels.",
   "Checking whether an ad campaign still leaves a workable margin."
  ],
  "mistakes": [
   "Confusing margin with markup: the same example is a 36.36% markup on cost, a different number.",
   "Leaving out fixed costs (rent, subscriptions, ads), so the margin looks healthy while real profit is thin.",
   "Dividing by cost instead of revenue, which inflates the percentage."
  ]
 }
},
{
 "slug": "vat-calculator", "id": "vat", "cat": "calc", "icon": "＋",
 "ar": {
  "name": "حساب الضريبة (TVA)",
  "title": "حساب الضريبة على القيمة المضافة — إضافة أو استخراج",
  "desc": "أضف الضريبة إلى سعر أو استخرجها من سعر شامل، مع المبلغ الصافي.",
  "lead": "الضريبة على القيمة المضافة إما تُضاف إلى سعر صافٍ، وإما تكون مضمّنة في سعر نهائي. الحالتان تحتاجان حسابين مختلفين، والأداة تعطيك الاثنين: إضافة الضريبة، أو استخراجها من سعر يشملها.",
  "what": [
   "وضع «إضافة»: يحسب الضريبة من السعر الصافي ويضيفها إليه.",
   "وضع «استخراج»: يقسم السعر الشامل على (1 + النسبة) للحصول على الصافي، والفرق هو الضريبة.",
   "يعرض المبلغين معاً: الضريبة والصافي أو المجموع، حسب الوضع."
  ],
  "sample": "2000|20",
  "example_note": "سعر صافٍ 2,000 درهم بنسبة 20%: الضريبة 400 درهم والمجموع 2,400 درهم. وعكسياً، سعر شامل 2,400 درهم بنفس النسبة يعطي صافياً 2,000 درهم وضريبة 400 درهم.",
  "when": [
   "تعدّ فاتورة وتحتاج فصل الصافي عن الضريبة.",
   "تتحقق من فاتورة مشتراة وتريد معرفة كم منها ضريبة.",
   "تقارن سعراً بضريبة بسعر بدون ضريبة قبل اتخاذ قرار شراء."
  ],
  "mistakes": [
   "إضافة الضريبة مرتين حين يكون السعر المدخل شاملاً أصلاً.",
   "حساب الضريبة على السعر الشامل بدل استخراجها بالقسمة، فتظهر أعلى من الحقيقة.",
   "افتراض نسبة واحدة لكل الحالات: النسبة تختلف حسب النشاط وتتغير بالقانون، فاستعمل النسبة المكتوبة في فاتورتك أو راجع إدارة الضرائب."
  ]
 },
 "en": {
  "name": "VAT Calculator",
  "title": "VAT Calculator — Add or Remove Tax From a Price",
  "desc": "Add VAT to a net price or extract it from a price that already includes it.",
  "lead": "VAT is either added to a net price or already inside a final price. Those are two different calculations, and this tool does both: add the tax, or pull it out of a price that includes it.",
  "what": [
   "Add mode: calculates the tax from the net price and adds it.",
   "Remove mode: divides the gross price by (1 + rate) to get the net, and the difference is the tax.",
   "Shows both numbers: the tax and either the total or the net, depending on the mode."
  ],
  "sample": "2000|20",
  "example_note": "A net price of 2,000 at 20% gives 400 in tax and a total of 2,400. The other way: a gross price of 2,400 at the same rate gives a net of 2,000 and 400 in tax.",
  "when": [
   "You are writing an invoice and need net and tax separated.",
   "You are checking a receipt and want to know how much of it is tax.",
   "You are comparing a price with tax against one without."
  ],
  "mistakes": [
   "Adding tax to a price that already includes it.",
   "Charging tax on the gross amount instead of dividing it out, which overstates the tax.",
   "Assuming one rate for everything. Rates depend on the activity and change with the law, so use the rate printed on your invoice or check with the tax authority."
  ]
 }
},
{
 "slug": "loan-payment-calculator", "id": "loan", "cat": "calc", "icon": "▤",
 "ar": {
  "name": "قسط القرض",
  "title": "حساب قسط القرض — القسط الشهري والتكلفة الإجمالية",
  "desc": "قدّر القسط الشهري لقرض بفائدة ثابتة، ومجموع ما ستدفعه على مدى المدة.",
  "lead": "القسط الشهري لقرض بفائدة ثابتة يُحسب بمعادلة الأقساط المتساوية، حيث يكون كل قسط بنفس المبلغ ويختلف توزيعه بين فائدة ورأس مال. الأداة تعطيك القسط ومجموع ما ستدفعه على مدى المدة.",
  "what": [
   "يحسب القسط الشهري الثابت من المبلغ والفائدة السنوية والمدة بالسنوات.",
   "يعرض مجموع ما ستدفعه، والفرق بينه وبين المبلغ الأصلي هو الفوائد.",
   "لا يحسب التأمين ولا رسوم الملف ولا مصاريف البنك."
  ],
  "sample": "120000|6|5",
  "example_note": "قرض 120,000 درهم بفائدة 6% سنوياً لمدة 5 سنوات: القسط الشهري نحو 2,319.68 درهماً، والمجموع نحو 139,180.80 درهماً، أي نحو 19,180.80 درهماً فوائد على مدى المدة.",
  "when": [
   "تقارن عرضين من بنكين قبل التوقيع.",
   "تعرف كم يمكنك أن تتحمّل شهرياً قبل طلب التمويل.",
   "تخطّط لشراء سيارة أو تجهيز مشروع صغير."
  ],
  "mistakes": [
   "مقارنة العروض بالقسط الشهري وحده: مدة أطول تخفّض القسط وترفع التكلفة الإجمالية.",
   "نسيان التأمين ورسوم الملف، وهي تغيّر التكلفة الحقيقية بشكل ملموس.",
   "افتراض أن الفائدة ستبقى ثابتة طوال المدة، بينما بعض العقود بفائدة متغيرة."
  ]
 },
 "en": {
  "name": "Loan Payment",
  "title": "Loan Payment Calculator — Monthly Payment and Total Cost",
  "desc": "Estimate the monthly payment on a fixed-rate loan and the total you will repay.",
  "lead": "A fixed-rate loan is repaid in equal monthly instalments, where each payment covers interest and principal in changing proportions. The tool gives you the instalment and the total you will repay over the term.",
  "what": [
   "Calculates the fixed monthly payment from amount, annual rate and term in years.",
   "Shows the total repaid; the difference from the amount borrowed is the interest.",
   "Does not include insurance, arrangement fees or bank charges."
  ],
  "sample": "120000|6|5",
  "example_note": "120,000 dirhams at 6% a year over 5 years: about 2,319.68 a month, about 139,180.80 in total, of which roughly 19,180.80 is interest.",
  "when": [
   "You are comparing two bank offers before signing.",
   "You want to know what monthly payment you can carry.",
   "You are planning a car purchase or equipment for a small business."
  ],
  "mistakes": [
   "Comparing offers on the monthly payment alone: a longer term lowers the payment and raises the total cost.",
   "Ignoring insurance and arrangement fees, which change the real cost noticeably.",
   "Assuming the rate stays fixed, when some contracts are variable."
  ]
 }
},
{
 "slug": "compound-interest-calculator", "id": "compound", "cat": "calc", "icon": "∑",
 "ar": {
  "name": "الفائدة المركبة",
  "title": "حساب الفائدة المركبة — نمو الادخار مع الوقت",
  "desc": "قدّر قيمة ادخارك بعد سنوات مع فائدة مركبة سنوية وإضافة سنوية اختيارية.",
  "lead": "الفائدة المركبة تعني أن الفائدة تُضاف إلى الرصيد، ثم تُحسب عليها فائدة في السنة الموالية. الفرق عن الفائدة البسيطة يكبر مع الوقت، وهو ما يجعل السنوات الأولى أهم من المبلغ الكبير في البداية.",
  "what": [
   "يضيف الفائدة إلى الرصيد في نهاية كل سنة ثم يعيد حساب الفائدة على الرصيد الجديد.",
   "يضيف مساهمتك السنوية بعد الفائدة، وهي طريقة الادخار المنتظم.",
   "يعرض القيمة النهائية ومجموع ما أودعته، والفرق بينهما هو ما ربحته."
  ],
  "sample": "10000|6|10|1200",
  "example_note": "بداية بـ10,000 درهم، فائدة 6% سنوياً، وإضافة 1,200 درهم كل سنة لمدة 10 سنوات: القيمة النهائية نحو 33,725.43 درهماً، بينما ما أودعته هو 22,000 درهم فقط.",
  "when": [
   "تخطّط للادخار لسنوات وتريد معرفة ما قد يصل إليه المبلغ.",
   "تقارن بين ادخار شهري في حساب بفائدة بسيطة واستثمار طويل المدى.",
   "تشرح لشخص أثر الوقت على الادخار بأرقام ملموسة."
  ],
  "mistakes": [
   "الخلط بين الفائدة البسيطة والمركبة، فتقل النتيجة كثيراً في المدى الطويل.",
   "إهمال التضخم والرسوم: 6% اسمياً قد تكون أقل بكثير بعد خصم التضخم.",
   "افتراض عائد ثابت كل سنة، وهذا لا يحدث في الاستثمار الحقيقي."
  ]
 },
 "en": {
  "name": "Compound Interest",
  "title": "Compound Interest Calculator — Growth Over Time",
  "desc": "Estimate the future value of savings with annual compounding and optional yearly contributions.",
  "lead": "Compounding means interest is added to the balance, and next year's interest is calculated on the larger balance. The gap against simple interest grows with time, which is why early years matter more than a big starting amount.",
  "what": [
   "Adds interest to the balance each year, then recalculates on the new balance.",
   "Adds your yearly contribution after the interest, which matches regular saving.",
   "Shows the final value next to the total you paid in, so you can see the growth."
  ],
  "sample": "10000|6|10|1200",
  "example_note": "Starting with 10,000 at 6% a year and adding 1,200 each year for 10 years: about 33,725.43 at the end, against 22,000 contributed.",
  "when": [
   "You are planning long-term savings and want to see the likely end value.",
   "You are comparing a savings account with a long-term investment.",
   "You want to show someone the effect of time with concrete numbers."
  ],
  "mistakes": [
   "Confusing simple and compound interest, which understates long-run results badly.",
   "Ignoring inflation and fees: a nominal 6% can be far less in real terms.",
   "Assuming a constant return every year, which real investments do not deliver."
  ]
 }
},
{
 "slug": "unit-converter", "id": "units", "cat": "calc", "icon": "⇄",
 "ar": {
  "name": "محوّل الوحدات",
  "title": "محوّل الوحدات — الطول والوزن ودرجة الحرارة",
  "desc": "حوّل بين الكيلومتر والميل، والكيلوغرام والرطل، والسنتمتر والإنش، والمئوية والفهرنهايت.",
  "lead": "تحويل الوحدات ضروري عند التعامل مع وصف منتج أجنبي أو وزن شحنة أو وصفة مكتوبة بوحدات أخرى. الأداة تحوّل الوحدات الأكثر استعمالاً في الحياة اليومية بدقة أربعة أرقام بعد الفاصلة.",
  "what": [
   "الطول: كيلومتر إلى ميل والعكس، وسنتمتر إلى إنش والعكس.",
   "الوزن: كيلوغرام إلى رطل والعكس.",
   "الحرارة: مئوية إلى فهرنهايت والعكس، وهي الوحيدة التي لا تمر بالصفر بنفس الطريقة."
  ],
  "sample": "42|km",
  "example_note": "42 كيلومتراً تساوي 26.0976 ميلاً. و75 كيلوغراماً تساوي 165.3465 رطلاً. و30 درجة مئوية تساوي 86 درجة فهرنهايت.",
  "when": [
   "تقرأ وصف منتج أو مواصفة تقنية بوحدات لا تستعملها.",
   "تحسب وزن شحنة أو حقيبة قبل السفر.",
   "تتابع وصفة أو خطة تدريب مكتوبة بوحدات أخرى."
  ],
  "mistakes": [
   "عكس اتجاه التحويل: القسمة بدل الضرب، فتخرج النتيجة بعيدة جداً.",
   "خلط الرطل بالكيلوغرام في الشحن الجوي، وهو خطأ مكلف.",
   "التقريب في منتصف السلسلة ثم تحويل النتيجة مرة أخرى."
  ]
 },
 "en": {
  "name": "Unit Converter",
  "title": "Unit Converter — Length, Weight and Temperature",
  "desc": "Convert between kilometres and miles, kilograms and pounds, centimetres and inches, Celsius and Fahrenheit.",
  "lead": "Unit conversion matters when you read a product spec, weigh a shipment or follow a recipe written in units you do not use. This tool converts the units people actually need, to four decimal places.",
  "what": [
   "Length: kilometres to miles and back, centimetres to inches and back.",
   "Weight: kilograms to pounds and back.",
   "Temperature: Celsius to Fahrenheit and back, the one case that is not a simple multiplication."
  ],
  "sample": "42|km",
  "example_note": "42 kilometres is 26.0976 miles. 75 kilograms is 165.3465 pounds. 30 degrees Celsius is 86 Fahrenheit.",
  "when": [
   "You read a product listing or a datasheet in unfamiliar units.",
   "You are working out the weight of a shipment or a bag before flying.",
   "You are following a recipe or a training plan written in other units."
  ],
  "mistakes": [
   "Converting the wrong way: dividing where you should multiply.",
   "Mixing pounds and kilograms in air freight, an expensive error.",
   "Rounding mid-way, then converting the rounded value again."
  ]
 }
},
{
 "slug": "date-difference-calculator", "id": "dates", "cat": "calc", "icon": "▦",
 "ar": {
  "name": "الفرق بين تاريخين",
  "title": "حساب الفرق بين تاريخين — عدد الأيام بينهما",
  "desc": "احسب عدد الأيام بين تاريخين تقويميين، مثل مدة عقد أو موعد قادم.",
  "lead": "عدد الأيام بين تاريخين سؤال متكرر: مدة عقد، مهلة قانونية، أيام متبقية لموعد. الأداة تحسب الفرق بين تاريخين بالاعتماد على التقويم الميلادي، وتشمل السنوات الكبيسة تلقائياً.",
  "what": [
   "يحسب الفرق الكلي بالأيام بين تاريخ البداية وتاريخ النهاية.",
   "يتعامل مع السنوات الكبيسة والأشهر ذات 30 و31 يوماً بشكل صحيح.",
   "يعرض الفرق كرقم موجب في كل الحالات، حتى لو عكست التاريخين."
  ],
  "sample": "2026-01-01|2026-03-15",
  "example_note": "من 1 يناير 2026 إلى 15 مارس 2026: 73 يوماً. يناير 30 يوماً متبقياً، وفبراير 28 يوماً، ثم 15 يوماً من مارس.",
  "when": [
   "تحسب مدة عقد أو إيجار أو مهلة إلغاء.",
   "تعرف كم يوماً بقي لموعد أو لتاريخ تسليم.",
   "تحسب مدة إقامة أو صلاحية تأشيرة أو وثيقة."
  ],
  "mistakes": [
   "احتساب يوم البداية ويوم النهاية معاً، فتزيد النتيجة يوماً.",
   "نسيان السنة الكبيسة: فبراير 29 يوماً في 2024 و2028، لا 28.",
   "الخلط بين الأيام التقويمية وأيام العمل، والأداة تحسب التقويمية فقط."
  ]
 },
 "en": {
  "name": "Date Difference",
  "title": "Date Difference Calculator — Days Between Two Dates",
  "desc": "Count the days between two calendar dates, such as a contract term or a deadline.",
  "lead": "Days between two dates comes up constantly: a contract term, a legal notice period, days left before a deadline. This tool counts calendar days in the Gregorian calendar and handles leap years automatically.",
  "what": [
   "Counts total days between the start date and the end date.",
   "Handles leap years and 30 and 31 day months correctly.",
   "Returns a positive number even if you enter the dates the other way round."
  ],
  "sample": "2026-01-01|2026-03-15",
  "example_note": "From 1 January 2026 to 15 March 2026 is 73 days: 30 remaining days of January, 28 in February, then 15 in March.",
  "when": [
   "You are calculating a contract, rental or cancellation period.",
   "You want to know how many days are left before a deadline.",
   "You are working out a stay, a visa or a document's validity."
  ],
  "mistakes": [
   "Counting both the start and the end day, which adds a day.",
   "Forgetting leap years: February has 29 days in 2024 and 2028.",
   "Confusing calendar days with working days. This tool counts calendar days only."
  ]
 }
},
{
 "slug": "image-resizer", "id": "image", "cat": "image", "icon": "▧",
 "ar": {
  "name": "تصغير الصور",
  "title": "تصغير الصور — تغيير الأبعاد داخل المتصفح",
  "desc": "صغّر صورة إلى العرض والارتفاع الذي تريد، مع الحفاظ على النسبة، وتحميلها مباشرة.",
  "lead": "الصور الكبيرة تُبطئ الصفحة وتستهلك بيانات الزائر. هذه الأداة تصغّر الصورة داخل متصفحك دون رفعها إلى أي سيرفر، وتحافظ على النسبة بين العرض والارتفاع حتى لا تتشوّه الصورة.",
  "what": [
   "تقرأ الصورة من جهازك وتعيد رسمها بالأبعاد الجديدة داخل المتصفح.",
   "خيار «الحفاظ على النسبة» يضبط الارتفاع تلقائياً من العرض، والعكس.",
   "تحمّل النتيجة كملف PNG على جهازك."
  ],
  "sample": "4000|3000|1200",
  "example_note": "صورة 4000×3000 بكسل، إذا أدخلت عرض 1200 مع الحفاظ على النسبة، تصبح 1200×900 بكسل، أي نفس الشكل بحجم أصغر بكثير في الصفحة.",
  "when": [
   "تجهّز صوراً لمقال أو صفحة منتج وتريد أبعاداً مناسبة للشاشة.",
   "تريد تقليل حجم الرفع على موقع أو تطبيق محدود.",
   "تحتاج نسخة أصغر من صورة للاستعمال في قائمة أو بطاقة."
  ],
  "mistakes": [
   "إدخال العرض والارتفاع معاً بدون النسبة، فتتشوّه الصورة.",
   "توقّع أن التصغير يعيد التفاصيل المفقودة: التصغير لا يسترجع الجودة.",
   "رفع صورة ضخمة إلى السيرفر ثم تصغيرها، بينما التصغير قبل الرفع يوفّر الوقت والبيانات."
  ]
 },
 "en": {
  "name": "Image Resizer",
  "title": "Image Resizer — Change Dimensions in Your Browser",
  "desc": "Resize an image to the width and height you need, keep the aspect ratio and download it.",
  "lead": "Large images slow pages down and burn visitors' data. This tool resizes the image inside your browser, without uploading it anywhere, and keeps the aspect ratio so the picture does not stretch.",
  "what": [
   "Reads the image from your device and redraws it at the new dimensions in the browser.",
   "The keep-ratio option sets the height from the width automatically, or the other way round.",
   "Downloads the result as a PNG file."
  ],
  "sample": "4000|3000|1200",
  "example_note": "A 4000×3000 image resized to a 1200 width with the ratio kept becomes 1200×900: same shape, far lighter on the page.",
  "when": [
   "You are preparing images for an article or a product page.",
   "You need to stay under an upload limit on a site or app.",
   "You want a smaller copy for a list, card or thumbnail."
  ],
  "mistakes": [
   "Setting width and height together without the ratio, which stretches the image.",
   "Expecting shrinking to restore detail. It cannot bring back what is not there.",
   "Uploading a huge file and resizing it later, when resizing first saves time and data."
  ]
 }
},
]
