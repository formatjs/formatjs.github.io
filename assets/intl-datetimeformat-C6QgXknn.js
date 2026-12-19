import{n as e,t}from"./index-PKzl0Nci.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`مكتبة تكميلية لواجهة Intl.DateTimeFormat مختبرة عبر `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`مجموعة اختبارات مطابقة ECMAScript الرسمية`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-datetimeformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-datetimeformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-datetimeformat`,alt:`size`})]}),`
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsx)(r.p,{children:`التقويمان الميلادي وISO 8601 مدمجان. أما التقاويم الأخرى فتتطلب وحدات اختيارية
وأنماط لغة محلية؛ وتعود طلبات التقاويم غير المحمّلة كبديل احتياطي إلى تقويم
محمّل.`})}),`
`,(0,n.jsxs)(r.p,{children:[`تستخدم سلاسل `,(0,n.jsx)(r.code,{children:`timeZone`}),` الخاصة بالإزاحة صيغ الساعة/الدقيقة مثل `,(0,n.jsx)(r.code,{children:`+05:30`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`تحتفظ حزم المناطق الزمنية بالتحولات التاريخية والقواعد المستقبلية المتكررة من
ملفات IANA TZif. ويستمر التوقيت الصيفي (DST) بعد عام 2100 باستخدام قواعد الإصدار المثبّت؛
وتتطلب التغييرات القانونية اللاحقة بيانات مناطق زمنية محدّثة.`}),`
`,(0,n.jsxs)(r.h2,{id:`التوافق-مع-مواصفات-ecma-402`,children:[`التوافق مع مواصفات ECMA-402`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التوافق-مع-مواصفات-ecma-402`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`تلتقط ذاكرات التخزين المؤقت للفتحات الخاصة واللغات المحلية والأنماط دوال WeakMap الخاصة بها عند
تحميل الوحدات.`}),`
`,(0,n.jsxs)(r.p,{children:[`تُنفذ هذه الحزمة واجهة `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),`. راجع `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير المطابقة`}),` للاطلاع على التغطية المختبرة والقيود المعروفة.`]}),`
`,(0,n.jsxs)(r.p,{children:[`يحافظ تصيير الأنماط على الحقول غير المعروفة كأجزاء من نوع `,(0,n.jsx)(r.code,{children:`unknown`}),`. وتحتفظ الحقول ذات الخانتين
بآخر نقطتي ترميز Unicode فيها، بما في ذلك الأرقام التكميلية.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تتبع سنوات عرض التقويم غير الموجبة
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-formatdatetimepattern`,children:`ECMA-402 §11.5.4 الخطوة 15.f.iv`}),`:
حيث تكون السنة المعروضة هي `,(0,n.jsx)(r.code,{children:`1 - year`}),`. فعلى سبيل المثال، تُعرض السنة البوذية 0 كـ 1؛
بينما تعرض ICU الأصلية حالياً 0. وتحتفظ الحسابات التقويمية بسنتها الأصلية.
وتحتفظ سجلات الوقت المحلي الميلادي/ISO بالسنوات الفلكية ذات الإشارة بموجب
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-datetimeformat-tolocaltime-records`,children:`§11.5.12 الجدول 17`}),`؛
ويحوّل التنسيق السنة 0 إلى 1 قبل الميلاد والسنة −1 إلى 2 قبل الميلاد.`]}),`
`,(0,n.jsxs)(r.p,{children:[`يتبع التحليل الداخلي لأنماط اللغات المحلية `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-partitionpattern`,children:`ECMA-402 §9.2.15`}),`
باستخدام عمليات السلاسل النصية الملتقطة. ولا تزال المطابقة الكاملة للمنسّق قيد التتبع
في التقرير أعلاه.`]}),`
`,(0,n.jsxs)(r.p,{children:[`يتبع تخصيص نتائج `,(0,n.jsx)(r.code,{children:`formatToParts`}),`
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma262/#sec-arraycreate`,children:`ECMA-262 §10.4.2.2 ArrayCreate`}),`.
ويملك كل جزء مُرجع خصائص بيانات خاصة به قابلة للكتابة والتعداد والتهيئة لكل من `,(0,n.jsx)(r.code,{children:`type`}),`
و`,(0,n.jsx)(r.code,{children:`value`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`كما يشغّل كل من TypeScript وRust مقارنات لقطات مستقلة مع ICU4J 79.1 في
Bazel CI: بواقع 12,808 حالة تغطي 17 لغة محلية وتقاويم وأنظمة ترقيم والتوقيت الصيفي
والأنماط وأجزاء الثانية وأجزاء النطاقات. وتحتفظ اللقطات بأدلة ICU4J وICU4C الخام، بما في ذلك الفروقات التي يتطلبها
ECMA-402؛ ولا تعني تطابقاً كاملاً مع ICU. راجع `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/crates/intl_datetimeformat/tests`,children:`تغطية اللقطات`}),`.
ويتحقق ICU4C 79 بشكل مستقل من 145 سلسلة نطاق لحدود فترات اليوم مقابل
ICU4J، بما في ذلك ساعات 12/24 ساعة وفترات اليوم المرنة الصريحة. كما يلتقط التدقيق الكامل
سلاسل وأجزاء ICU4C لـ 5,678 نطاقاً. وتفشل الفروقات غير المصنّفة
في التدقيق؛ وتتحقق أدلة حقول الأطراف من تصحيحات المواصفة. وتتوسع قوالب النطاقات المولّدة
قبل المطابقة؛ وتحمي اختبارات حجم الحزمة من تضخم بيانات اللغات المحلية.`]}),`
`,(0,n.jsxs)(r.h3,{id:`الميزات-المنفّذة`,children:[`الميزات المنفّذة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الميزات-المنفّذة`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`-الدوال-الأساسية`,children:[`✅ الدوال الأساسية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-الدوال-الأساسية`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`format(date)`})}),` - تنسيق تاريخ/وقت واحد`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatToParts(date)`})}),` - تنسيق تاريخ/وقت وإرجاع مصفوفة من الأجزاء`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRange(startDate, endDate)`})}),` - تنسيق نطاق تاريخي (`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`المقترح`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRangeToParts(startDate, endDate)`})}),` - تنسيق نطاق تاريخي وإرجاع مصفوفة من الأجزاء مع إسناد المصدر`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` - إرجاع خيارات التنسيق المحلولة`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`يمكن أن تستخدم أنماط النطاقات عروض حقول مختلفة عن أنماط التاريخ الفردي.
وتعيد النطاقات المطوية استخدام مخرجات التاريخ الفردي. وتستخدم الحقول المشتركة طرف البداية.`}),`
`,(0,n.jsxs)(r.h4,{id:`مدخلات-temporal`,children:[`مدخلات Temporal`,(0,n.jsx)(r.a,{className:`header-link`,href:`#مدخلات-temporal`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`عندما تكون `,(0,n.jsx)(r.code,{children:`globalThis.Temporal`}),` متاحة قبل استيراد هذه المكتبة التكميلية، تقبل دوال
التنسيق الأربع جميعها قيم `,(0,n.jsx)(r.code,{children:`Temporal.PlainDate`}),` و`,(0,n.jsx)(r.code,{children:`PlainDateTime`}),` و`,(0,n.jsx)(r.code,{children:`PlainTime`}),`
و`,(0,n.jsx)(r.code,{children:`PlainYearMonth`}),` و`,(0,n.jsx)(r.code,{children:`PlainMonthDay`}),` و`,(0,n.jsx)(r.code,{children:`Instant`}),`. وتستخدم القيم المجردة حقول
الساعة الجدارية الخاصة بها؛ بينما تستخدم `,(0,n.jsx)(r.code,{children:`Instant`}),` المنطقة الزمنية للمنسّق. ويجب أن يكون لطرفي النطاق
النوع نفسه من Temporal. وتُرفض `,(0,n.jsx)(r.code,{children:`ZonedDateTime`}),` كما تقتضي
`,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-temporal/#sec-temporal-handledatetimevalue`,children:`مواصفة تكامل Temporal مع Intl`}),`.
ويقرأ التنسيق الدوال الجوهرية الملتقطة لـ Temporal متجاهلاً تجاوزات النسخة،
ويحوّل الحقول المدخلة دون تغيير حالة `,(0,n.jsx)(r.code,{children:`RegExp`}),` القديمة.`]}),`
`,(0,n.jsxs)(r.p,{children:[`لبيئات التشغيل التي تفتقر إلى Temporal الأصلي، ثبّت
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/temporal`,children:(0,n.jsx)(r.code,{children:`@formatjs/temporal`})}),` وحمّله أولاً:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`تختار الخيارات الحقول ذات الصلة بنوع المدخل فقط. وتُطلق الخيارات غير المتقاطعة
خطأ `,(0,n.jsx)(r.code,{children:`TypeError`}),`؛ وتُطلق التقاويم غير المتوافقة خطأ `,(0,n.jsx)(r.code,{children:`RangeError`}),`. والتقاويم المدعومة هي `,(0,n.jsx)(r.code,{children:`gregory`}),` و`,(0,n.jsx)(r.code,{children:`iso8601`}),` و`,(0,n.jsx)(r.code,{children:`buddhist`}),` و`,(0,n.jsx)(r.code,{children:`coptic`}),`
و`,(0,n.jsx)(r.code,{children:`ethiopic`}),` و`,(0,n.jsx)(r.code,{children:`ethioaa`}),` و`,(0,n.jsx)(r.code,{children:`roc`}),` و`,(0,n.jsx)(r.code,{children:`indian`}),` و`,(0,n.jsx)(r.code,{children:`islamic-civil`}),` و`,(0,n.jsx)(r.code,{children:`islamic-tbla`}),` و`,(0,n.jsx)(r.code,{children:`islamic-umalqura`}),` و`,(0,n.jsx)(r.code,{children:`persian`}),`
و`,(0,n.jsx)(r.code,{children:`japanese`}),` و`,(0,n.jsx)(r.code,{children:`hebrew`}),` و`,(0,n.jsx)(r.code,{children:`chinese`}),` و`,(0,n.jsx)(r.code,{children:`dangi`}),`. وتتطلب `,(0,n.jsx)(r.code,{children:`PlainYearMonth`}),` و`,(0,n.jsx)(r.code,{children:`PlainMonthDay`}),`
أن يتطابق تقويم المنسّق تماماً، بما في ذلك `,(0,n.jsx)(r.code,{children:`iso8601`}),`.
ويتم تقييس الأسماء المستعارة للتقاويم؛ إذ يختار `,(0,n.jsx)(r.code,{children:`calendar: 'islamicc'`}),` التقويم `,(0,n.jsx)(r.code,{children:`islamic-civil`}),`.`]}),`
`,(0,n.jsxs)(r.h4,{id:`-خيارا-datestyle-وtimestyle`,children:[`✅ خيارا dateStyle وtimeStyle`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-خيارا-datestyle-وtimestyle`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`المقترح`}),`: `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`Intl.DateTimeFormat dateStyle & timeStyle`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`القيم`}),`: `,(0,n.jsx)(r.code,{children:`'full'`}),`، `,(0,n.jsx)(r.code,{children:`'long'`}),`، `,(0,n.jsx)(r.code,{children:`'medium'`}),`، `,(0,n.jsx)(r.code,{children:`'short'`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`الاستخدام`}),`: يمكن استخدامهما بشكل منفرد أو معاً لتنسيق سريع للتاريخ والوقت`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`مثال`}),`:`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`الاستيراد-العام`,children:[`الاستيراد العام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستيراد-العام`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`dateStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`timeStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`لا يتضمن الاستيراد العام تصريحات أنواع TypeScript.
لمشاريع TypeScript، نوصي باستخدام استيراد وحدات ES بدلاً من ذلك.`}),(0,n.jsx)(r.p,{children:`إذا اخترت استخدام الاستيراد العام، فلتجنب أخطاء الأنواع، يجب عليك تضمين ملفات تصريح الأنواع المقابلة (.d.ts) يدوياً في مشروعك.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`وحدات-es`,children:[`وحدات ES`,(0,n.jsx)(r.a,{className:`header-link`,href:`#وحدات-es`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`dateStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`timeStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`-خيارات-timezonename-الموسّعة`,children:[`✅ خيارات timeZoneName الموسّعة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-خيارات-timezonename-الموسّعة`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`يحافظ تنسيق المناطق الزمنية التاريخية على أسماء CLDR المباشرة قبل عام 1970
ويضمّن ثواني الإزاحة عند العودة كبديل احتياطي إلى أسماء GMT الموطّنة.`}),`
`,(0,n.jsxs)(r.p,{children:[`جميع قيم `,(0,n.jsx)(r.code,{children:`timeZoneName`}),` الست مدعومة:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'short'`})}),` - تنسيق قياسي مختصر (مثل "EST"، "PST")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'long'`})}),` - تنسيق قياسي طويل (مثل "Eastern Standard Time")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'shortOffset'`})}),` - تنسيق مختصر مع إزاحة UTC (مثل "GMT-5")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'longOffset'`})}),` - تنسيق طويل مع إزاحة UTC (مثل "GMT-05:00")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'shortGeneric'`})}),` - تنسيق عام مختصر غير مرتبط بموقع (مثل "ET"، "PT")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'longGeneric'`})}),` - تنسيق عام طويل غير مرتبط بموقع (مثل "Eastern Time")`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`-ميزات-إضافية`,children:[`✅ ميزات إضافية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-ميزات-إضافية`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`dayPeriod`}),` - تنسيق فترات اليوم (`,(0,n.jsx)(r.code,{children:`'narrow'`}),`، `,(0,n.jsx)(r.code,{children:`'short'`}),`، `,(0,n.jsx)(r.code,{children:`'long'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`fractionalSecondDigits`}),` - التحكم في الدقة العشرية للثواني (1-3 خانات)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`era`}),` - تنسيق معلومات الحقبة (`,(0,n.jsx)(r.code,{children:`'narrow'`}),`، `,(0,n.jsx)(r.code,{children:`'short'`}),`، `,(0,n.jsx)(r.code,{children:`'long'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`hour12`}),` و`,(0,n.jsx)(r.strong,{children:`hourCycle`}),` - التحكم في نظام 12/24 ساعة`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`دعم كامل لمناطق IANA الزمنية`}),` - أكثر من 600 منطقة زمنية مع تحولات دقيقة للتوقيت الصيفي`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`المناطق الزمنية بإزاحة UTC`}),` - دعم مباشر للإزاحات (مثل `,(0,n.jsx)(r.code,{children:`'+01:00'`}),`، `,(0,n.jsx)(r.code,{children:`'-05:30'`}),`)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`غير-منفّذ-مقترحات-المرحلة-27---لم-تُعتمد-نهائياً-بعد`,children:[`غير منفّذ (مقترحات المرحلة 2.7 - لم تُعتمد نهائياً بعد)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#غير-منفّذ-مقترحات-المرحلة-27---لم-تُعتمد-نهائياً-بعد`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`خيار eraDisplay`}),` - التحكم في إظهار الحقبة (`,(0,n.jsx)(r.code,{children:`'always'`}),`، `,(0,n.jsx)(r.code,{children:`'never'`}),`، `,(0,n.jsx)(r.code,{children:`'auto'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`دعم monthCode`}),` - رموز أشهر ISO 8601 للتقاويم غير الميلادية`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`الميزات`,children:[`الميزات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الميزات`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`dateStyle/timeStyle`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`formatRange`})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`التثبيت`,children:[`التثبيت`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-datetimeformat
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`المتطلبات`,children:[`المتطلبات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#المتطلبات`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`تتطلب هذه الحزمة القدرات التالية:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:(0,n.jsx)(r.code,{children:`Intl.getCanonicalLocales`})}),` أو `,(0,n.jsx)(r.a,{href:`intl-getcanonicallocales`,children:`المكتبة التكميلية`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:(0,n.jsx)(r.code,{children:`Intl.Locale`})}),` أو `,(0,n.jsx)(r.a,{href:`intl-locale`,children:`المكتبة التكميلية`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` مع `,(0,n.jsx)(r.code,{children:`formatToParts`}),` ودعم نظام الترقيم المختار، أو `,(0,n.jsx)(r.a,{href:`intl-numberformat`,children:`المكتبة التكميلية لـ NumberFormat`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`يدعم خيار `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` وامتداد `,(0,n.jsx)(r.code,{children:`nu`}),` للغة المحلية الأنظمة الرقمية في CLDR،
بما في ذلك الأرقام التكميلية مثل Adlam. وتحتفظ الحقول ذات الخانتين
برقمين كاملين. حمّل المكتبة التكميلية لـ NumberFormat عندما يفتقر المضيف إلى
نظام الترقيم المطلوب.`]}),`
`,(0,n.jsxs)(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`عبر-polyfill-fastlyio`,children:[`عبر polyfill-fastly.io`,(0,n.jsx)(r.a,{className:`header-link`,href:`#عبر-polyfill-fastlyio`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يمكنك استخدام `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`منشئ الروابط polyfill-fastly.io`}),` لإنشاء وسم script للمكتبة التكميلية لـ `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),`. لا يتضمن الرابط المُنشأ افتراضياً أي بيانات للغات المحلية. ولإضافة بيانات اللغة المحلية، ألحق `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat.~locale.<locale>`}),`، بالإضافة إلى بيانات اللغة المحلية لأي مكتبات تكميلية مطلوبة، بقائمة الميزات لديك. على سبيل المثال:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.DateTimeFormat, its dependencies & `en` locale data -->"}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.DateTimeFormat,Intl.DateTimeFormat.~locale.en,Intl.NumberFormat.~locale.en`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`بسيط`,children:[`بسيط`,(0,n.jsx)(r.a,{className:`header-link`,href:`#بسيط`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Add ALL tz data`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`تستبدل المكتبة التكميلية أيضاً `,(0,n.jsx)(r.code,{children:`Date.prototype.toLocaleString`}),`
و`,(0,n.jsx)(r.code,{children:`toLocaleDateString`}),` و`,(0,n.jsx)(r.code,{children:`toLocaleTimeString`}),` بسلوكها الموافق لـ ECMA-402،
بما في ذلك الإعدادات الافتراضية القياسية للتاريخ والوقت عند تعيين `,(0,n.jsx)(r.code,{children:`timeZone`}),` فقط. وتُرجع التواريخ غير الصالحة
`,(0,n.jsx)(r.code,{children:`"Invalid Date"`}),`. وتُطلق اللغات المحلية والخيارات غير الصالحة خطأً للتواريخ الصالحة.`]}),`
`,(0,n.jsxs)(r.p,{children:[`لا يؤثر استبدال `,(0,n.jsx)(r.code,{children:`Object.prototype.isPrototypeOf`}),` في إنشاء المنسّق.`]}),`
`,(0,n.jsxs)(r.h3,{id:`مساحات-أسماء-temporal`,children:[`مساحات أسماء Temporal`,(0,n.jsx)(r.a,{className:`header-link`,href:`#مساحات-أسماء-temporal`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`تتعرّف DateTimeFormat على علامات Temporal الجوهرية، بما في ذلك مساحات الأسماء المجمّعة
بشكل منفصل. وعند تحميل مساحة اسم معزولة، سجّلها مرة واحدة قبل التنسيق:`}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsx)(r.code,{className:`language-js code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__addTemporalNamespace`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`Temporal`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsx)(r.p,{children:`يجري مثبّت Temporal الخاص بـ FormatJS هذا التسجيل تلقائياً. وتُلتقط القارئات
أثناء التسجيل؛ لذا لا يغيّر حجب حقول النسخة من القيمة
المنسّقة. وتعيد دوال اللغة المحلية في Temporal استخدام بيانات اللغات المحلية
والتقاويم والمناطق الزمنية المحمّلة في المنسّق.`}),`
`,(0,n.jsxs)(r.h3,{id:`التقاويم-الاختيارية`,children:[`التقاويم الاختيارية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التقاويم-الاختيارية`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تتضمن المكتبة التكميلية الأساسية و`,(0,n.jsx)(r.code,{children:`locale-data/<locale>.js`}),` التقويمين الميلادي وISO 8601.
يستخدم ISO 8601 أنماط CLDR الخاصة به، بما في ذلك التواريخ الرقمية المبدوءة بالسنة مثل
`,(0,n.jsx)(r.code,{children:`2024-01-15`}),`. بينما يتبع التنسيق الميلادي ترتيب التاريخ الخاص باللغة المحلية.
وتستخدم الحزم القديمة التي تفتقر إلى أنماط ISO أنماطها الميلادية.
أما التقاويم الأخرى فتتطلب كلاً من وحدة الحسابات الخاصة بها وأسماءها وأنماطها
الموطّنة. حمّلها قبل إنشاء المنسّق:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword control-flow`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword control-flow`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Promise`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`all`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew/locale-data/en.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`calendar`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'hebrew'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`تُسجَّل وحدات التقاويم تلقائياً ويمكنها أيضاً الاصطفاف قبل تثبيت المكتبة
التكميلية. ويمكن أن تصل وحدة الحسابات وأنماط اللغة المحلية بأي ترتيب.
ولا تشارك في تفاوض التقاويم سوى التقاويم التي تم تحميل كليهما لها؛ وتعود طلبات
التقاويم غير المحمّلة كبديل احتياطي إلى تقويم محمّل. وتحتفظ المنسّقات الحالية
بالتقويم الذي اختير عند إنشائها.`}),`
`,(0,n.jsxs)(r.p,{children:[`ثبّت `,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),` لكل تقويم
تحتاجه. واستورد الحزمة ومدخلها `,(0,n.jsx)(r.code,{children:`locale-data/<locale>.js`}),` كما هو موضح أعلاه.
يتطلب ذلك `,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat`}),` بالإصدار 7.7.0 أو أحدث.`]}),`
`,(0,n.jsx)(r.p,{children:`عند الترقية من 7.7.x، استبدل عمليات الاستيراد التالية:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>.js`}),` بـ
`,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>/<locale>.js`}),` بـ
`,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>/locale-data/<locale>.js`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`تمت إزالة `,(0,n.jsx)(r.code,{children:`add-all-calendars.js`}),`؛ استورد كل حزمة تقويم تحتاجها.
ولا تثبّت هذه الحزم `,(0,n.jsx)(r.code,{children:`globalThis.Temporal`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`يمكن للمزودين المخصصين استخدام واجهات التسجيل نفسها. تقبل `,(0,n.jsx)(r.code,{children:`__addCalendarData`}),`
الكائن `,(0,n.jsx)(r.code,{children:`{calendar, dateFromTime}`}),`؛ وتتلقى دالة رد النداء المللي ثانية المعدّلة حسب المنطقة الزمنية
وتُرجع `,(0,n.jsx)(r.code,{children:`{era, year, month, day}`}),` (شهر يبدأ من الصفر، ويوم يبدأ من الواحد، وسنة ضمن
الحقبة). وتقبل `,(0,n.jsx)(r.code,{children:`__addCalendarLocaleData`}),` الكائن `,(0,n.jsx)(r.code,{children:`{locale, calendar, data, formats}`}),`
مع الأسماء والأنماط بنمط CLDR لذلك التقويم. ويجب تحميل كلا السجلين
قبل إمكانية اختيار التقويم. وتُعد واجهة المزود هذه امتداداً خاصاً بـ FormatJS.`]}),`
`,(0,n.jsx)(r.p,{children:`كما تصدّر وحدات الحسابات سجل التسجيل الخاص بها للاستخدام كمكتبة مساعدة (ponyfill):`}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:`hebrew`}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__addCalendarData`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`hebrew`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Register base locale data with __addLocaleData and calendar-specific`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// locale records with __addCalendarLocaleData when using the ponyfill directly.`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`الاستيراد-الديناميكي-واكتشاف-القدرات`,children:[`الاستيراد الديناميكي واكتشاف القدرات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستيراد-الديناميكي-واكتشاف-القدرات`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Parallelize CLDR data loading`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` dataPolyfills `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`@formatjs/intl-datetimeformat/locale-data/`}),(0,n.jsxs)(r.span,{className:`token interpolation`,children:[(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token string`,children:`.js`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Promise`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`all`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`dataPolyfills`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`إضافة-قاعدة-بيانات-المناطق-الزمنية-iana`,children:[`إضافة قاعدة بيانات المناطق الزمنية IANA`,(0,n.jsx)(r.a,{className:`header-link`,href:`#إضافة-قاعدة-بيانات-المناطق-الزمنية-iana`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`تستخدم بيانات المناطق الزمنية إصدار IANA tzdb 2026f. وتبقى كوبا على UTC-04 حتى 7 نوفمبر 2027. كما يصحّح هذا الإصدار تحولات البرازيل لعامي 1965 و1966.`}),`
`,(0,n.jsx)(r.p,{children:`نوفر حزمتين معالجتين مسبقاً من مناطق IANA الزمنية:`}),`
`,(0,n.jsxs)(r.h4,{id:`full-تحتوي-على-جميع-المناطق-الزمنية-من-قاعدة-بيانات-iana`,children:[`Full: تحتوي على جميع المناطق الزمنية من قاعدة بيانات IANA`,(0,n.jsx)(r.a,{className:`header-link`,href:`#full-تحتوي-على-جميع-المناطق-الزمنية-من-قاعدة-بيانات-iana`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`golden-تحتوي-على-مجموعة-شائعة-من-المناطق-الزمنية-من-قاعدة-بيانات-iana`,children:[`Golden: تحتوي على مجموعة شائعة من المناطق الزمنية من قاعدة بيانات IANA`,(0,n.jsx)(r.a,{className:`header-link`,href:`#golden-تحتوي-على-مجموعة-شائعة-من-المناطق-الزمنية-من-قاعدة-بيانات-iana`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-golden-tz.js'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`استخدم حقول التاريخ مع `,(0,n.jsx)(r.code,{children:`timeZoneName`}),` للحصول على تسمية مثل `,(0,n.jsx)(r.code,{children:`Jan 15, 2026, EST`}),`.
وتتطلب المناطق المسمّاة الصريحة ذات التحولات حزمة البيانات المطابقة. ويُطلق الاسم
أو الاسم المستعار غير المتوفر خطأ `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`المناطق-الزمنية-بإزاحة-utc`,children:[`المناطق الزمنية بإزاحة UTC`,(0,n.jsx)(r.a,{className:`header-link`,href:`#المناطق-الزمنية-بإزاحة-utc`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يقبل خيار `,(0,n.jsx)(r.code,{children:`timeZone`}),` أسماء IANA وإزاحات UTC بدقة الدقائق. `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-createdatetimeformat`,children:`ECMA-402 §11.1.2`})]}),`
`,(0,n.jsxs)(r.h4,{id:`الصيغ-المدعومة`,children:[`الصيغ المدعومة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الصيغ-المدعومة`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`تُدعم صيغ إزاحة UTC التالية:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HH:MM`}),` - مثل `,(0,n.jsx)(r.code,{children:`"+01:00"`}),` و`,(0,n.jsx)(r.code,{children:`"-05:00"`}),` (الصيغة الموصى بها)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HHMM`}),` - مثل `,(0,n.jsx)(r.code,{children:`"+0100"`}),` و`,(0,n.jsx)(r.code,{children:`"-0500"`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HH`}),` - مثل `,(0,n.jsx)(r.code,{children:`"+01"`}),` و`,(0,n.jsx)(r.code,{children:`"-05"`})]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`توحّد `,(0,n.jsx)(r.code,{children:`resolvedOptions().timeZone`}),` الإزاحات إلى الصيغة `,(0,n.jsx)(r.code,{children:`±HH:MM`}),`. وتُطلق الإزاحات التي تحتوي على ثوانٍ خطأ `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.h4,{id:`مثال-الاستخدام`,children:[`مثال الاستخدام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#مثال-الاستخدام`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Using UTC offset timezone`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en-GB'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZone`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'+01:00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  year`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  month`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  day`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  minute`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token console class-name`,children:`console`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`log`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'2024-01-01T00:00:00Z'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Output: "01/01/2024, 01:00"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Works with @date-fns/tz and other libraries`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` dtf `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en-GB'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZone`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'+01:00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZoneName`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'longOffset'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`التوافق`,children:[`التوافق`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التوافق`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`تعمل إزاحات UTC ومناطق IANA `,(0,n.jsx)(r.code,{children:`Etc/GMT±N`}),` دون الحاجة إلى تحميل بيانات المناطق الزمنية.`]}),`
`,(0,n.jsxs)(r.li,{children:[`متوافقة مع مكتبات مثل `,(0,n.jsx)(r.code,{children:`@date-fns/tz`}),` في بيئات React Native/Hermes`]}),`
`,(0,n.jsx)(r.li,{children:`تتبع السلوك نفسه للتنفيذات الأصلية في Chrome وNode.js 22+`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`المنطقة-الزمنية-الافتراضية`,children:[`المنطقة الزمنية الافتراضية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#المنطقة-الزمنية-الافتراضية`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تفضّل المكتبة التكميلية الاسم الأساسي للمنطقة الزمنية لـ Intl في المضيف. وإذا كانت الحزمة
لا تحتوي إلا على الاسم المستعار للمضيف، فستستخدم ذلك الاسم المستعار. وإذا لم يتوفر أي منهما، فستستخدم
`,(0,n.jsx)(r.code,{children:`UTC`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`مرّر `,(0,n.jsx)(r.code,{children:`timeZone`}),` لاختيار منطقة لكل منسّق، أو استدعِ
`,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),` لتعيين تجاوز. وإذا أسقطت حزمة بديلة منطقة
التجاوز، فستستخدم المنسّقات الجديدة منطقة المضيف أو UTC حتى تصبح المنطقة
متاحة مجدداً.`]}),`
`,(0,n.jsxs)(r.p,{children:[`بما أن `,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),` ليست جزءاً من المواصفة، ينبغي التأكد من وجودها قبل استدعائها وبعد تحميل بيانات المناطق الزمنية، على سبيل المثال:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'__setDefaultTimeZone'`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`in`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__setDefaultTimeZone`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'America/Los_Angeles'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`الاختبارات`,children:[`الاختبارات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاختبارات`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يشغّل هدف Bazel `,(0,n.jsx)(r.code,{children:`:test262`}),` المجموعة الأصلية مقابل خط أساس مراجَع للأخطاء. ولا يعني نجاح فحص خط الأساس اجتياز كل اختبار. راجع `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير المطابقة`}),`؛ وشغّل `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-datetimeformat:test262-strict`}),` لاشتراط عدم وجود أي إخفاقات.`]}),`
`,(0,n.jsxs)(r.h2,{id:`المناطق-الزمنية-بالإزاحة`,children:[`المناطق الزمنية بالإزاحة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#المناطق-الزمنية-بالإزاحة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يقبل خيار `,(0,n.jsx)(r.code,{children:`timeZone`}),` إزاحات بصيغ `,(0,n.jsx)(r.code,{children:`±HH`}),` و`,(0,n.jsx)(r.code,{children:`±HHMM`}),` و`,(0,n.jsx)(r.code,{children:`±HH:MM`}),`.
وتُطلق الإزاحات التي تحتوي على ثوانٍ أو أجزاء كسرية خطأ `,(0,n.jsx)(r.code,{children:`RangeError`}),`، بما في ذلك
مكوّن ثوانٍ صفري صريح.`]}),`
`,(0,n.jsxs)(r.p,{children:[`يحافظ تحميل بيانات اللغة المحلية `,(0,n.jsx)(r.code,{children:`und`}),` على بيانات الإنجليزية الحالية. وتبقى الأنماط الجذرية
منفصلة عن الأنماط الخاصة باللغات، بغض النظر عن ترتيب التسجيل.`]}),`
`,(0,n.jsxs)(r.h2,{id:`الطوابع-الزمنية-الكسرية`,children:[`الطوابع الزمنية الكسرية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الطوابع-الزمنية-الكسرية`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يقتطع التنسيق الطوابع الزمنية الكسرية بالمللي ثانية باتجاه الصفر قبل
تحويل التقويم. فعلى سبيل المثال، تُنسّق `,(0,n.jsx)(r.code,{children:`-0.9`}),` كبداية عصر Unix، بما يطابق `,(0,n.jsx)(r.code,{children:`0`}),`.
وتنطبق القاعدة نفسها على كلا طرفي النطاق. وتستخدم المعاملات الرقمية تحويل
`,(0,n.jsx)(r.code,{children:`ToNumber`}),` القياسي مرة واحدة؛ وتُطلق قيم BigInt وSymbol خطأ `,(0,n.jsx)(r.code,{children:`TypeError`}),`. ويؤدي حذف
التاريخ في `,(0,n.jsx)(r.code,{children:`format()`}),` أو `,(0,n.jsx)(r.code,{children:`formatToParts()`}),` إلى استخدام الوقت الحالي.`]}),`
`,(0,n.jsxs)(r.p,{children:[`يحافظ تنسيق Temporal Instant على تقريب النانوثانية للأدنى حتى عند استبدال
`,(0,n.jsx)(r.code,{children:`Number`}),` أو `,(0,n.jsx)(r.code,{children:`Number.isSafeInteger`}),` العامين بعد التهيئة.`]}),`
`,(0,n.jsxs)(r.h2,{id:`الدوال-المدمجة`,children:[`الدوال المدمجة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الدوال-المدمجة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`لا يمكن بناء دوال DateTimeFormat باستخدام `,(0,n.jsx)(r.code,{children:`new`}),` وليست لها خاصية
`,(0,n.jsx)(r.code,{children:`prototype`}),` خاصة بها. وتساوي خاصية `,(0,n.jsx)(r.code,{children:`length`}),` للباني القيمة `,(0,n.jsx)(r.code,{children:`0`}),`؛ بينما تساوي `,(0,n.jsx)(r.code,{children:`supportedLocalesOf.length`}),`
القيمة `,(0,n.jsx)(r.code,{children:`1`}),`، بما يطابق عدد المعاملات المطلوبة لكل منهما.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تُطلق التواريخ الواقعة خارج حدود TimeClip الدقيقة البالغة ±8,640,000,000,000,000 مللي ثانية
خطأ `,(0,n.jsx)(r.code,{children:`RangeError`}),`، بما في ذلك القيم التي تتجاوز أياً من الطرفين بمللي ثانية واحدة.
وتستخدم حسابات السنوات الحساب الميلادي حتى تُنسّق الأطراف الصالحة أيضاً
عندما تتجاوز إزاحات منطقتها الزمنية المحلية نطاق Date الأصلي.`]}),`
`,(0,n.jsx)(r.p,{children:`تتطلب دوال DateTimeFormat مستقبلاً مهيأً قبل تحويل معاملات التاريخ.
ولا تؤدي وراثة نموذجها الأولي إلى إنشاء نسخة DateTimeFormat.`}),`
`,(0,n.jsxs)(r.p,{children:[`تتبع الخيارات المحلولة ترتيب خصائص المواصفة: إذ تأتي `,(0,n.jsx)(r.code,{children:`hour12`}),` بعد
`,(0,n.jsx)(r.code,{children:`hourCycle`}),`، وتأتي خصائص النمط بعد خصائص المكوّنات.`]}),`
`,(0,n.jsx)(r.p,{children:`تُنسّق السنة الفلكية الميلادية الصفر كسنة 1 قبل الميلاد. وتبدأ السنة 1 الحقبة الميلادية (AD).`}),`
`,(0,n.jsxs)(r.p,{children:[`تُوحد إزاحات UTC الصفرية إلى `,(0,n.jsx)(r.code,{children:`+00:00`}),`. وتتجاهل مطابقة المناطق الزمنية المسمّاة حالة أحرف
ASCII فقط؛ بينما تُرفض الحروف المتشابهة غير المنتمية إلى ASCII.`]}),`
`,(0,n.jsxs)(r.p,{children:[`اتّباعاً لسلوك مناطق Temporal الزمنية في المرحلة 4، تحافظ `,(0,n.jsx)(r.code,{children:`resolvedOptions().timeZone`}),`
على المعرّفات المسمّاة بحالة أحرف IANA: فتصبح `,(0,n.jsx)(r.code,{children:`asia/calcutta`}),`
`,(0,n.jsx)(r.code,{children:`Asia/Calcutta`}),`، وتبقى `,(0,n.jsx)(r.code,{children:`Etc/GMT`}),` كما هي `,(0,n.jsx)(r.code,{children:`Etc/GMT`}),`. ويستخدم التنسيق بيانات التحول
والأسماء الموطّنة للمنطقة المرتبطة. كما تحافظ `,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),` على الأسماء أيضاً.
وتقبل `,(0,n.jsx)(r.code,{children:`shouldPolyfill()`}),` تقييس الأسماء المستعارة الأصلي، بما في ذلك تحويل `,(0,n.jsx)(r.code,{children:`Etc/UTC`}),`
إلى `,(0,n.jsx)(r.code,{children:`UTC`}),`. وتتحقق من الإزاحات الرقمية ودوال اللغة المحلية والنطاق والأجزاء القابلة للاستدعاء.
كما يؤدي فشل فحص القدرات بإطلاق خطأ إلى اختيار المكتبة التكميلية أيضاً.
ولا يضمن هذا الكاشف مطابقة تكامل Temporal، بما في ذلك
مدخلات Temporal والحفاظ على المعرّفات.`]}),`
`,(0,n.jsx)(r.p,{children:`تُقرأ خيارات الباني مرة واحدة بترتيب المواصفة. وتُطبّق حقول التاريخ الافتراضية
على السجلات الداخلية دون الكتابة إلى خيارات المستدعي.`}),`
`,(0,n.jsx)(r.p,{children:`تستخدم حزم اللغات المحلية القديمة التي تفتقر إلى رابط «عند الوقت» (at time) رابط
التاريخ/الوقت القياسي الخاص بها.`}),`
`,(0,n.jsxs)(r.p,{children:[`تدعم كل لغة محلية دورات الساعات الصريحة `,(0,n.jsx)(r.code,{children:`h11`}),` و`,(0,n.jsx)(r.code,{children:`h12`}),` و`,(0,n.jsx)(r.code,{children:`h23`}),` و`,(0,n.jsx)(r.code,{children:`h24`}),` عبر
الخيارات وامتدادات Unicode. وتظل تفضيلات اللغة المحلية تختار القيمة الافتراضية.`]}),`
`,(0,n.jsxs)(r.p,{children:[`يختار خيار `,(0,n.jsx)(r.code,{children:`hour12`}),` تفضيل نظام 12 ساعة أو 24 ساعة المنفصل للغة المحلية.
فعلى سبيل المثال، تستخدم الإنجليزية `,(0,n.jsx)(r.code,{children:`h12`}),` أو `,(0,n.jsx)(r.code,{children:`h23`}),`؛ بينما تستخدم اليابانية `,(0,n.jsx)(r.code,{children:`h11`}),` أو `,(0,n.jsx)(r.code,{children:`h23`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`تعيد DateTimeFormat استخدام حقول الأنماط المحلّلة أثناء تسجيل اللغة المحلية، مما يحافظ على
الخصائص الساكنة القديمة لـ RegExp أثناء مطابقة التنسيق في الباني.`}),`
`,(0,n.jsx)(r.p,{children:`لا تؤثر تفضيلات دورة الساعات في المطابقة إلا عند طلب الساعة.
وتحتفظ التنسيقات التي تقتصر على الدقائق/الثواني بحقولها المطلوبة.`}),`
`,(0,n.jsx)(r.p,{children:`يقارن تنسيق النطاقات الطرفين وفق الدقة المعروضة ويُبقي أنماط البديل الاحتياطي
المشتركة للغة المحلية دون تغيير عبر نسخ المنسّق.`}),`
`,(0,n.jsxs)(r.p,{children:[`يستخدم خيار `,(0,n.jsx)(r.code,{children:`dayPeriod`}),` فترات اليوم الموطّنة في CLDR، بما في ذلك الظهيرة
والفترات المتغيرة مثل «في المساء». وتتبع الأسماء العرض المطلوب.`]}),`
`,(0,n.jsx)(r.p,{children:`يتبع التباعد لـ AM/PM أنماط CLDR الافتراضية للغة المحلية، بما في ذلك المسافات
الضيقة غير القابلة للكسر حيثما تكون محددة.`}),`
`,(0,n.jsxs)(r.p,{children:[`تسجّل بيانات اللغات المحلية متغيرات المحتوى الافتراضي في CLDR، مثل `,(0,n.jsx)(r.code,{children:`en-US`}),` للإنجليزية.
ويحافظ تحميل البيانات الإقليمية على بيانات اللغة المحمّلة صراحةً.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تسم `,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),` كل جزء بـ `,(0,n.jsx)(r.code,{children:`startRange`}),` أو `,(0,n.jsx)(r.code,{children:`endRange`}),` أو `,(0,n.jsx)(r.code,{children:`shared`}),`.
وعندما لا يتوفر نمط فاصل زمني، يحتفظ كل طرف بنصوصه الحرفية
ويكون الفاصل مشتركاً.`]}),`
`,(0,n.jsxs)(r.p,{children:[`ينسّق الخيار الصريح `,(0,n.jsx)(r.code,{children:`hourCycle: "h24"`}),` منتصف الليل كـ `,(0,n.jsx)(r.code,{children:`24`}),` لكل من التواريخ المفردة
والنطاقات. استخدم `,(0,n.jsx)(r.code,{children:`h23`}),` لمنتصف الليل `,(0,n.jsx)(r.code,{children:`00`}),`؛ ويختار `,(0,n.jsx)(r.code,{children:`hour12: false`}),` القيمة `,(0,n.jsx)(r.code,{children:`h23`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`يتجاهل تنسيق النطاقات حدود AM/PM المخفية وحدود فترات اليوم المرنة.
فلم تعد التغييرات المخفية بين المساء والليل تجبر نطاقات 24 ساعة في اليوم نفسه على تكرار
التاريخ.`}),`
`,(0,n.jsxs)(r.p,{children:[`تتبع عروض حقول النطاق نمط الفاصل الزمني المختار للغة المحلية. فعلى سبيل المثال،
قد تستخدم فواصل 12 ساعة ساعات غير مكمّلة بصفر بينما تحتفظ `,(0,n.jsx)(r.code,{children:`format()`}),` و`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`
بالقيمة `,(0,n.jsx)(r.code,{children:`hour: '2-digit'`}),`. وتشارك أنماط التاريخ/الوقت المجمّعة التاريخ في فواصل الوقت
ضمن اليوم نفسه عندما توفر بيانات اللغة المحلية نمطاً مطابقاً.`]}),`
`,(0,n.jsxs)(r.h2,{id:`اختبارات-الأداء`,children:[`اختبارات الأداء`,(0,n.jsx)(r.a,{className:`header-link`,href:`#اختبارات-الأداء`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`شغّل `,(0,n.jsx)(r.code,{children:`bazel run //packages/intl-datetimeformat:benchmark`}),` من المستودع.
يستخدم اختبار الأداء مدخلات UTC ثابتة وعينات تحكم أصلية لكل من `,(0,n.jsx)(r.code,{children:`format`}),`
و`,(0,n.jsx)(r.code,{children:`formatRange`}),` و`,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),`، بما في ذلك نطاقات اليوم نفسه والنطاقات الممتدة عبر تواريخ
والنطاقات المطوية. وتجمع كل مهمة مُوقّتة 16 استدعاءً؛ ويُستبعد الإنشاء وتسجيل بيانات
اللغات المحلية.`]}),`
`,(0,n.jsxs)(r.h2,{id:`الأداء-المقاس`,children:[`الأداء المقاس`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الأداء-المقاس`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-وjavascript-الأصلية`,children:[`TypeScript وJavaScript الأصلية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-وjavascript-الأصلية`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`قيس في 2026-10-31 على جهاز Apple M4 Max بنظام macOS arm64 وNode 24.14.0 / ICU 78.2؛ المصدر `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. الوسيط لسبع جولات بعد الإحماء.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`العملية`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS عملية/ث`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS مع جميع المساعدات عملية/ث`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`JS الأصلية عملية/ث`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format date`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`849,803`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`772,347`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,578,151`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`822,550`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`727,054`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`996,306`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`306,935`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`286,979`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`90,907`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`296,790`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`286,306`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`81,258`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format date time`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`600,028`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`507,938`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,761,259`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format fractional seconds`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`673,757`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`586,938`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,965,520`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format zone name`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`448,480`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`394,450`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`990,488`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`construct + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,837`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,085`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`43,700`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`تستخدم TS مساعدات Intl من المضيف؛ بينما تثبّت TS مع جميع المساعدات كافة واجهات برمجة FormatJS Intl.
يُستبعد تحميل الوحدات وتسجيل البيانات. وتشمل صفوف الإنشاء
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. هذه اختبارات أداء دقيقة على سطح المكتب؛ وقد تختلف بيانات اللغات المحلية
الأصلية. تشير العلامة † إلى الصفوف ذات التباين العالي (نسبة الأعلى/الأدنى للجولة > 1.5). راجع `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`أحمال العمل والأوامر والنتائج الخام`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`نواة-rust`,children:[`نواة Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#نواة-rust`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`عملية نواة Rust`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`ميكروثانية/استدعاء`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`نواة Rust عملية/ث`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format date`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.151`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`868,526`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.153`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`867,064`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.349`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`298,607`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.245`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`308,131`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format date time`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2.283`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`438,087`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format fractional seconds`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.978`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`505,553`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format zone name`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2.599`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`384,765`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`construct + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`44.814`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`22,314`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`الجهاز ومراجعة المصدر نفسهما، مع بناء Rust محسّن، وسبع جولات بعد الإحماء.
تستبعد توقيتات نواة Rust تكلفة Hermes/JSI وحدود JS؛ والمدخلات عبارة عن سلاسل
Rust/UTF-16 مُعدّة مسبقاً. وتمنع اختلافات البيانات وحدود واجهات البرمجة تقديم ادعاءات تسريع مباشرة
مقابل TS/JS الأصلية. تشير العلامة † إلى نسبة أعلى/أدنى للجولة > 1.5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`تفاصيل أحمال العمل والنتائج الخام`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};