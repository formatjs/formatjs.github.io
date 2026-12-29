import{n as e,t}from"./index-BhfZuehI.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`مكتبة تكميلية لواجهة Intl.DateTimeFormat مختبرة عبر `,n.jsx(r.a,{href:`https://github.com/tc39/test262`,children:`مجموعة اختبارات مطابقة ECMAScript الرسمية`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-datetimeformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-datetimeformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-datetimeformat`,alt:`size`})]}),`
`,n.jsx(i,{type:`caution`,children:n.jsx(r.p,{children:`التقويمان الميلادي وISO 8601 مدمجان. أما التقاويم الأخرى فتتطلب وحدات اختيارية
وأنماط لغة محلية؛ وتعود طلبات التقاويم غير المحمّلة كبديل احتياطي إلى تقويم
محمّل.`})}),`
`,n.jsxs(r.p,{children:[`تستخدم سلاسل `,n.jsx(r.code,{children:`timeZone`}),` الخاصة بالإزاحة صيغ الساعة/الدقيقة مثل `,n.jsx(r.code,{children:`+05:30`}),`.`]}),`
`,n.jsx(r.p,{children:`تحتفظ حزم المناطق الزمنية بالتحولات التاريخية والقواعد المستقبلية المتكررة من
ملفات IANA TZif. ويستمر التوقيت الصيفي (DST) بعد عام 2100 باستخدام قواعد الإصدار المثبّت؛
وتتطلب التغييرات القانونية اللاحقة بيانات مناطق زمنية محدّثة.`}),`
`,n.jsxs(r.h2,{id:`التوافق-مع-مواصفات-ecma-402`,children:[`التوافق مع مواصفات ECMA-402`,n.jsx(r.a,{className:`header-link`,href:`#التوافق-مع-مواصفات-ecma-402`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تلتقط ذاكرات التخزين المؤقت للفتحات الخاصة واللغات المحلية والأنماط دوال WeakMap الخاصة بها عند
تحميل الوحدات.`}),`
`,n.jsxs(r.p,{children:[`تُنفذ هذه الحزمة واجهة `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`. راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير المطابقة`}),` للاطلاع على التغطية المختبرة والقيود المعروفة.`]}),`
`,n.jsxs(r.p,{children:[`يحافظ تصيير الأنماط على الحقول غير المعروفة كأجزاء من نوع `,n.jsx(r.code,{children:`unknown`}),`. وتحتفظ الحقول ذات الخانتين
بآخر نقطتي ترميز Unicode فيها، بما في ذلك الأرقام التكميلية.`]}),`
`,n.jsxs(r.p,{children:[`تتبع سنوات عرض التقويم غير الموجبة
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-formatdatetimepattern`,children:`ECMA-402 §11.5.4 الخطوة 15.f.iv`}),`:
حيث تكون السنة المعروضة هي `,n.jsx(r.code,{children:`1 - year`}),`. فعلى سبيل المثال، تُعرض السنة البوذية 0 كـ 1؛
بينما تعرض ICU الأصلية حالياً 0. وتحتفظ الحسابات التقويمية بسنتها الأصلية.
وتحتفظ سجلات الوقت المحلي الميلادي/ISO بالسنوات الفلكية ذات الإشارة بموجب
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-datetimeformat-tolocaltime-records`,children:`§11.5.12 الجدول 17`}),`؛
ويحوّل التنسيق السنة 0 إلى 1 قبل الميلاد والسنة −1 إلى 2 قبل الميلاد.`]}),`
`,n.jsxs(r.p,{children:[`يتبع التحليل الداخلي لأنماط اللغات المحلية `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-partitionpattern`,children:`ECMA-402 §9.2.15`}),`
باستخدام عمليات السلاسل النصية الملتقطة. ولا تزال المطابقة الكاملة للمنسّق قيد التتبع
في التقرير أعلاه.`]}),`
`,n.jsxs(r.p,{children:[`يتبع تخصيص نتائج `,n.jsx(r.code,{children:`formatToParts`}),`
`,n.jsx(r.a,{href:`https://tc39.es/ecma262/#sec-arraycreate`,children:`ECMA-262 §10.4.2.2 ArrayCreate`}),`.
ويملك كل جزء مُرجع خصائص بيانات خاصة به قابلة للكتابة والتعداد والتهيئة لكل من `,n.jsx(r.code,{children:`type`}),`
و`,n.jsx(r.code,{children:`value`}),`.`]}),`
`,n.jsxs(r.p,{children:[`كما يشغّل كل من TypeScript وRust مقارنات لقطات مستقلة مع ICU4J 79.1 في
Bazel CI: بواقع 12,808 حالة تغطي 17 لغة محلية وتقاويم وأنظمة ترقيم والتوقيت الصيفي
والأنماط وأجزاء الثانية وأجزاء النطاقات. وتحتفظ اللقطات بأدلة ICU4J وICU4C الخام، بما في ذلك الفروقات التي يتطلبها
ECMA-402؛ ولا تعني تطابقاً كاملاً مع ICU. راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/crates/intl_datetimeformat/tests`,children:`تغطية اللقطات`}),`.
ويتحقق ICU4C 79 بشكل مستقل من 145 سلسلة نطاق لحدود فترات اليوم مقابل
ICU4J، بما في ذلك ساعات 12/24 ساعة وفترات اليوم المرنة الصريحة. كما يلتقط التدقيق الكامل
سلاسل وأجزاء ICU4C لـ 5,678 نطاقاً. وتفشل الفروقات غير المصنّفة
في التدقيق؛ وتتحقق أدلة حقول الأطراف من تصحيحات المواصفة. وتتوسع قوالب النطاقات المولّدة
قبل المطابقة؛ وتحمي اختبارات حجم الحزمة من تضخم بيانات اللغات المحلية.`]}),`
`,n.jsxs(r.h3,{id:`الميزات-المنفّذة`,children:[`الميزات المنفّذة`,n.jsx(r.a,{className:`header-link`,href:`#الميزات-المنفّذة`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`-الدوال-الأساسية`,children:[`✅ الدوال الأساسية`,n.jsx(r.a,{className:`header-link`,href:`#-الدوال-الأساسية`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`format(date)`})}),` - تنسيق تاريخ/وقت واحد`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatToParts(date)`})}),` - تنسيق تاريخ/وقت وإرجاع مصفوفة من الأجزاء`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRange(startDate, endDate)`})}),` - تنسيق نطاق تاريخي (`,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`المقترح`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRangeToParts(startDate, endDate)`})}),` - تنسيق نطاق تاريخي وإرجاع مصفوفة من الأجزاء مع إسناد المصدر`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` - إرجاع خيارات التنسيق المحلولة`]}),`
`]}),`
`,n.jsx(r.p,{children:`يمكن أن تستخدم أنماط النطاقات عروض حقول مختلفة عن أنماط التاريخ الفردي.
وتعيد النطاقات المطوية استخدام مخرجات التاريخ الفردي. وتستخدم الحقول المشتركة طرف البداية.`}),`
`,n.jsxs(r.h4,{id:`مدخلات-temporal`,children:[`مدخلات Temporal`,n.jsx(r.a,{className:`header-link`,href:`#مدخلات-temporal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`عندما تكون `,n.jsx(r.code,{children:`globalThis.Temporal`}),` متاحة قبل استيراد هذه المكتبة التكميلية، تقبل دوال
التنسيق الأربع جميعها قيم `,n.jsx(r.code,{children:`Temporal.PlainDate`}),` و`,n.jsx(r.code,{children:`PlainDateTime`}),` و`,n.jsx(r.code,{children:`PlainTime`}),`
و`,n.jsx(r.code,{children:`PlainYearMonth`}),` و`,n.jsx(r.code,{children:`PlainMonthDay`}),` و`,n.jsx(r.code,{children:`Instant`}),`. وتستخدم القيم المجردة حقول
الساعة الجدارية الخاصة بها؛ بينما تستخدم `,n.jsx(r.code,{children:`Instant`}),` المنطقة الزمنية للمنسّق. ويجب أن يكون لطرفي النطاق
النوع نفسه من Temporal. وتُرفض `,n.jsx(r.code,{children:`ZonedDateTime`}),` كما تقتضي
`,n.jsx(r.a,{href:`https://tc39.es/proposal-temporal/#sec-temporal-handledatetimevalue`,children:`مواصفة تكامل Temporal مع Intl`}),`.
ويقرأ التنسيق الدوال الجوهرية الملتقطة لـ Temporal متجاهلاً تجاوزات النسخة،
ويحوّل الحقول المدخلة دون تغيير حالة `,n.jsx(r.code,{children:`RegExp`}),` القديمة.`]}),`
`,n.jsxs(r.p,{children:[`لبيئات التشغيل التي تفتقر إلى Temporal الأصلي، ثبّت
`,n.jsx(r.a,{href:`/docs/polyfills/temporal`,children:n.jsx(r.code,{children:`@formatjs/temporal`})}),` وحمّله أولاً:`]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`تختار الخيارات الحقول ذات الصلة بنوع المدخل فقط. وتُطلق الخيارات غير المتقاطعة
خطأ `,n.jsx(r.code,{children:`TypeError`}),`؛ وتُطلق التقاويم غير المتوافقة خطأ `,n.jsx(r.code,{children:`RangeError`}),`. والتقاويم المدعومة هي `,n.jsx(r.code,{children:`gregory`}),` و`,n.jsx(r.code,{children:`iso8601`}),` و`,n.jsx(r.code,{children:`buddhist`}),` و`,n.jsx(r.code,{children:`coptic`}),`
و`,n.jsx(r.code,{children:`ethiopic`}),` و`,n.jsx(r.code,{children:`ethioaa`}),` و`,n.jsx(r.code,{children:`roc`}),` و`,n.jsx(r.code,{children:`indian`}),` و`,n.jsx(r.code,{children:`islamic-civil`}),` و`,n.jsx(r.code,{children:`islamic-tbla`}),` و`,n.jsx(r.code,{children:`islamic-umalqura`}),` و`,n.jsx(r.code,{children:`persian`}),`
و`,n.jsx(r.code,{children:`japanese`}),` و`,n.jsx(r.code,{children:`hebrew`}),` و`,n.jsx(r.code,{children:`chinese`}),` و`,n.jsx(r.code,{children:`dangi`}),`. وتتطلب `,n.jsx(r.code,{children:`PlainYearMonth`}),` و`,n.jsx(r.code,{children:`PlainMonthDay`}),`
أن يتطابق تقويم المنسّق تماماً، بما في ذلك `,n.jsx(r.code,{children:`iso8601`}),`.
ويتم تقييس الأسماء المستعارة للتقاويم؛ إذ يختار `,n.jsx(r.code,{children:`calendar: 'islamicc'`}),` التقويم `,n.jsx(r.code,{children:`islamic-civil`}),`.`]}),`
`,n.jsxs(r.h4,{id:`-خيارا-datestyle-وtimestyle`,children:[`✅ خيارا dateStyle وtimeStyle`,n.jsx(r.a,{className:`header-link`,href:`#-خيارا-datestyle-وtimestyle`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`المقترح`}),`: `,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`Intl.DateTimeFormat dateStyle & timeStyle`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`القيم`}),`: `,n.jsx(r.code,{children:`'full'`}),`، `,n.jsx(r.code,{children:`'long'`}),`، `,n.jsx(r.code,{children:`'medium'`}),`، `,n.jsx(r.code,{children:`'short'`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`الاستخدام`}),`: يمكن استخدامهما بشكل منفرد أو معاً لتنسيق سريع للتاريخ والوقت`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`مثال`}),`:`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`الاستيراد-العام`,children:[`الاستيراد العام`,n.jsx(r.a,{className:`header-link`,href:`#الاستيراد-العام`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`dateStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`timeStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'short'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`لا يتضمن الاستيراد العام تصريحات أنواع TypeScript.
لمشاريع TypeScript، نوصي باستخدام استيراد وحدات ES بدلاً من ذلك.`}),n.jsx(r.p,{children:`إذا اخترت استخدام الاستيراد العام، فلتجنب أخطاء الأنواع، يجب عليك تضمين ملفات تصريح الأنواع المقابلة (.d.ts) يدوياً في مشروعك.`})]}),`
`,n.jsxs(r.h4,{id:`وحدات-es`,children:[`وحدات ES`,n.jsx(r.a,{className:`header-link`,href:`#وحدات-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`dateStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`timeStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'short'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,n.jsxs(r.h4,{id:`-خيارات-timezonename-الموسّعة`,children:[`✅ خيارات timeZoneName الموسّعة`,n.jsx(r.a,{className:`header-link`,href:`#-خيارات-timezonename-الموسّعة`,children:`#`})]}),`
`,n.jsx(r.p,{children:`يحافظ تنسيق المناطق الزمنية التاريخية على أسماء CLDR المباشرة قبل عام 1970
ويضمّن ثواني الإزاحة عند العودة كبديل احتياطي إلى أسماء GMT الموطّنة.`}),`
`,n.jsxs(r.p,{children:[`جميع قيم `,n.jsx(r.code,{children:`timeZoneName`}),` الست مدعومة:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'short'`})}),` - تنسيق قياسي مختصر (مثل "EST"، "PST")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'long'`})}),` - تنسيق قياسي طويل (مثل "Eastern Standard Time")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'shortOffset'`})}),` - تنسيق مختصر مع إزاحة UTC (مثل "GMT-5")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'longOffset'`})}),` - تنسيق طويل مع إزاحة UTC (مثل "GMT-05:00")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'shortGeneric'`})}),` - تنسيق عام مختصر غير مرتبط بموقع (مثل "ET"، "PT")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'longGeneric'`})}),` - تنسيق عام طويل غير مرتبط بموقع (مثل "Eastern Time")`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`-ميزات-إضافية`,children:[`✅ ميزات إضافية`,n.jsx(r.a,{className:`header-link`,href:`#-ميزات-إضافية`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`dayPeriod`}),` - تنسيق فترات اليوم (`,n.jsx(r.code,{children:`'narrow'`}),`، `,n.jsx(r.code,{children:`'short'`}),`، `,n.jsx(r.code,{children:`'long'`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`fractionalSecondDigits`}),` - التحكم في الدقة العشرية للثواني (1-3 خانات)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`era`}),` - تنسيق معلومات الحقبة (`,n.jsx(r.code,{children:`'narrow'`}),`، `,n.jsx(r.code,{children:`'short'`}),`، `,n.jsx(r.code,{children:`'long'`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`hour12`}),` و`,n.jsx(r.strong,{children:`hourCycle`}),` - التحكم في نظام 12/24 ساعة`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`دعم كامل لمناطق IANA الزمنية`}),` - أكثر من 600 منطقة زمنية مع تحولات دقيقة للتوقيت الصيفي`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`المناطق الزمنية بإزاحة UTC`}),` - دعم مباشر للإزاحات (مثل `,n.jsx(r.code,{children:`'+01:00'`}),`، `,n.jsx(r.code,{children:`'-05:30'`}),`)`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`غير-منفّذ-مقترحات-المرحلة-27---لم-تُعتمد-نهائياً-بعد`,children:[`غير منفّذ (مقترحات المرحلة 2.7 - لم تُعتمد نهائياً بعد)`,n.jsx(r.a,{className:`header-link`,href:`#غير-منفّذ-مقترحات-المرحلة-27---لم-تُعتمد-نهائياً-بعد`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`خيار eraDisplay`}),` - التحكم في إظهار الحقبة (`,n.jsx(r.code,{children:`'always'`}),`، `,n.jsx(r.code,{children:`'never'`}),`، `,n.jsx(r.code,{children:`'auto'`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`دعم monthCode`}),` - رموز أشهر ISO 8601 للتقاويم غير الميلادية`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`الميزات`,children:[`الميزات`,n.jsx(r.a,{className:`header-link`,href:`#الميزات`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`dateStyle/timeStyle`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`formatRange`})}),`
`]}),`
`,n.jsxs(r.h2,{id:`التثبيت`,children:[`التثبيت`,n.jsx(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-datetimeformat
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`المتطلبات`,children:[`المتطلبات`,n.jsx(r.a,{className:`header-link`,href:`#المتطلبات`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تتطلب هذه الحزمة القدرات التالية:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:n.jsx(r.code,{children:`Intl.getCanonicalLocales`})}),` أو `,n.jsx(r.a,{href:`intl-getcanonicallocales`,children:`المكتبة التكميلية`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:n.jsx(r.code,{children:`Intl.Locale`})}),` أو `,n.jsx(r.a,{href:`intl-locale`,children:`المكتبة التكميلية`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` مع `,n.jsx(r.code,{children:`formatToParts`}),` ودعم نظام الترقيم المختار، أو `,n.jsx(r.a,{href:`intl-numberformat`,children:`المكتبة التكميلية لـ NumberFormat`}),`.`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`يدعم خيار `,n.jsx(r.code,{children:`numberingSystem`}),` وامتداد `,n.jsx(r.code,{children:`nu`}),` للغة المحلية الأنظمة الرقمية في CLDR،
بما في ذلك الأرقام التكميلية مثل Adlam. وتحتفظ الحقول ذات الخانتين
برقمين كاملين. حمّل المكتبة التكميلية لـ NumberFormat عندما يفتقر المضيف إلى
نظام الترقيم المطلوب.`]}),`
`,n.jsxs(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`عبر-polyfill-fastlyio`,children:[`عبر polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#عبر-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يمكنك استخدام `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`منشئ الروابط polyfill-fastly.io`}),` لإنشاء وسم script للمكتبة التكميلية لـ `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`. لا يتضمن الرابط المُنشأ افتراضياً أي بيانات للغات المحلية. ولإضافة بيانات اللغة المحلية، ألحق `,n.jsx(r.code,{children:`Intl.DateTimeFormat.~locale.<locale>`}),`، بالإضافة إلى بيانات اللغة المحلية لأي مكتبات تكميلية مطلوبة، بقائمة الميزات لديك. على سبيل المثال:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.DateTimeFormat, its dependencies & `en` locale data -->"}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.DateTimeFormat,Intl.DateTimeFormat.~locale.en,Intl.NumberFormat.~locale.en`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`بسيط`,children:[`بسيط`,n.jsx(r.a,{className:`header-link`,href:`#بسيط`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),` `,n.jsx(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),` `,n.jsx(r.span,{className:`token comment`,children:`// Add ALL tz data`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`تستبدل المكتبة التكميلية أيضاً `,n.jsx(r.code,{children:`Date.prototype.toLocaleString`}),`
و`,n.jsx(r.code,{children:`toLocaleDateString`}),` و`,n.jsx(r.code,{children:`toLocaleTimeString`}),` بسلوكها الموافق لـ ECMA-402،
بما في ذلك الإعدادات الافتراضية القياسية للتاريخ والوقت عند تعيين `,n.jsx(r.code,{children:`timeZone`}),` فقط. وتُرجع التواريخ غير الصالحة
`,n.jsx(r.code,{children:`"Invalid Date"`}),`. وتُطلق اللغات المحلية والخيارات غير الصالحة خطأً للتواريخ الصالحة.`]}),`
`,n.jsxs(r.p,{children:[`لا يؤثر استبدال `,n.jsx(r.code,{children:`Object.prototype.isPrototypeOf`}),` في إنشاء المنسّق.`]}),`
`,n.jsxs(r.h3,{id:`مساحات-أسماء-temporal`,children:[`مساحات أسماء Temporal`,n.jsx(r.a,{className:`header-link`,href:`#مساحات-أسماء-temporal`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تتعرّف DateTimeFormat على علامات Temporal الجوهرية، بما في ذلك مساحات الأسماء المجمّعة
بشكل منفصل. وعند تحميل مساحة اسم معزولة، سجّلها مرة واحدة قبل التنسيق:`}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsx(r.code,{className:`language-js code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`__addTemporalNamespace`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Temporal`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsx(r.p,{children:`يجري مثبّت Temporal الخاص بـ FormatJS هذا التسجيل تلقائياً. وتُلتقط القارئات
أثناء التسجيل؛ لذا لا يغيّر حجب حقول النسخة من القيمة
المنسّقة. وتعيد دوال اللغة المحلية في Temporal استخدام بيانات اللغات المحلية
والتقاويم والمناطق الزمنية المحمّلة في المنسّق.`}),`
`,n.jsxs(r.h3,{id:`التقاويم-الاختيارية`,children:[`التقاويم الاختيارية`,n.jsx(r.a,{className:`header-link`,href:`#التقاويم-الاختيارية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تتضمن المكتبة التكميلية الأساسية و`,n.jsx(r.code,{children:`locale-data/<locale>.js`}),` التقويمين الميلادي وISO 8601.
يستخدم ISO 8601 أنماط CLDR الخاصة به، بما في ذلك التواريخ الرقمية المبدوءة بالسنة مثل
`,n.jsx(r.code,{children:`2024-01-15`}),`. بينما يتبع التنسيق الميلادي ترتيب التاريخ الخاص باللغة المحلية.
وتستخدم الحزم القديمة التي تفتقر إلى أنماط ISO أنماطها الميلادية.
أما التقاويم الأخرى فتتطلب كلاً من وحدة الحسابات الخاصة بها وأسماءها وأنماطها
الموطّنة. حمّلها قبل إنشاء المنسّق:`]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword control-flow`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword control-flow`,children:`await`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Promise`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`all`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew/locale-data/en.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`calendar`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'hebrew'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`تُسجَّل وحدات التقاويم تلقائياً ويمكنها أيضاً الاصطفاف قبل تثبيت المكتبة
التكميلية. ويمكن أن تصل وحدة الحسابات وأنماط اللغة المحلية بأي ترتيب.
ولا تشارك في تفاوض التقاويم سوى التقاويم التي تم تحميل كليهما لها؛ وتعود طلبات
التقاويم غير المحمّلة كبديل احتياطي إلى تقويم محمّل. وتحتفظ المنسّقات الحالية
بالتقويم الذي اختير عند إنشائها.`}),`
`,n.jsxs(r.p,{children:[`ثبّت `,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),` لكل تقويم
تحتاجه. واستورد الحزمة ومدخلها `,n.jsx(r.code,{children:`locale-data/<locale>.js`}),` كما هو موضح أعلاه.
يتطلب ذلك `,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat`}),` بالإصدار 7.7.0 أو أحدث.`]}),`
`,n.jsx(r.p,{children:`عند الترقية من 7.7.x، استبدل عمليات الاستيراد التالية:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>.js`}),` بـ
`,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>/<locale>.js`}),` بـ
`,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>/locale-data/<locale>.js`}),`.`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`تمت إزالة `,n.jsx(r.code,{children:`add-all-calendars.js`}),`؛ استورد كل حزمة تقويم تحتاجها.
ولا تثبّت هذه الحزم `,n.jsx(r.code,{children:`globalThis.Temporal`}),`.`]}),`
`,n.jsxs(r.p,{children:[`يمكن للمزودين المخصصين استخدام واجهات التسجيل نفسها. تقبل `,n.jsx(r.code,{children:`__addCalendarData`}),`
الكائن `,n.jsx(r.code,{children:`{calendar, dateFromTime}`}),`؛ وتتلقى دالة رد النداء المللي ثانية المعدّلة حسب المنطقة الزمنية
وتُرجع `,n.jsx(r.code,{children:`{era, year, month, day}`}),` (شهر يبدأ من الصفر، ويوم يبدأ من الواحد، وسنة ضمن
الحقبة). وتقبل `,n.jsx(r.code,{children:`__addCalendarLocaleData`}),` الكائن `,n.jsx(r.code,{children:`{locale, calendar, data, formats}`}),`
مع الأسماء والأنماط بنمط CLDR لذلك التقويم. ويجب تحميل كلا السجلين
قبل إمكانية اختيار التقويم. وتُعد واجهة المزود هذه امتداداً خاصاً بـ FormatJS.`]}),`
`,n.jsx(r.p,{children:`كما تصدّر وحدات الحسابات سجل التسجيل الخاص بها للاستخدام كمكتبة مساعدة (ponyfill):`}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:`hebrew`}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`__addCalendarData`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`hebrew`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Register base locale data with __addLocaleData and calendar-specific`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// locale records with __addCalendarLocaleData when using the ponyfill directly.`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`الاستيراد-الديناميكي-واكتشاف-القدرات`,children:[`الاستيراد الديناميكي واكتشاف القدرات`,n.jsx(r.a,{className:`header-link`,href:`#الاستيراد-الديناميكي-واكتشاف-القدرات`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Parallelize CLDR data loading`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` dataPolyfills `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`@formatjs/intl-datetimeformat/locale-data/`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`.js`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Promise`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`all`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`dataPolyfills`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`إضافة-قاعدة-بيانات-المناطق-الزمنية-iana`,children:[`إضافة قاعدة بيانات المناطق الزمنية IANA`,n.jsx(r.a,{className:`header-link`,href:`#إضافة-قاعدة-بيانات-المناطق-الزمنية-iana`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تستخدم بيانات المناطق الزمنية إصدار IANA tzdb 2026f. وتبقى كوبا على UTC-04 حتى 7 نوفمبر 2027. كما يصحّح هذا الإصدار تحولات البرازيل لعامي 1965 و1966.`}),`
`,n.jsx(r.p,{children:`نوفر حزمتين معالجتين مسبقاً من مناطق IANA الزمنية:`}),`
`,n.jsxs(r.h4,{id:`full-تحتوي-على-جميع-المناطق-الزمنية-من-قاعدة-بيانات-iana`,children:[`Full: تحتوي على جميع المناطق الزمنية من قاعدة بيانات IANA`,n.jsx(r.a,{className:`header-link`,href:`#full-تحتوي-على-جميع-المناطق-الزمنية-من-قاعدة-بيانات-iana`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]})]})}),`
`,n.jsxs(r.h4,{id:`golden-تحتوي-على-مجموعة-شائعة-من-المناطق-الزمنية-من-قاعدة-بيانات-iana`,children:[`Golden: تحتوي على مجموعة شائعة من المناطق الزمنية من قاعدة بيانات IANA`,n.jsx(r.a,{className:`header-link`,href:`#golden-تحتوي-على-مجموعة-شائعة-من-المناطق-الزمنية-من-قاعدة-بيانات-iana`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-golden-tz.js'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`استخدم حقول التاريخ مع `,n.jsx(r.code,{children:`timeZoneName`}),` للحصول على تسمية مثل `,n.jsx(r.code,{children:`Jan 15, 2026, EST`}),`.
وتتطلب المناطق المسمّاة الصريحة ذات التحولات حزمة البيانات المطابقة. ويُطلق الاسم
أو الاسم المستعار غير المتوفر خطأ `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.h3,{id:`المناطق-الزمنية-بإزاحة-utc`,children:[`المناطق الزمنية بإزاحة UTC`,n.jsx(r.a,{className:`header-link`,href:`#المناطق-الزمنية-بإزاحة-utc`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يقبل خيار `,n.jsx(r.code,{children:`timeZone`}),` أسماء IANA وإزاحات UTC بدقة الدقائق. `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-createdatetimeformat`,children:`ECMA-402 §11.1.2`})]}),`
`,n.jsxs(r.h4,{id:`الصيغ-المدعومة`,children:[`الصيغ المدعومة`,n.jsx(r.a,{className:`header-link`,href:`#الصيغ-المدعومة`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تُدعم صيغ إزاحة UTC التالية:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`±HH:MM`}),` - مثل `,n.jsx(r.code,{children:`"+01:00"`}),` و`,n.jsx(r.code,{children:`"-05:00"`}),` (الصيغة الموصى بها)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`±HHMM`}),` - مثل `,n.jsx(r.code,{children:`"+0100"`}),` و`,n.jsx(r.code,{children:`"-0500"`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`±HH`}),` - مثل `,n.jsx(r.code,{children:`"+01"`}),` و`,n.jsx(r.code,{children:`"-05"`})]}),`
`]}),`
`,n.jsxs(r.p,{children:[`توحّد `,n.jsx(r.code,{children:`resolvedOptions().timeZone`}),` الإزاحات إلى الصيغة `,n.jsx(r.code,{children:`±HH:MM`}),`. وتُطلق الإزاحات التي تحتوي على ثوانٍ خطأ `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.h4,{id:`مثال-الاستخدام`,children:[`مثال الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#مثال-الاستخدام`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Using UTC offset timezone`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-GB'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZone`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'+01:00'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  year`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  month`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  day`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  hour`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  minute`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token console class-name`,children:`console`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`log`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'2024-01-01T00:00:00Z'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Output: "01/01/2024, 01:00"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Works with @date-fns/tz and other libraries`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` dtf `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-GB'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZone`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'+01:00'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  hour`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZoneName`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'longOffset'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h4,{id:`التوافق`,children:[`التوافق`,n.jsx(r.a,{className:`header-link`,href:`#التوافق`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`تعمل إزاحات UTC ومناطق IANA `,n.jsx(r.code,{children:`Etc/GMT±N`}),` دون الحاجة إلى تحميل بيانات المناطق الزمنية.`]}),`
`,n.jsxs(r.li,{children:[`متوافقة مع مكتبات مثل `,n.jsx(r.code,{children:`@date-fns/tz`}),` في بيئات React Native/Hermes`]}),`
`,n.jsx(r.li,{children:`تتبع السلوك نفسه للتنفيذات الأصلية في Chrome وNode.js 22+`}),`
`]}),`
`,n.jsxs(r.h3,{id:`المنطقة-الزمنية-الافتراضية`,children:[`المنطقة الزمنية الافتراضية`,n.jsx(r.a,{className:`header-link`,href:`#المنطقة-الزمنية-الافتراضية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تفضّل المكتبة التكميلية الاسم الأساسي للمنطقة الزمنية لـ Intl في المضيف. وإذا كانت الحزمة
لا تحتوي إلا على الاسم المستعار للمضيف، فستستخدم ذلك الاسم المستعار. وإذا لم يتوفر أي منهما، فستستخدم
`,n.jsx(r.code,{children:`UTC`}),`.`]}),`
`,n.jsxs(r.p,{children:[`مرّر `,n.jsx(r.code,{children:`timeZone`}),` لاختيار منطقة لكل منسّق، أو استدعِ
`,n.jsx(r.code,{children:`__setDefaultTimeZone`}),` لتعيين تجاوز. وإذا أسقطت حزمة بديلة منطقة
التجاوز، فستستخدم المنسّقات الجديدة منطقة المضيف أو UTC حتى تصبح المنطقة
متاحة مجدداً.`]}),`
`,n.jsxs(r.p,{children:[`بما أن `,n.jsx(r.code,{children:`__setDefaultTimeZone`}),` ليست جزءاً من المواصفة، ينبغي التأكد من وجودها قبل استدعائها وبعد تحميل بيانات المناطق الزمنية، على سبيل المثال:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'__setDefaultTimeZone'`}),` `,n.jsx(r.span,{className:`token keyword`,children:`in`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`__setDefaultTimeZone`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'America/Los_Angeles'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`الاختبارات`,children:[`الاختبارات`,n.jsx(r.a,{className:`header-link`,href:`#الاختبارات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يشغّل هدف Bazel `,n.jsx(r.code,{children:`:test262`}),` المجموعة الأصلية مقابل خط أساس مراجَع للأخطاء. ولا يعني نجاح فحص خط الأساس اجتياز كل اختبار. راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير المطابقة`}),`؛ وشغّل `,n.jsx(r.code,{children:`bazel test //packages/intl-datetimeformat:test262-strict`}),` لاشتراط عدم وجود أي إخفاقات.`]}),`
`,n.jsxs(r.h2,{id:`المناطق-الزمنية-بالإزاحة`,children:[`المناطق الزمنية بالإزاحة`,n.jsx(r.a,{className:`header-link`,href:`#المناطق-الزمنية-بالإزاحة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يقبل خيار `,n.jsx(r.code,{children:`timeZone`}),` إزاحات بصيغ `,n.jsx(r.code,{children:`±HH`}),` و`,n.jsx(r.code,{children:`±HHMM`}),` و`,n.jsx(r.code,{children:`±HH:MM`}),`.
وتُطلق الإزاحات التي تحتوي على ثوانٍ أو أجزاء كسرية خطأ `,n.jsx(r.code,{children:`RangeError`}),`، بما في ذلك
مكوّن ثوانٍ صفري صريح.`]}),`
`,n.jsxs(r.p,{children:[`يحافظ تحميل بيانات اللغة المحلية `,n.jsx(r.code,{children:`und`}),` على بيانات الإنجليزية الحالية. وتبقى الأنماط الجذرية
منفصلة عن الأنماط الخاصة باللغات، بغض النظر عن ترتيب التسجيل.`]}),`
`,n.jsxs(r.h2,{id:`الطوابع-الزمنية-الكسرية`,children:[`الطوابع الزمنية الكسرية`,n.jsx(r.a,{className:`header-link`,href:`#الطوابع-الزمنية-الكسرية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يقتطع التنسيق الطوابع الزمنية الكسرية بالمللي ثانية باتجاه الصفر قبل
تحويل التقويم. فعلى سبيل المثال، تُنسّق `,n.jsx(r.code,{children:`-0.9`}),` كبداية عصر Unix، بما يطابق `,n.jsx(r.code,{children:`0`}),`.
وتنطبق القاعدة نفسها على كلا طرفي النطاق. وتستخدم المعاملات الرقمية تحويل
`,n.jsx(r.code,{children:`ToNumber`}),` القياسي مرة واحدة؛ وتُطلق قيم BigInt وSymbol خطأ `,n.jsx(r.code,{children:`TypeError`}),`. ويؤدي حذف
التاريخ في `,n.jsx(r.code,{children:`format()`}),` أو `,n.jsx(r.code,{children:`formatToParts()`}),` إلى استخدام الوقت الحالي.`]}),`
`,n.jsxs(r.p,{children:[`يحافظ تنسيق Temporal Instant على تقريب النانوثانية للأدنى حتى عند استبدال
`,n.jsx(r.code,{children:`Number`}),` أو `,n.jsx(r.code,{children:`Number.isSafeInteger`}),` العامين بعد التهيئة.`]}),`
`,n.jsxs(r.h2,{id:`الدوال-المدمجة`,children:[`الدوال المدمجة`,n.jsx(r.a,{className:`header-link`,href:`#الدوال-المدمجة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`لا يمكن بناء دوال DateTimeFormat باستخدام `,n.jsx(r.code,{children:`new`}),` وليست لها خاصية
`,n.jsx(r.code,{children:`prototype`}),` خاصة بها. وتساوي خاصية `,n.jsx(r.code,{children:`length`}),` للباني القيمة `,n.jsx(r.code,{children:`0`}),`؛ بينما تساوي `,n.jsx(r.code,{children:`supportedLocalesOf.length`}),`
القيمة `,n.jsx(r.code,{children:`1`}),`، بما يطابق عدد المعاملات المطلوبة لكل منهما.`]}),`
`,n.jsxs(r.p,{children:[`تُطلق التواريخ الواقعة خارج حدود TimeClip الدقيقة البالغة ±8,640,000,000,000,000 مللي ثانية
خطأ `,n.jsx(r.code,{children:`RangeError`}),`، بما في ذلك القيم التي تتجاوز أياً من الطرفين بمللي ثانية واحدة.
وتستخدم حسابات السنوات الحساب الميلادي حتى تُنسّق الأطراف الصالحة أيضاً
عندما تتجاوز إزاحات منطقتها الزمنية المحلية نطاق Date الأصلي.`]}),`
`,n.jsx(r.p,{children:`تتطلب دوال DateTimeFormat مستقبلاً مهيأً قبل تحويل معاملات التاريخ.
ولا تؤدي وراثة نموذجها الأولي إلى إنشاء نسخة DateTimeFormat.`}),`
`,n.jsxs(r.p,{children:[`تتبع الخيارات المحلولة ترتيب خصائص المواصفة: إذ تأتي `,n.jsx(r.code,{children:`hour12`}),` بعد
`,n.jsx(r.code,{children:`hourCycle`}),`، وتأتي خصائص النمط بعد خصائص المكوّنات.`]}),`
`,n.jsx(r.p,{children:`تُنسّق السنة الفلكية الميلادية الصفر كسنة 1 قبل الميلاد. وتبدأ السنة 1 الحقبة الميلادية (AD).`}),`
`,n.jsxs(r.p,{children:[`تُوحد إزاحات UTC الصفرية إلى `,n.jsx(r.code,{children:`+00:00`}),`. وتتجاهل مطابقة المناطق الزمنية المسمّاة حالة أحرف
ASCII فقط؛ بينما تُرفض الحروف المتشابهة غير المنتمية إلى ASCII.`]}),`
`,n.jsxs(r.p,{children:[`اتّباعاً لسلوك مناطق Temporal الزمنية في المرحلة 4، تحافظ `,n.jsx(r.code,{children:`resolvedOptions().timeZone`}),`
على المعرّفات المسمّاة بحالة أحرف IANA: فتصبح `,n.jsx(r.code,{children:`asia/calcutta`}),`
`,n.jsx(r.code,{children:`Asia/Calcutta`}),`، وتبقى `,n.jsx(r.code,{children:`Etc/GMT`}),` كما هي `,n.jsx(r.code,{children:`Etc/GMT`}),`. ويستخدم التنسيق بيانات التحول
والأسماء الموطّنة للمنطقة المرتبطة. كما تحافظ `,n.jsx(r.code,{children:`__setDefaultTimeZone`}),` على الأسماء أيضاً.
وتقبل `,n.jsx(r.code,{children:`shouldPolyfill()`}),` تقييس الأسماء المستعارة الأصلي، بما في ذلك تحويل `,n.jsx(r.code,{children:`Etc/UTC`}),`
إلى `,n.jsx(r.code,{children:`UTC`}),`. وتتحقق من الإزاحات الرقمية ودوال اللغة المحلية والنطاق والأجزاء القابلة للاستدعاء.
كما يؤدي فشل فحص القدرات بإطلاق خطأ إلى اختيار المكتبة التكميلية أيضاً.
ولا يضمن هذا الكاشف مطابقة تكامل Temporal، بما في ذلك
مدخلات Temporal والحفاظ على المعرّفات.`]}),`
`,n.jsx(r.p,{children:`تُقرأ خيارات الباني مرة واحدة بترتيب المواصفة. وتُطبّق حقول التاريخ الافتراضية
على السجلات الداخلية دون الكتابة إلى خيارات المستدعي.`}),`
`,n.jsx(r.p,{children:`تستخدم حزم اللغات المحلية القديمة التي تفتقر إلى رابط «عند الوقت» (at time) رابط
التاريخ/الوقت القياسي الخاص بها.`}),`
`,n.jsxs(r.p,{children:[`تدعم كل لغة محلية دورات الساعات الصريحة `,n.jsx(r.code,{children:`h11`}),` و`,n.jsx(r.code,{children:`h12`}),` و`,n.jsx(r.code,{children:`h23`}),` و`,n.jsx(r.code,{children:`h24`}),` عبر
الخيارات وامتدادات Unicode. وتظل تفضيلات اللغة المحلية تختار القيمة الافتراضية.`]}),`
`,n.jsxs(r.p,{children:[`يختار خيار `,n.jsx(r.code,{children:`hour12`}),` تفضيل نظام 12 ساعة أو 24 ساعة المنفصل للغة المحلية.
فعلى سبيل المثال، تستخدم الإنجليزية `,n.jsx(r.code,{children:`h12`}),` أو `,n.jsx(r.code,{children:`h23`}),`؛ بينما تستخدم اليابانية `,n.jsx(r.code,{children:`h11`}),` أو `,n.jsx(r.code,{children:`h23`}),`.`]}),`
`,n.jsx(r.p,{children:`تعيد DateTimeFormat استخدام حقول الأنماط المحلّلة أثناء تسجيل اللغة المحلية، مما يحافظ على
الخصائص الساكنة القديمة لـ RegExp أثناء مطابقة التنسيق في الباني.`}),`
`,n.jsx(r.p,{children:`لا تؤثر تفضيلات دورة الساعات في المطابقة إلا عند طلب الساعة.
وتحتفظ التنسيقات التي تقتصر على الدقائق/الثواني بحقولها المطلوبة.`}),`
`,n.jsx(r.p,{children:`يقارن تنسيق النطاقات الطرفين وفق الدقة المعروضة ويُبقي أنماط البديل الاحتياطي
المشتركة للغة المحلية دون تغيير عبر نسخ المنسّق.`}),`
`,n.jsxs(r.p,{children:[`يستخدم خيار `,n.jsx(r.code,{children:`dayPeriod`}),` فترات اليوم الموطّنة في CLDR، بما في ذلك الظهيرة
والفترات المتغيرة مثل «في المساء». وتتبع الأسماء العرض المطلوب.`]}),`
`,n.jsx(r.p,{children:`يتبع التباعد لـ AM/PM أنماط CLDR الافتراضية للغة المحلية، بما في ذلك المسافات
الضيقة غير القابلة للكسر حيثما تكون محددة.`}),`
`,n.jsxs(r.p,{children:[`تسجّل بيانات اللغات المحلية متغيرات المحتوى الافتراضي في CLDR، مثل `,n.jsx(r.code,{children:`en-US`}),` للإنجليزية.
ويحافظ تحميل البيانات الإقليمية على بيانات اللغة المحمّلة صراحةً.`]}),`
`,n.jsxs(r.p,{children:[`تسم `,n.jsx(r.code,{children:`formatRangeToParts`}),` كل جزء بـ `,n.jsx(r.code,{children:`startRange`}),` أو `,n.jsx(r.code,{children:`endRange`}),` أو `,n.jsx(r.code,{children:`shared`}),`.
وعندما لا يتوفر نمط فاصل زمني، يحتفظ كل طرف بنصوصه الحرفية
ويكون الفاصل مشتركاً.`]}),`
`,n.jsxs(r.p,{children:[`ينسّق الخيار الصريح `,n.jsx(r.code,{children:`hourCycle: "h24"`}),` منتصف الليل كـ `,n.jsx(r.code,{children:`24`}),` لكل من التواريخ المفردة
والنطاقات. استخدم `,n.jsx(r.code,{children:`h23`}),` لمنتصف الليل `,n.jsx(r.code,{children:`00`}),`؛ ويختار `,n.jsx(r.code,{children:`hour12: false`}),` القيمة `,n.jsx(r.code,{children:`h23`}),`.`]}),`
`,n.jsx(r.p,{children:`يتجاهل تنسيق النطاقات حدود AM/PM المخفية وحدود فترات اليوم المرنة.
فلم تعد التغييرات المخفية بين المساء والليل تجبر نطاقات 24 ساعة في اليوم نفسه على تكرار
التاريخ.`}),`
`,n.jsxs(r.p,{children:[`تتبع عروض حقول النطاق نمط الفاصل الزمني المختار للغة المحلية. فعلى سبيل المثال،
قد تستخدم فواصل 12 ساعة ساعات غير مكمّلة بصفر بينما تحتفظ `,n.jsx(r.code,{children:`format()`}),` و`,n.jsx(r.code,{children:`resolvedOptions()`}),`
بالقيمة `,n.jsx(r.code,{children:`hour: '2-digit'`}),`. وتشارك أنماط التاريخ/الوقت المجمّعة التاريخ في فواصل الوقت
ضمن اليوم نفسه عندما توفر بيانات اللغة المحلية نمطاً مطابقاً.`]}),`
`,n.jsxs(r.h2,{id:`اختبارات-الأداء`,children:[`اختبارات الأداء`,n.jsx(r.a,{className:`header-link`,href:`#اختبارات-الأداء`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`شغّل `,n.jsx(r.code,{children:`bazel run //packages/intl-datetimeformat:benchmark`}),` من المستودع.
يستخدم اختبار الأداء مدخلات UTC ثابتة وعينات تحكم أصلية لكل من `,n.jsx(r.code,{children:`format`}),`
و`,n.jsx(r.code,{children:`formatRange`}),` و`,n.jsx(r.code,{children:`formatRangeToParts`}),`، بما في ذلك نطاقات اليوم نفسه والنطاقات الممتدة عبر تواريخ
والنطاقات المطوية. وتجمع كل مهمة مُوقّتة 16 استدعاءً؛ ويُستبعد الإنشاء وتسجيل بيانات
اللغات المحلية.`]}),`
`,n.jsxs(r.h2,{id:`الأداء-المقاس`,children:[`الأداء المقاس`,n.jsx(r.a,{className:`header-link`,href:`#الأداء-المقاس`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-وjavascript-الأصلية`,children:[`TypeScript وJavaScript الأصلية`,n.jsx(r.a,{className:`header-link`,href:`#typescript-وjavascript-الأصلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`قيس في 2026-10-31 على جهاز Apple M4 Max بنظام macOS arm64 وNode 24.14.0 / ICU 78.2؛ المصدر `,n.jsx(r.code,{children:`56d15e997`}),`. الوسيط لسبع جولات بعد الإحماء.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`العملية`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS مع جميع المساعدات عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS الأصلية عملية/ث`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format date`}),n.jsx(r.td,{style:{textAlign:`right`},children:`849,803`}),n.jsx(r.td,{style:{textAlign:`right`},children:`772,347`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,578,151`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`822,550`}),n.jsx(r.td,{style:{textAlign:`right`},children:`727,054`}),n.jsx(r.td,{style:{textAlign:`right`},children:`996,306`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`306,935`}),n.jsx(r.td,{style:{textAlign:`right`},children:`286,979`}),n.jsx(r.td,{style:{textAlign:`right`},children:`90,907`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`296,790`}),n.jsx(r.td,{style:{textAlign:`right`},children:`286,306`}),n.jsx(r.td,{style:{textAlign:`right`},children:`81,258`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format date time`}),n.jsx(r.td,{style:{textAlign:`right`},children:`600,028`}),n.jsx(r.td,{style:{textAlign:`right`},children:`507,938`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,761,259`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format fractional seconds`}),n.jsx(r.td,{style:{textAlign:`right`},children:`673,757`}),n.jsx(r.td,{style:{textAlign:`right`},children:`586,938`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,965,520`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format zone name`}),n.jsx(r.td,{style:{textAlign:`right`},children:`448,480`}),n.jsx(r.td,{style:{textAlign:`right`},children:`394,450`}),n.jsx(r.td,{style:{textAlign:`right`},children:`990,488`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,837`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,085`}),n.jsx(r.td,{style:{textAlign:`right`},children:`43,700`})]})]})]}),`
`,n.jsxs(r.p,{children:[`تستخدم TS مساعدات Intl من المضيف؛ بينما تثبّت TS مع جميع المساعدات كافة واجهات برمجة FormatJS Intl.
يُستبعد تحميل الوحدات وتسجيل البيانات. وتشمل صفوف الإنشاء
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. هذه اختبارات أداء دقيقة على سطح المكتب؛ وقد تختلف بيانات اللغات المحلية
الأصلية. تشير العلامة † إلى الصفوف ذات التباين العالي (نسبة الأعلى/الأدنى للجولة > 1.5). راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`أحمال العمل والأوامر والنتائج الخام`}),`.`]}),`
`,n.jsxs(r.h3,{id:`نواة-rust`,children:[`نواة Rust`,n.jsx(r.a,{className:`header-link`,href:`#نواة-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`عملية نواة Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`ميكروثانية/استدعاء`}),n.jsx(r.th,{style:{textAlign:`right`},children:`نواة Rust عملية/ث`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format date`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.151`}),n.jsx(r.td,{style:{textAlign:`right`},children:`868,526`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.153`}),n.jsx(r.td,{style:{textAlign:`right`},children:`867,064`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3.349`}),n.jsx(r.td,{style:{textAlign:`right`},children:`298,607`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3.245`}),n.jsx(r.td,{style:{textAlign:`right`},children:`308,131`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format date time`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2.283`}),n.jsx(r.td,{style:{textAlign:`right`},children:`438,087`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format fractional seconds`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.978`}),n.jsx(r.td,{style:{textAlign:`right`},children:`505,553`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format zone name`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2.599`}),n.jsx(r.td,{style:{textAlign:`right`},children:`384,765`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`44.814`}),n.jsx(r.td,{style:{textAlign:`right`},children:`22,314`})]})]})]}),`
`,n.jsxs(r.p,{children:[`الجهاز ومراجعة المصدر نفسهما، مع بناء Rust محسّن، وسبع جولات بعد الإحماء.
تستبعد توقيتات نواة Rust تكلفة Hermes/JSI وحدود JS؛ والمدخلات عبارة عن سلاسل
Rust/UTF-16 مُعدّة مسبقاً. وتمنع اختلافات البيانات وحدود واجهات البرمجة تقديم ادعاءات تسريع مباشرة
مقابل TS/JS الأصلية. تشير العلامة † إلى نسبة أعلى/أدنى للجولة > 1.5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`تفاصيل أحمال العمل والنتائج الخام`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};