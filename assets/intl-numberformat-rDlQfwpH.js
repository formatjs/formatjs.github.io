import{n as e,t}from"./index-BbIVQ1w1.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`مكتبة تكميلية لواجهة `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` و`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString`,children:(0,n.jsx)(r.code,{children:`Number.prototype.toLocaleString`})}),` وفق معيار ESNext.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-numberformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-numberformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-numberformat`,alt:`size`})]}),`
`,(0,n.jsxs)(r.h2,{id:`التوافق-مع-مواصفات-ecma-402`,children:[`التوافق مع مواصفات ECMA-402`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التوافق-مع-مواصفات-ecma-402`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`يستخدم الوصول إلى الفتحات الخاصة (Private slots) وذاكرات التخزين المؤقت لأنماط الأرقام القياسية عمليات WeakMap
يتم التقاطها عند تحميل الوحدات.`}),`
`,(0,n.jsxs)(r.p,{children:[`تُنفذ هذه الحزمة واجهة `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),`. راجع `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير المطابقة`}),` للاطلاع على التغطية المختبرة والقيود المعروفة.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تحتوي نتائج `,(0,n.jsx)(r.code,{children:`formatToParts`}),` ذات القيمة الواحدة على كائنات جديدة بخصائص بيانات خاصة بها
قابلة للكتابة والتعداد والتهيئة لكل من `,(0,n.jsx)(r.code,{children:`type`}),` و`,(0,n.jsx)(r.code,{children:`value`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`-جميع-الميزات-منفّذة`,children:[`✅ جميع الميزات منفّذة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-جميع-الميزات-منفّذة`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`الدوال-الأساسية`,children:[`الدوال الأساسية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الدوال-الأساسية`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`format(number)`})}),` - تنسيق رقم واحد`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatToParts(number)`})}),` - تنسيق رقم وإرجاع مصفوفة من الأجزاء`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRange(start, end)`})}),` - تنسيق نطاق رقمي (`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`NumberFormat v3`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRangeToParts(start, end)`})}),` - تنسيق نطاق رقمي وإرجاع مصفوفة من الأجزاء مع إسناد المصدر`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` - إرجاع خيارات التنسيق المحلولة`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`استدعاءات-الباني-القديمة`,children:[`استدعاءات الباني القديمة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#استدعاءات-الباني-القديمة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يُرجع استدعاء `,(0,n.jsx)(r.code,{children:`NumberFormat.call(receiver, locales, options)`}),` مع مستقبل يرث
من `,(0,n.jsx)(r.code,{children:`NumberFormat.prototype`}),` ذلك المستقبل مزوّداً بمنسّق مخفي.
وتستخدم دالتاه `,(0,n.jsx)(r.code,{children:`format`}),` و`,(0,n.jsx)(r.code,{children:`resolvedOptions`}),` هذا المنسّق المخفي.
بينما تتطلب `,(0,n.jsx)(r.code,{children:`formatToParts`}),` و`,(0,n.jsx)(r.code,{children:`formatRange`}),` و`,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),` منسّقاً مهيأً
وتُطلق خطأً عند استخدامها مع هذه المغلّفات. كما يُطلق تكرار التهيئة القديمة خطأً.
ويحافظ استدعاء منسّق مهيأ مسبقاً على خياراته الأصلية.`]}),`
`,(0,n.jsx)(r.p,{children:`تقبل دوال اللغة المحلية المثبّتة لـ Number وBigInt القيم الأولية والقيم
المغلّفة من نوعها الخاص. وتُطلق المستقبلات غير الصالحة خطأً قبل قراءة الخيارات.`}),`
`,(0,n.jsxs)(r.h4,{id:`أنماط-التنسيق`,children:[`أنماط التنسيق`,(0,n.jsx)(r.a,{className:`header-link`,href:`#أنماط-التنسيق`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'decimal'`})}),` - تنسيق رقمي عادي (افتراضي)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'currency'`})}),` - تنسيق العملات (مثل "$1,234.56")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'percent'`})}),` - تنسيق النسبة المئوية (مثل "12.34%")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'unit'`})}),` - تنسيق الوحدات (مثل "12.34 meters")`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`ميزات-numberformat-v3`,children:[`ميزات NumberFormat v3`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ميزات-numberformat-v3`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`جميع الميزات الواردة في `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`مقترح Intl.NumberFormat v3`}),` منفّذة بالكامل:`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`1. formatRange وformatRangeToParts`})}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` nf `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatRange`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`200`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "$100.00 – $200.00"`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`2. خيار useGrouping المحسّن`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'always'`}),` - استخدام فواصل التجميع دائماً`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),` (افتراضي) - استخدام التجميع بناءً على اللغة المحلية`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'min2'`}),` - التجميع فقط عند وجود خانتين على الأقل`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`false`}),` - عدم استخدام التجميع أبداً`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`3. خيارات التقريب الشاملة`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`roundingIncrement`}),` - التقريب إلى زيادات محددة (1، 2، 5، 10، 20، 25، 50، 100، ...)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`roundingMode`}),` - تسعة أوضاع تقريب:`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'ceil'`}),`، `,(0,n.jsx)(r.code,{children:`'floor'`}),`، `,(0,n.jsx)(r.code,{children:`'expand'`}),`، `,(0,n.jsx)(r.code,{children:`'trunc'`}),`، `,(0,n.jsx)(r.code,{children:`'halfCeil'`}),`، `,(0,n.jsx)(r.code,{children:`'halfFloor'`}),`، `,(0,n.jsx)(r.code,{children:`'halfExpand'`}),`، `,(0,n.jsx)(r.code,{children:`'halfTrunc'`}),`، `,(0,n.jsx)(r.code,{children:`'halfEven'`})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`roundingPriority`}),` - التحكم في التقريب بين الأرقام المعنوية والخانات العشرية`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),`، `,(0,n.jsx)(r.code,{children:`'morePrecision'`}),`، `,(0,n.jsx)(r.code,{children:`'lessPrecision'`})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`trailingZeroDisplay`}),` - التحكم في الأصفار اللاحقة`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),` (افتراضي)، `,(0,n.jsx)(r.code,{children:`'stripIfInteger'`})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`4. دعم الأعداد العشرية النصية`})}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Preserve precision for very large/small numbers`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'12345678901234567890'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`5. خيار signDisplay المحسّن`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),` (افتراضي)، `,(0,n.jsx)(r.code,{children:`'always'`}),`، `,(0,n.jsx)(r.code,{children:`'never'`}),`، `,(0,n.jsx)(r.code,{children:`'exceptZero'`}),`، `,(0,n.jsx)(r.code,{children:`'negative'`})]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`الاحتفاظ-بالأصفار-اللاحقة-المرحلة-3`,children:[`الاحتفاظ بالأصفار اللاحقة (المرحلة 3)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاحتفاظ-بالأصفار-اللاحقة-المرحلة-3`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تُنفذ `,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-intl-keep-trailing-zeros/`,children:`مسودة الاحتفاظ بالأصفار اللاحقة (Keep trailing zeros)`}),`.
تحتفظ السلاسل الرقمية بدقتها ضمن حدود الخانات المهيأة.
ويستخدم الترميز العلمي والهندسي القيمة العشرية الدقيقة لاختيار الأس.
بينما تحتفظ مدخلات Number وBigInt بسلوكها الحالي.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` nf `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'1.00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1.00"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'1.0000'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1.000" (default maximumFractionDigits: 3)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatRange`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'1.0'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'1.00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1.0–1.00"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`trailingZeroDisplay`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'stripToMinimum'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'1.00'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`يزيل `,(0,n.jsx)(r.code,{children:`stripToMinimum`}),` الأصفار اللاحقة المصدرية التي تتجاوز الحد الأدنى المهيأ
للخانات الكسرية أو المعنوية. بينما يزيل `,(0,n.jsx)(r.code,{children:`stripIfInteger`}),` الجزء الكسري فقط عندما تكون
النتيجة المقرّبة عدداً صحيحاً. كما يحتفظ الترميز الأسي في السلاسل المدخلة بدقة
المصدر أيضاً: إذ تُرجع `,(0,n.jsx)(r.code,{children:`nf.format('1.20e1')`}),` القيمة `,(0,n.jsx)(r.code,{children:`"12.0"`}),`.
ونظراً لأن هذا المقترح في المرحلة 3، لا تتطلبه `,(0,n.jsx)(r.code,{children:`shouldPolyfill(locale)`}),`
افتراضياً؛ مرّر `,(0,n.jsx)(r.code,{children:`shouldPolyfill(locale, {stage3: true})`}),` لاكتشاف غياب الدعم
الأصلي أو استورد `,(0,n.jsx)(r.code,{children:`@formatjs/intl-numberformat/polyfill-force.js`}),`.`]}),`
`,(0,n.jsxs)(r.h4,{id:`أنماط-الترميز`,children:[`أنماط الترميز`,(0,n.jsx)(r.a,{className:`header-link`,href:`#أنماط-الترميز`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'standard'`})}),` - الترميز العادي (افتراضي)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'scientific'`})}),` - الترميز العلمي (مثل "1.234E3")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'engineering'`})}),` - الترميز الهندسي (مثل "1.234E3")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'compact'`})}),` - الترميز المختصر (مثل "1.2K"، "1.2M")`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`compactDisplay`}),`: `,(0,n.jsx)(r.code,{children:`'short'`}),` أو `,(0,n.jsx)(r.code,{children:`'long'`})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`يحافظ الترميز المختصر على علامات النسبة المئوية وتنسيق العملات والتنسيق المحاسبي.
ولا يزال `,(0,n.jsx)(r.code,{children:`useGrouping`}),` سارياً. وتبقى أجزاء النسبة المئوية من نوع `,(0,n.jsx)(r.code,{children:`percentSign`}),`. وتختلف بعض تخطيطات ICU الأصلية
عن النموذج الحالي لـ ECMA-402؛ راجع `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/ecma402/pull/1117`,children:`طلب السحب للمواصفة #1117`}),`.`]}),`
`,(0,n.jsxs)(r.h4,{id:`خيارات-العملات`,children:[`خيارات العملات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#خيارات-العملات`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`currencyDisplay`}),`: `,(0,n.jsx)(r.code,{children:`'symbol'`}),`، `,(0,n.jsx)(r.code,{children:`'narrowSymbol'`}),`، `,(0,n.jsx)(r.code,{children:`'code'`}),`، `,(0,n.jsx)(r.code,{children:`'name'`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`currencySign`}),`: `,(0,n.jsx)(r.code,{children:`'standard'`}),`، `,(0,n.jsx)(r.code,{children:`'accounting'`})]}),`
`,(0,n.jsx)(r.li,{children:`جميع رموز عملات ISO 4217 مدعومة (أكثر من 150 عملة)`}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`دعم-الوحدات`,children:[`دعم الوحدات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#دعم-الوحدات`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`جميع `,(0,n.jsx)(r.strong,{children:`الوحدات الـ 45 المعتمدة في ECMA-402`}),` مدعومة بالكامل:`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`الرقمية (11 وحدة)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`bit`}),`، `,(0,n.jsx)(r.code,{children:`byte`}),`، `,(0,n.jsx)(r.code,{children:`kilobit`}),`، `,(0,n.jsx)(r.code,{children:`kilobyte`}),`، `,(0,n.jsx)(r.code,{children:`megabit`}),`، `,(0,n.jsx)(r.code,{children:`megabyte`}),`، `,(0,n.jsx)(r.code,{children:`gigabit`}),`، `,(0,n.jsx)(r.code,{children:`gigabyte`}),`، `,(0,n.jsx)(r.code,{children:`terabit`}),`، `,(0,n.jsx)(r.code,{children:`terabyte`}),`، `,(0,n.jsx)(r.code,{children:`petabyte`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`المدة الزمنية (10 وحدات)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`year`}),`، `,(0,n.jsx)(r.code,{children:`month`}),`، `,(0,n.jsx)(r.code,{children:`week`}),`، `,(0,n.jsx)(r.code,{children:`day`}),`، `,(0,n.jsx)(r.code,{children:`hour`}),`، `,(0,n.jsx)(r.code,{children:`minute`}),`، `,(0,n.jsx)(r.code,{children:`second`}),`، `,(0,n.jsx)(r.code,{children:`millisecond`}),`، `,(0,n.jsx)(r.code,{children:`microsecond`}),`، `,(0,n.jsx)(r.code,{children:`nanosecond`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`الطول (9 وحدات)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`centimeter`}),`، `,(0,n.jsx)(r.code,{children:`meter`}),`، `,(0,n.jsx)(r.code,{children:`kilometer`}),`، `,(0,n.jsx)(r.code,{children:`millimeter`}),`، `,(0,n.jsx)(r.code,{children:`foot`}),`، `,(0,n.jsx)(r.code,{children:`inch`}),`، `,(0,n.jsx)(r.code,{children:`yard`}),`، `,(0,n.jsx)(r.code,{children:`mile`}),`، `,(0,n.jsx)(r.code,{children:`mile-scandinavian`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`الكتلة (5 وحدات)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`gram`}),`، `,(0,n.jsx)(r.code,{children:`kilogram`}),`، `,(0,n.jsx)(r.code,{children:`ounce`}),`، `,(0,n.jsx)(r.code,{children:`pound`}),`، `,(0,n.jsx)(r.code,{children:`stone`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`الحجم (4 وحدات)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`liter`}),`، `,(0,n.jsx)(r.code,{children:`milliliter`}),`، `,(0,n.jsx)(r.code,{children:`gallon`}),`، `,(0,n.jsx)(r.code,{children:`fluid-ounce`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`المساحة (وحدتان)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`acre`}),`، `,(0,n.jsx)(r.code,{children:`hectare`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`درجة الحرارة (وحدتان)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`celsius`}),`، `,(0,n.jsx)(r.code,{children:`fahrenheit`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`الزاوية (وحدة واحدة)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`degree`})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`التركيز (وحدة واحدة)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`percent`})}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`كما أن `,(0,n.jsx)(r.strong,{children:`الوحدات المركّبة`}),` مدعومة أيضاً (مثل `,(0,n.jsx)(r.code,{children:`'meter-per-second'`}),`، `,(0,n.jsx)(r.code,{children:`'kilogram-per-square-meter'`}),`)`]}),`
`,(0,n.jsxs)(r.h4,{id:`خيارات-عرض-الوحدات`,children:[`خيارات عرض الوحدات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#خيارات-عرض-الوحدات`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'long'`}),` - اسم الوحدة الكامل (مثل "12.34 meters")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'short'`}),` - الوحدة المختصرة (مثل "12.34 m")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'narrow'`}),` - الأكثر إيجازاً (مثل "12.34m")`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`أمثلة-الاستخدام`,children:[`أمثلة الاستخدام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#أمثلة-الاستخدام`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`الاستيراد-العام`,children:[`الاستيراد العام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستيراد-العام`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` currency `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currencySign`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'accounting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`currency`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`-`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Unit formatting`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` unit `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'unit'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`unit`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilometer-per-hour'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`unitDisplay`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`unit`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "100 kilometers per hour"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Rounding with increment`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` rounded `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`roundingIncrement`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`5`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minimumFractionDigits`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`maximumFractionDigits`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`rounded`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`10.03`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "$10.05" (rounded to nearest 0.05)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Format range`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` range `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'percent'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`range`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatRange`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`20`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "20%–30%"`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`لا يتضمن الاستيراد العام تصريحات أنواع TypeScript.
لمشاريع TypeScript، نوصي باستخدام استيراد وحدات ES بدلاً من ذلك.`}),(0,n.jsx)(r.p,{children:`إذا اخترت استخدام الاستيراد العام، فلتجنب أخطاء الأنواع، يجب عليك تضمين ملفات تصريح الأنواع المقابلة (.d.ts) يدوياً في مشروعك.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`وحدات-es`,children:[`وحدات ES`,(0,n.jsx)(r.a,{className:`header-link`,href:`#وحدات-es`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` currency `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currencySign`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'accounting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`currency`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`-`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`التثبيت`,children:[`التثبيت`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-numberformat
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`المتطلبات`,children:[`المتطلبات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#المتطلبات`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`تتطلب هذه الحزمة القدرات التالية:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`دعم `,(0,n.jsx)(r.code,{children:`Proxy`}),` الأصلي لسلوك الباني.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:(0,n.jsx)(r.code,{children:`Intl.getCanonicalLocales`})}),` أو `,(0,n.jsx)(r.a,{href:`intl-getcanonicallocales`,children:`المكتبة التكميلية`})]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:(0,n.jsx)(r.code,{children:`Intl.Locale`})}),` أو `,(0,n.jsx)(r.a,{href:`intl-locale`,children:`المكتبة التكميلية`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:(0,n.jsx)(r.code,{children:`Intl.PluralRules`})}),` أو `,(0,n.jsx)(r.a,{href:`intl-pluralrules`,children:`المكتبة التكميلية`}),`.`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`الميزات`,children:[`الميزات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الميزات`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`كل ما ورد في مواصفة واجهة برمجة التدويل ES2020 (`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402`,children:`https://tc39.es/ecma402`}),`).`]}),`
`,(0,n.jsxs)(r.p,{children:[`تُدعم أنظمة الترقيم الرقمية من CLDR عبر خيار `,(0,n.jsx)(r.code,{children:`numberingSystem`}),`
أو امتداد `,(0,n.jsx)(r.code,{children:`nu`}),` للغة المحلية. ويستخدم التنسيق أرقام كل نظام
ورموزه وأنماط لغته المحلية، بما في ذلك أرقام المستوى التكميلي مثل Adlam:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`numberingSystem`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'adlm'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`12345.67`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// '𞥑𞥒,𞥓𞥔𞥕.𞥖𞥗'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`عبر-polyfill-fastlyio`,children:[`عبر polyfill-fastly.io`,(0,n.jsx)(r.a,{className:`header-link`,href:`#عبر-polyfill-fastlyio`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يمكنك استخدام `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`منشئ الروابط polyfill-fastly.io`}),` لإنشاء وسم script للمكتبة التكميلية لـ `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),`. لا يتضمن الرابط المُنشأ افتراضياً أي بيانات للغات المحلية. ولإضافة بيانات اللغة المحلية، ألحق `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.~locale.<locale>`}),`، بالإضافة إلى بيانات اللغة المحلية لأي مكتبات تكميلية مطلوبة، بقائمة الميزات لديك. على سبيل المثال:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`أو إذا كانت `,(0,n.jsx)(r.code,{children:`Intl.PluralRules`}),` تحتاج إلى مكتبة تكميلية أيضاً:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en,Intl.PluralRules.~locale.en`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`بسيط`,children:[`بسيط`,(0,n.jsx)(r.a,{className:`header-link`,href:`#بسيط`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`الاستيراد-الديناميكي-واكتشاف-القدرات`,children:[`الاستيراد الديناميكي واكتشاف القدرات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستيراد-الديناميكي-واكتشاف-القدرات`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تتحقق `,(0,n.jsx)(r.code,{children:`shouldPolyfill()`}),` من الدعم الأصلي لاستعلامات اللغة المحلية وتنسيق النطاقات
وتنسيق الأجزاء. كما أن فشل فحص المضيف بإطلاق خطأ يختار المكتبة التكميلية أيضاً.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`@formatjs/intl-numberformat/locale-data/`}),(0,n.jsxs)(r.span,{className:`token interpolation`,children:[(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token string`,children:`.js`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`الوحدات-المدعومة`,children:[`الوحدات المدعومة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الوحدات-المدعومة`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`الوحدات-البسيطة`,children:[`الوحدات البسيطة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الوحدات-البسيطة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`حالياً، تعرّف `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-issanctionedsimpleunitidentifier`,children:`المواصفة`}),` قائمة بالوحدات المعتمدة على النحو التالي.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Unit`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'acre'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'bit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'byte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'celsius'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'centimeter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'day'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'degree'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'fahrenheit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'fluid-ounce'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'foot'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gallon'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gigabit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gigabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gram'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'hectare'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'hour'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'inch'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilobit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilobyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilogram'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilometer'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'liter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'megabit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'megabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'meter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'microsecond'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'mile'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'mile-scandinavian'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'millimeter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'milliliter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'millisecond'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'minute'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'month'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'nanosecond'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'ounce'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'percent'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'petabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'pound'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'second'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'stone'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'terabit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'terabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'week'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'yard'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'year'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`الوحدات-المركّبة`,children:[`الوحدات المركّبة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الوحدات-المركّبة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يمكنك تحديد وحدة بصيغة `,(0,n.jsx)(r.code,{children:`X-per-Y`}),`، حيث `,(0,n.jsx)(r.code,{children:`X`}),` و`,(0,n.jsx)(r.code,{children:`Y`}),` وحدتان بسيطتان معتمدتان (مثل `,(0,n.jsx)(r.code,{children:`kilometer-per-hour`}),`).
وستختار المكتبة أنسب نمط موطّن لتنسيق هذه الوحدة المركّبة.`]}),`
`,(0,n.jsxs)(r.h2,{id:`التحقق-من-نظام-الترقيم`,children:[`التحقق من نظام الترقيم`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التحقق-من-نظام-الترقيم`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يعود خيار `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` سليم البنية ولكنه غير مدعوم كبديل احتياطي إلى نظام الترقيم
المدعوم للغة المحلية. ولا تُطلق خطأ `,(0,n.jsx)(r.code,{children:`RangeError`}),` إلا معرّفات أنواع Unicode غير السليمة.`]}),`
`,(0,n.jsxs)(r.h2,{id:`الخيارات-القابلة-للاستدعاء`,children:[`الخيارات القابلة للاستدعاء`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الخيارات-القابلة-للاستدعاء`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`يمكن أن تكون الخيارات كائنات دوال تحمل خصائص تنسيق. ويقرأ الباني
تلك الخصائص دون استدعاء الدالة.`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` options `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Object`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`assign`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`maximumFractionDigits`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`NumberFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` options`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`1.234`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// '1.23'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`اختبارات-المطابقة`,children:[`اختبارات المطابقة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#اختبارات-المطابقة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ينفّذ هدف `,(0,n.jsx)(r.code,{children:`:test262`}),` في المستودع الاختبارات الأصلية ويتحقق من خط أساس صريح
للإخفاقات المعروفة. ولا يعني نجاح فحص خط الأساس اجتياز كل اختبار.
شغّل `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-numberformat:test262-strict`}),` لاشتراط عدم وجود أي
إخفاقات. ويُبلغ كلا الوضعين عن عدد عمليات التنفيذ الناجحة والفاشلة بشكل منفصل.`]}),`
`,(0,n.jsxs)(r.p,{children:[`مع `,(0,n.jsx)(r.code,{children:`signDisplay: "exceptZero"`}),`، لا تحمل القيمة NaN أي إشارة (`,(0,n.jsx)(r.code,{children:`"NaN"`}),` بالإنجليزية).
بينما لا يزال `,(0,n.jsx)(r.code,{children:`signDisplay: "always"`}),` يضمّن علامة الجمع (`,(0,n.jsx)(r.code,{children:`"+NaN"`}),`).`]}),`
`,(0,n.jsxs)(r.h3,{id:`معاملات-النطاق`,children:[`معاملات النطاق`,(0,n.jsx)(r.a,{className:`header-link`,href:`#معاملات-النطاق`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تتطلب `,(0,n.jsx)(r.code,{children:`formatRange(start, end)`}),` و`,(0,n.jsx)(r.code,{children:`formatRangeToParts(start, end)`}),` كلا
الطرفين. وتُطلق الأطراف المفقودة أو ذات القيمة `,(0,n.jsx)(r.code,{children:`undefined`}),` خطأ `,(0,n.jsx)(r.code,{children:`TypeError`}),` قبل تحويل
أي من القيمتين. كما تُطلق أطراف NaN خطأ `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تُطلق دوال التنسيق خطأ `,(0,n.jsx)(r.code,{children:`TypeError`}),` لقيم Symbol، بما في ذلك الكائنات التي
تتحول إلى Symbol. وتظل السلاسل الرقمية غير الصالحة تُنسّق كـ NaN.`]}),`
`,(0,n.jsxs)(r.h3,{id:`التحقق-من-صحة-الخيارات`,children:[`التحقق من صحة الخيارات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التحقق-من-صحة-الخيارات`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`معرّفات الوحدات حساسة لحالة الأحرف: `,(0,n.jsx)(r.code,{children:`mile`}),` صالحة، بينما يُطلق `,(0,n.jsx)(r.code,{children:`MILE`}),` خطأ `,(0,n.jsx)(r.code,{children:`RangeError`}),`،
حتى عندما لا يعرض النمط المختار الوحدات. كما تُطلق زيادات التقريب غير المدعومة
خطأ `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تُعد `,(0,n.jsx)(r.code,{children:`microsecond`}),` و`,(0,n.jsx)(r.code,{children:`nanosecond`}),` وحدتين مدعومتين، بما في ذلك في الوحدات المركّبة
وقائمة `,(0,n.jsx)(r.code,{children:`Intl.supportedValuesOf("unit")`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`يحافظ تحميل بيانات اللغة المحلية `,(0,n.jsx)(r.code,{children:`und`}),` على بيانات الإنجليزية الحالية. وتبقى الأنماط الجذرية
منفصلة عن الأنماط الخاصة باللغات، بغض النظر عن ترتيب التسجيل.`]}),`
`,(0,n.jsxs)(r.h3,{id:`الدوال-المدمجة`,children:[`الدوال المدمجة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الدوال-المدمجة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`دوال NumberFormat قابلة للاستدعاء ولكن لا يمكن بناؤها باستخدام `,(0,n.jsx)(r.code,{children:`new`}),`.
وليست لها خاصية `,(0,n.jsx)(r.code,{children:`prototype`}),` خاصة بها.`]}),`
`,(0,n.jsxs)(r.h3,{id:`أولوية-التقريب`,children:[`أولوية التقريب`,(0,n.jsx)(r.a,{className:`header-link`,href:`#أولوية-التقريب`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تقارن `,(0,n.jsx)(r.code,{children:`roundingPriority`}),` دقة التقريب قبل إزالة الأصفار اللاحقة.
فمع `,(0,n.jsx)(r.code,{children:`minimumSignificantDigits: 2`}),` و`,(0,n.jsx)(r.code,{children:`minimumFractionDigits: 2`}),`، ينتج عن تنسيق `,(0,n.jsx)(r.code,{children:`1`}),`
القيمة `,(0,n.jsx)(r.code,{children:`"1.0"`}),` مع `,(0,n.jsx)(r.code,{children:`"morePrecision"`}),` والقيمة `,(0,n.jsx)(r.code,{children:`"1.00"`}),` مع `,(0,n.jsx)(r.code,{children:`"lessPrecision"`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`التحقق-من-المستقبل-receiver`,children:[`التحقق من المستقبل (Receiver)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التحقق-من-المستقبل-receiver`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تتطلب دوال التنسيق مستقبل NumberFormat مهيأً. وتُطلق الكائنات العادية،
والكائنات التي ترث من NumberFormat.prototype، والوكلاء (proxies) المحيطون بالنسخ
خطأ `,(0,n.jsx)(r.code,{children:`TypeError`}),` قبل تحويل المعاملات. ولا يؤدي تغيير النموذج الأولي لنسخة حقيقية
إلى إزالة علامتها الداخلية.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تُرجع `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` الخصائص بترتيب المواصفة، بما في ذلك
`,(0,n.jsx)(r.code,{children:`roundingPriority`}),` قبل `,(0,n.jsx)(r.code,{children:`trailingZeroDisplay`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`يستخدم اختيار صيغة الجمع الداخلي خيارات ذات نموذج أولي فارغ (null prototype)، مما يمنع دوال الجلب الموروثة
للخيارات من التأثير في NumberFormat أو مستهلكيها في RelativeTimeFormat.`}),`
`,(0,n.jsxs)(r.p,{children:[`يحترم `,(0,n.jsx)(r.code,{children:`useGrouping: "auto"`}),` الحد الأدنى لخانات التجميع في CLDR. فتبقى الأرقام البولندية المكونة
من أربع خانات غير مجمّعة؛ بينما لا يزال `,(0,n.jsx)(r.code,{children:`"always"`}),` يطلب التجميع.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تسجّل بيانات اللغات المحلية متغيرات المحتوى الافتراضي في CLDR، مثل `,(0,n.jsx)(r.code,{children:`en-US`}),` للإنجليزية.
ويحافظ تحميل البيانات الإقليمية على بيانات اللغة المحمّلة صراحةً.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تحافظ نطاقات الأرقام على الفواصل الخاصة باللغة المحلية. وتُوسم اللواصق المشتركة (affixes) بـ
`,(0,n.jsx)(r.code,{children:`shared`}),` في `,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),`؛ بينما تبقى إشارات الأطراف المختلفة منفصلة.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تستخدم النطاقات التي يتطابق تنسيق طرفيها علامة تقريب مراعية للغة المحلية،
مثل `,(0,n.jsx)(r.code,{children:`~$3`}),` في الإنجليزية. ويتبع موضعها نمط الإشارة الخاص باللغة المحلية.`]}),`
`,(0,n.jsx)(r.p,{children:`يمكن للإشارات المتطابقة مشاركة لاصقة العملة أو الوحدة عبر النطاق؛ بينما تبقى الإشارات المختلطة
منفصلة.`}),`
`,(0,n.jsxs)(r.h2,{id:`المعالجة-المسبقة-لأنماط-اللغات-المحلية`,children:[`المعالجة المسبقة لأنماط اللغات المحلية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#المعالجة-المسبقة-لأنماط-اللغات-المحلية`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تتضمن حزم اللغات المحلية المولّدة أنماط أرقام مُعدّة مسبقاً مشتركة مع حزمة Rust SDK.
وتظل حمولات اللغات المحلية الحالية التي لا تحتوي على أنماط مُعدّة مدعومة عبر
`,(0,n.jsx)(r.code,{children:`NumberFormat.__addLocaleData()`}),`. وتبقى عمليات الاستيراد لكل لغة محلية قابلة للتشذيب (tree-shakeable).`]}),`
`,(0,n.jsxs)(r.h2,{id:`امتداد-rust-لمحرّك-hermes`,children:[`امتداد Rust لمحرّك Hermes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#امتداد-rust-لمحرّك-hermes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تنفّذ الحزمة التجريبية `,(0,n.jsx)(r.code,{children:`formatjs_intl_numberformat`}),` التنسيق
والأجزاء والنطاقات والخيارات المحلولة ببيانات CLDR المولّدة نفسها المستخدمة في
المكتبة التكميلية لـ TypeScript. وتدعم الأنماط العشرية والنسبة المئوية والعملة والوحدات،
بما في ذلك الترميز المختصر والعلمي والهندسي.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تُصرّف `,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`حزمة Hermes Intl SDK`}),` بيانات اللغات المحلية المختارة
داخل Rust. ولمزودي Rust المخصصين، ابنِ `,(0,n.jsx)(r.code,{children:`//crates/intl_numberformat:locale_data`}),`
واستخدم `,(0,n.jsx)(r.code,{children:`Registry::add_locale_data`}),`؛ إذ يبدأ السجل غير المُصرَّف فارغاً. وتحتفظ المنسّقات
الحالية بسجلات لغاتها المحلية عند تسجيل حزمة بديلة.
وتُحدّث `,(0,n.jsx)(r.code,{children:`add_unit_data`}),` أنماط الوحدات المشتركة صراحةً.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تقبل `,(0,n.jsx)(r.code,{children:`Registry::create`}),` وسوم اللغات المحلية والخيارات ذات الأنواع المحدّدة. وتقبل دوال التنسيق
سلاسل ToIntlMathematicalValue الموحّدة من المضيف، مع الحفاظ على أعداد
BigInt الصحيحة الدقيقة. وتتولى واجهة Hermes تحويل الأنواع القابل للملاحظة في JavaScript وترتيب دوال جلب الخيارات.
تلتقط واجهة C ABI المملوكة حل اللغة المحلية بشكل منفصل عن خيارات التنسيق
اللاحقة، مما يحافظ على النسخ الحالية عند استبدال السجل أو تدميره.
اربط هدف SDK `,(0,n.jsx)(r.code,{children:`:numberformat`}),` واستدعِ `,(0,n.jsx)(r.code,{children:`formatjs::installNumberFormat`}),` بعد
التقييس. وللإعداد المُصرَّف مسبقاً، استخدم `,(0,n.jsx)(r.code,{children:`js/38-IntlNumberFormat.js`}),` وصيغة
المثبّت التي تأخذ كائن الإعداد. وللتجاوزات الصريحة في وقت التشغيل، استخدم
`,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.__addLocaleData(jsonText)`}),`؛ ولا تتطلب قواعد الجمع المملوكة لها
تثبيت JS PluralRules. تتضمن حزمة SDK أرشيفات Linux/macOS وترويسات
عامة ومصدر المهايئ (adapter) ومثال اختبار دخاني مستقل ومحدّد الأنواع للمستهلك.
راجع `,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`دليل Hermes SDK`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`تستخدم الأسس العلمية أرقاماً موطّنة، بشكل مستقل عن زيادات تقريب الجزء العشري.
وتعود ترجمات أسماء العملات المفقودة كبديل احتياطي إلى رمز العملة.`}),`
`,(0,n.jsxs)(r.h2,{id:`الأداء-المقاس`,children:[`الأداء المقاس`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الأداء-المقاس`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-وjavascript-الأصلية`,children:[`TypeScript وJavaScript الأصلية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-وjavascript-الأصلية`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`قيس في 2026-10-31 على جهاز Apple M4 Max بنظام macOS arm64 وNode 24.14.0 / ICU 78.2؛ المصدر `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. الوسيط لسبع جولات بعد الإحماء.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`العملية`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS عملية/ث`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS مع جميع المساعدات عملية/ث`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`JS الأصلية عملية/ث`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format decimal`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,599,170`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,587,734`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,831,639`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,485,792`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,448,501`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`830,322`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`585,925`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`584,530`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`63,138`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`621,251`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`627,891`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`55,439`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`time values x60`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`79,629`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`80,705`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`98,065`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format currency`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,212,590`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,200,218`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,460,517`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format unit`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`847,284`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`510,565`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,103,808`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format percent`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,484,939`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,473,882`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,439,826`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format scientific`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`821,324`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`831,359`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,729,988`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format compact`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`320,403`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`271,129`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,385,488`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format significant digits`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`728,792`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`760,763`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,430,845`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`construct + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`414,271`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`388,558`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`212,664`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`تستخدم TS مساعدات Intl من المضيف؛ بينما تثبّت TS مع جميع المساعدات كافة واجهات برمجة FormatJS Intl.
يُستبعد تحميل الوحدات وتسجيل البيانات. وتشمل صفوف الإنشاء
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. هذه اختبارات أداء دقيقة على سطح المكتب؛ وقد تختلف بيانات اللغات المحلية
الأصلية. تشير العلامة † إلى الصفوف ذات التباين العالي (نسبة الأعلى/الأدنى للجولة > 1.5). راجع `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`أحمال العمل والأوامر والنتائج الخام`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`نواة-rust`,children:[`نواة Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#نواة-rust`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`عملية نواة Rust`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`ميكروثانية/استدعاء`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`نواة Rust عملية/ث`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format decimal`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.430`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,326,815`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.409`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,442,026`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.035`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`966,362`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.950`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,052,147`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`time values x60`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`14.991`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`66,706`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format currency`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.675`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,480,993`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format unit`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.022`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`978,777`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format percent`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.549`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,820,686`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format scientific`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.565`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,770,631`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format compact`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.717`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,394,030`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format significant digits`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.483`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,068,331`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`construct + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.057`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`945,655`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`الجهاز ومراجعة المصدر نفسهما، مع بناء Rust محسّن، وسبع جولات بعد الإحماء.
تستبعد توقيتات نواة Rust تكلفة Hermes/JSI وحدود JS؛ والمدخلات عبارة عن سلاسل
Rust/UTF-16 مُعدّة مسبقاً. وتمنع اختلافات البيانات وحدود واجهات البرمجة تقديم ادعاءات تسريع مباشرة
مقابل TS/JS الأصلية. تشير العلامة † إلى نسبة أعلى/أدنى للجولة > 1.5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`تفاصيل أحمال العمل والنتائج الخام`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};