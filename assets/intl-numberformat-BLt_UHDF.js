import{n as e,t}from"./index-sfqAyFaO.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`مكتبة تكميلية لواجهة `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` و`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString`,children:n.jsx(r.code,{children:`Number.prototype.toLocaleString`})}),` وفق معيار ESNext.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-numberformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-numberformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-numberformat`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`التوافق-مع-مواصفات-ecma-402`,children:[`التوافق مع مواصفات ECMA-402`,n.jsx(r.a,{className:`header-link`,href:`#التوافق-مع-مواصفات-ecma-402`,children:`#`})]}),`
`,n.jsx(r.p,{children:`يستخدم الوصول إلى الفتحات الخاصة (Private slots) وذاكرات التخزين المؤقت لأنماط الأرقام القياسية عمليات WeakMap
يتم التقاطها عند تحميل الوحدات.`}),`
`,n.jsxs(r.p,{children:[`تُنفذ هذه الحزمة واجهة `,n.jsx(r.code,{children:`Intl.NumberFormat`}),`. راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير المطابقة`}),` للاطلاع على التغطية المختبرة والقيود المعروفة.`]}),`
`,n.jsxs(r.p,{children:[`تحتوي نتائج `,n.jsx(r.code,{children:`formatToParts`}),` ذات القيمة الواحدة على كائنات جديدة بخصائص بيانات خاصة بها
قابلة للكتابة والتعداد والتهيئة لكل من `,n.jsx(r.code,{children:`type`}),` و`,n.jsx(r.code,{children:`value`}),`.`]}),`
`,n.jsxs(r.h3,{id:`-جميع-الميزات-منفّذة`,children:[`✅ جميع الميزات منفّذة`,n.jsx(r.a,{className:`header-link`,href:`#-جميع-الميزات-منفّذة`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`الدوال-الأساسية`,children:[`الدوال الأساسية`,n.jsx(r.a,{className:`header-link`,href:`#الدوال-الأساسية`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`format(number)`})}),` - تنسيق رقم واحد`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatToParts(number)`})}),` - تنسيق رقم وإرجاع مصفوفة من الأجزاء`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRange(start, end)`})}),` - تنسيق نطاق رقمي (`,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`NumberFormat v3`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRangeToParts(start, end)`})}),` - تنسيق نطاق رقمي وإرجاع مصفوفة من الأجزاء مع إسناد المصدر`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` - إرجاع خيارات التنسيق المحلولة`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`استدعاءات-الباني-القديمة`,children:[`استدعاءات الباني القديمة`,n.jsx(r.a,{className:`header-link`,href:`#استدعاءات-الباني-القديمة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يُرجع استدعاء `,n.jsx(r.code,{children:`NumberFormat.call(receiver, locales, options)`}),` مع مستقبل يرث
من `,n.jsx(r.code,{children:`NumberFormat.prototype`}),` ذلك المستقبل مزوّداً بمنسّق مخفي.
وتستخدم دالتاه `,n.jsx(r.code,{children:`format`}),` و`,n.jsx(r.code,{children:`resolvedOptions`}),` هذا المنسّق المخفي.
بينما تتطلب `,n.jsx(r.code,{children:`formatToParts`}),` و`,n.jsx(r.code,{children:`formatRange`}),` و`,n.jsx(r.code,{children:`formatRangeToParts`}),` منسّقاً مهيأً
وتُطلق خطأً عند استخدامها مع هذه المغلّفات. كما يُطلق تكرار التهيئة القديمة خطأً.
ويحافظ استدعاء منسّق مهيأ مسبقاً على خياراته الأصلية.`]}),`
`,n.jsx(r.p,{children:`تقبل دوال اللغة المحلية المثبّتة لـ Number وBigInt القيم الأولية والقيم
المغلّفة من نوعها الخاص. وتُطلق المستقبلات غير الصالحة خطأً قبل قراءة الخيارات.`}),`
`,n.jsxs(r.h4,{id:`أنماط-التنسيق`,children:[`أنماط التنسيق`,n.jsx(r.a,{className:`header-link`,href:`#أنماط-التنسيق`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'decimal'`})}),` - تنسيق رقمي عادي (افتراضي)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'currency'`})}),` - تنسيق العملات (مثل "$1,234.56")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'percent'`})}),` - تنسيق النسبة المئوية (مثل "12.34%")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'unit'`})}),` - تنسيق الوحدات (مثل "12.34 meters")`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`ميزات-numberformat-v3`,children:[`ميزات NumberFormat v3`,n.jsx(r.a,{className:`header-link`,href:`#ميزات-numberformat-v3`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`جميع الميزات الواردة في `,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`مقترح Intl.NumberFormat v3`}),` منفّذة بالكامل:`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`1. formatRange وformatRangeToParts`})}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` nf `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatRange`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token number`,children:`200`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "$100.00 – $200.00"`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`2. خيار useGrouping المحسّن`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'always'`}),` - استخدام فواصل التجميع دائماً`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),` (افتراضي) - استخدام التجميع بناءً على اللغة المحلية`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'min2'`}),` - التجميع فقط عند وجود خانتين على الأقل`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`false`}),` - عدم استخدام التجميع أبداً`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`3. خيارات التقريب الشاملة`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`roundingIncrement`}),` - التقريب إلى زيادات محددة (1، 2، 5، 10، 20، 25، 50، 100، ...)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`roundingMode`}),` - تسعة أوضاع تقريب:`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'ceil'`}),`، `,n.jsx(r.code,{children:`'floor'`}),`، `,n.jsx(r.code,{children:`'expand'`}),`، `,n.jsx(r.code,{children:`'trunc'`}),`، `,n.jsx(r.code,{children:`'halfCeil'`}),`، `,n.jsx(r.code,{children:`'halfFloor'`}),`، `,n.jsx(r.code,{children:`'halfExpand'`}),`، `,n.jsx(r.code,{children:`'halfTrunc'`}),`، `,n.jsx(r.code,{children:`'halfEven'`})]}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`roundingPriority`}),` - التحكم في التقريب بين الأرقام المعنوية والخانات العشرية`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),`، `,n.jsx(r.code,{children:`'morePrecision'`}),`، `,n.jsx(r.code,{children:`'lessPrecision'`})]}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`trailingZeroDisplay`}),` - التحكم في الأصفار اللاحقة`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),` (افتراضي)، `,n.jsx(r.code,{children:`'stripIfInteger'`})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`4. دعم الأعداد العشرية النصية`})}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Preserve precision for very large/small numbers`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'12345678901234567890'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`5. خيار signDisplay المحسّن`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),` (افتراضي)، `,n.jsx(r.code,{children:`'always'`}),`، `,n.jsx(r.code,{children:`'never'`}),`، `,n.jsx(r.code,{children:`'exceptZero'`}),`، `,n.jsx(r.code,{children:`'negative'`})]}),`
`]}),`
`,n.jsxs(r.h4,{id:`الاحتفاظ-بالأصفار-اللاحقة-المرحلة-3`,children:[`الاحتفاظ بالأصفار اللاحقة (المرحلة 3)`,n.jsx(r.a,{className:`header-link`,href:`#الاحتفاظ-بالأصفار-اللاحقة-المرحلة-3`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تُنفذ `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-keep-trailing-zeros/`,children:`مسودة الاحتفاظ بالأصفار اللاحقة (Keep trailing zeros)`}),`.
تحتفظ السلاسل الرقمية بدقتها ضمن حدود الخانات المهيأة.
ويستخدم الترميز العلمي والهندسي القيمة العشرية الدقيقة لاختيار الأس.
بينما تحتفظ مدخلات Number وBigInt بسلوكها الحالي.`]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` nf `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'1.00'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1.00"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'1.0000'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1.000" (default maximumFractionDigits: 3)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatRange`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'1.0'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'1.00'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1.0–1.00"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`trailingZeroDisplay`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'stripToMinimum'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'1.00'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1"`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`يزيل `,n.jsx(r.code,{children:`stripToMinimum`}),` الأصفار اللاحقة المصدرية التي تتجاوز الحد الأدنى المهيأ
للخانات الكسرية أو المعنوية. بينما يزيل `,n.jsx(r.code,{children:`stripIfInteger`}),` الجزء الكسري فقط عندما تكون
النتيجة المقرّبة عدداً صحيحاً. كما يحتفظ الترميز الأسي في السلاسل المدخلة بدقة
المصدر أيضاً: إذ تُرجع `,n.jsx(r.code,{children:`nf.format('1.20e1')`}),` القيمة `,n.jsx(r.code,{children:`"12.0"`}),`.
ونظراً لأن هذا المقترح في المرحلة 3، لا تتطلبه `,n.jsx(r.code,{children:`shouldPolyfill(locale)`}),`
افتراضياً؛ مرّر `,n.jsx(r.code,{children:`shouldPolyfill(locale, {stage3: true})`}),` لاكتشاف غياب الدعم
الأصلي أو استورد `,n.jsx(r.code,{children:`@formatjs/intl-numberformat/polyfill-force.js`}),`.`]}),`
`,n.jsxs(r.h4,{id:`أنماط-الترميز`,children:[`أنماط الترميز`,n.jsx(r.a,{className:`header-link`,href:`#أنماط-الترميز`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'standard'`})}),` - الترميز العادي (افتراضي)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'scientific'`})}),` - الترميز العلمي (مثل "1.234E3")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'engineering'`})}),` - الترميز الهندسي (مثل "1.234E3")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'compact'`})}),` - الترميز المختصر (مثل "1.2K"، "1.2M")`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`compactDisplay`}),`: `,n.jsx(r.code,{children:`'short'`}),` أو `,n.jsx(r.code,{children:`'long'`})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`يحافظ الترميز المختصر على علامات النسبة المئوية وتنسيق العملات والتنسيق المحاسبي.
ولا يزال `,n.jsx(r.code,{children:`useGrouping`}),` سارياً. وتبقى أجزاء النسبة المئوية من نوع `,n.jsx(r.code,{children:`percentSign`}),`. وتختلف بعض تخطيطات ICU الأصلية
عن النموذج الحالي لـ ECMA-402؛ راجع `,n.jsx(r.a,{href:`https://github.com/tc39/ecma402/pull/1117`,children:`طلب السحب للمواصفة #1117`}),`.`]}),`
`,n.jsxs(r.h4,{id:`خيارات-العملات`,children:[`خيارات العملات`,n.jsx(r.a,{className:`header-link`,href:`#خيارات-العملات`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`currencyDisplay`}),`: `,n.jsx(r.code,{children:`'symbol'`}),`، `,n.jsx(r.code,{children:`'narrowSymbol'`}),`، `,n.jsx(r.code,{children:`'code'`}),`، `,n.jsx(r.code,{children:`'name'`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`currencySign`}),`: `,n.jsx(r.code,{children:`'standard'`}),`، `,n.jsx(r.code,{children:`'accounting'`})]}),`
`,n.jsx(r.li,{children:`جميع رموز عملات ISO 4217 مدعومة (أكثر من 150 عملة)`}),`
`]}),`
`,n.jsxs(r.h4,{id:`دعم-الوحدات`,children:[`دعم الوحدات`,n.jsx(r.a,{className:`header-link`,href:`#دعم-الوحدات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`جميع `,n.jsx(r.strong,{children:`الوحدات الـ 45 المعتمدة في ECMA-402`}),` مدعومة بالكامل:`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الرقمية (11 وحدة)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`bit`}),`، `,n.jsx(r.code,{children:`byte`}),`، `,n.jsx(r.code,{children:`kilobit`}),`، `,n.jsx(r.code,{children:`kilobyte`}),`، `,n.jsx(r.code,{children:`megabit`}),`، `,n.jsx(r.code,{children:`megabyte`}),`، `,n.jsx(r.code,{children:`gigabit`}),`، `,n.jsx(r.code,{children:`gigabyte`}),`، `,n.jsx(r.code,{children:`terabit`}),`، `,n.jsx(r.code,{children:`terabyte`}),`، `,n.jsx(r.code,{children:`petabyte`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`المدة الزمنية (10 وحدات)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`year`}),`، `,n.jsx(r.code,{children:`month`}),`، `,n.jsx(r.code,{children:`week`}),`، `,n.jsx(r.code,{children:`day`}),`، `,n.jsx(r.code,{children:`hour`}),`، `,n.jsx(r.code,{children:`minute`}),`، `,n.jsx(r.code,{children:`second`}),`، `,n.jsx(r.code,{children:`millisecond`}),`، `,n.jsx(r.code,{children:`microsecond`}),`، `,n.jsx(r.code,{children:`nanosecond`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الطول (9 وحدات)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`centimeter`}),`، `,n.jsx(r.code,{children:`meter`}),`، `,n.jsx(r.code,{children:`kilometer`}),`، `,n.jsx(r.code,{children:`millimeter`}),`، `,n.jsx(r.code,{children:`foot`}),`، `,n.jsx(r.code,{children:`inch`}),`، `,n.jsx(r.code,{children:`yard`}),`، `,n.jsx(r.code,{children:`mile`}),`، `,n.jsx(r.code,{children:`mile-scandinavian`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الكتلة (5 وحدات)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`gram`}),`، `,n.jsx(r.code,{children:`kilogram`}),`، `,n.jsx(r.code,{children:`ounce`}),`، `,n.jsx(r.code,{children:`pound`}),`، `,n.jsx(r.code,{children:`stone`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الحجم (4 وحدات)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`liter`}),`، `,n.jsx(r.code,{children:`milliliter`}),`، `,n.jsx(r.code,{children:`gallon`}),`، `,n.jsx(r.code,{children:`fluid-ounce`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`المساحة (وحدتان)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`acre`}),`، `,n.jsx(r.code,{children:`hectare`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`درجة الحرارة (وحدتان)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`celsius`}),`، `,n.jsx(r.code,{children:`fahrenheit`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الزاوية (وحدة واحدة)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`degree`})}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`التركيز (وحدة واحدة)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`percent`})}),`
`]}),`
`,n.jsxs(r.p,{children:[`كما أن `,n.jsx(r.strong,{children:`الوحدات المركّبة`}),` مدعومة أيضاً (مثل `,n.jsx(r.code,{children:`'meter-per-second'`}),`، `,n.jsx(r.code,{children:`'kilogram-per-square-meter'`}),`)`]}),`
`,n.jsxs(r.h4,{id:`خيارات-عرض-الوحدات`,children:[`خيارات عرض الوحدات`,n.jsx(r.a,{className:`header-link`,href:`#خيارات-عرض-الوحدات`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'long'`}),` - اسم الوحدة الكامل (مثل "12.34 meters")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'short'`}),` - الوحدة المختصرة (مثل "12.34 m")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'narrow'`}),` - الأكثر إيجازاً (مثل "12.34m")`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`أمثلة-الاستخدام`,children:[`أمثلة الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#أمثلة-الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`الاستيراد-العام`,children:[`الاستيراد العام`,n.jsx(r.a,{className:`header-link`,href:`#الاستيراد-العام`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` currency `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currencySign`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'accounting'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`currency`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`-`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Unit formatting`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` unit `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'unit'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`unit`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilometer-per-hour'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`unitDisplay`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`unit`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "100 kilometers per hour"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Rounding with increment`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` rounded `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`roundingIncrement`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`5`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minimumFractionDigits`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`maximumFractionDigits`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`rounded`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`10.03`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "$10.05" (rounded to nearest 0.05)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Format range`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` range `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'percent'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`range`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatRange`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`0.2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token number`,children:`0.3`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "20% – 30%"`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`لا يتضمن الاستيراد العام تصريحات أنواع TypeScript.
لمشاريع TypeScript، نوصي باستخدام استيراد وحدات ES بدلاً من ذلك.`}),n.jsx(r.p,{children:`إذا اخترت استخدام الاستيراد العام، فلتجنب أخطاء الأنواع، يجب عليك تضمين ملفات تصريح الأنواع المقابلة (.d.ts) يدوياً في مشروعك.`})]}),`
`,n.jsxs(r.h4,{id:`وحدات-es`,children:[`وحدات ES`,n.jsx(r.a,{className:`header-link`,href:`#وحدات-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill-force.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` currency `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currencySign`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'accounting'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`currency`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`-`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`التثبيت`,children:[`التثبيت`,n.jsx(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-numberformat
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`المتطلبات`,children:[`المتطلبات`,n.jsx(r.a,{className:`header-link`,href:`#المتطلبات`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تتطلب هذه الحزمة القدرات التالية:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`دعم `,n.jsx(r.code,{children:`Proxy`}),` الأصلي لسلوك الباني.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:n.jsx(r.code,{children:`Intl.getCanonicalLocales`})}),` أو `,n.jsx(r.a,{href:`intl-getcanonicallocales`,children:`المكتبة التكميلية`})]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:n.jsx(r.code,{children:`Intl.Locale`})}),` أو `,n.jsx(r.a,{href:`intl-locale`,children:`المكتبة التكميلية`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:n.jsx(r.code,{children:`Intl.PluralRules`})}),` أو `,n.jsx(r.a,{href:`intl-pluralrules`,children:`المكتبة التكميلية`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`الميزات`,children:[`الميزات`,n.jsx(r.a,{className:`header-link`,href:`#الميزات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`كل ما ورد في مواصفة واجهة برمجة التدويل ES2020 (`,n.jsx(r.a,{href:`https://tc39.es/ecma402`,children:`https://tc39.es/ecma402`}),`).`]}),`
`,n.jsxs(r.p,{children:[`تُدعم أنظمة الترقيم الرقمية من CLDR عبر خيار `,n.jsx(r.code,{children:`numberingSystem`}),`
أو امتداد `,n.jsx(r.code,{children:`nu`}),` للغة المحلية. ويستخدم التنسيق أرقام كل نظام
ورموزه وأنماط لغته المحلية، بما في ذلك أرقام المستوى التكميلي مثل Adlam:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`NumberFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`numberingSystem`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'adlm'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`12345.67`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// '𞥑𞥒,𞥓𞥔𞥕.𞥖𞥗'`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`عبر-polyfill-fastlyio`,children:[`عبر polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#عبر-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يمكنك استخدام `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`منشئ الروابط polyfill-fastly.io`}),` لإنشاء وسم script للمكتبة التكميلية لـ `,n.jsx(r.code,{children:`Intl.NumberFormat`}),`. لا يتضمن الرابط المُنشأ افتراضياً أي بيانات للغات المحلية. ولإضافة بيانات اللغة المحلية، ألحق `,n.jsx(r.code,{children:`Intl.NumberFormat.~locale.<locale>`}),`، بالإضافة إلى بيانات اللغة المحلية لأي مكتبات تكميلية مطلوبة، بقائمة الميزات لديك. على سبيل المثال:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`أو إذا كانت `,n.jsx(r.code,{children:`Intl.PluralRules`}),` تحتاج إلى مكتبة تكميلية أيضاً:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en,Intl.PluralRules.~locale.en`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`بسيط`,children:[`بسيط`,n.jsx(r.a,{className:`header-link`,href:`#بسيط`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),` `,n.jsx(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`الاستيراد-الديناميكي-واكتشاف-القدرات`,children:[`الاستيراد الديناميكي واكتشاف القدرات`,n.jsx(r.a,{className:`header-link`,href:`#الاستيراد-الديناميكي-واكتشاف-القدرات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تتحقق `,n.jsx(r.code,{children:`shouldPolyfill()`}),` من الدعم الأصلي لاستعلامات اللغة المحلية وتنسيق النطاقات
وتنسيق الأجزاء. كما أن فشل فحص المضيف بإطلاق خطأ يختار المكتبة التكميلية أيضاً.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`@formatjs/intl-numberformat/locale-data/`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`.js`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`الوحدات-المدعومة`,children:[`الوحدات المدعومة`,n.jsx(r.a,{className:`header-link`,href:`#الوحدات-المدعومة`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`الوحدات-البسيطة`,children:[`الوحدات البسيطة`,n.jsx(r.a,{className:`header-link`,href:`#الوحدات-البسيطة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`حالياً، تعرّف `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-issanctionedsimpleunitidentifier`,children:`المواصفة`}),` قائمة بالوحدات المعتمدة على النحو التالي.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Unit`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'acre'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'bit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'byte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'celsius'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'centimeter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'day'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'degree'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'fahrenheit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'fluid-ounce'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'foot'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gallon'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gigabit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gigabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gram'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'hectare'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'hour'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'inch'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilobit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilobyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilogram'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilometer'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'liter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'megabit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'megabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'meter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'microsecond'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'mile'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'mile-scandinavian'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'millimeter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'milliliter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'millisecond'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'minute'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'month'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'nanosecond'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'ounce'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'percent'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'petabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'pound'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'second'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'stone'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'terabit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'terabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'week'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'yard'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'year'`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`الوحدات-المركّبة`,children:[`الوحدات المركّبة`,n.jsx(r.a,{className:`header-link`,href:`#الوحدات-المركّبة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يمكنك تحديد وحدة بصيغة `,n.jsx(r.code,{children:`X-per-Y`}),`، حيث `,n.jsx(r.code,{children:`X`}),` و`,n.jsx(r.code,{children:`Y`}),` وحدتان بسيطتان معتمدتان (مثل `,n.jsx(r.code,{children:`kilometer-per-hour`}),`).
وستختار المكتبة أنسب نمط موطّن لتنسيق هذه الوحدة المركّبة.`]}),`
`,n.jsxs(r.h2,{id:`التحقق-من-نظام-الترقيم`,children:[`التحقق من نظام الترقيم`,n.jsx(r.a,{className:`header-link`,href:`#التحقق-من-نظام-الترقيم`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يعود خيار `,n.jsx(r.code,{children:`numberingSystem`}),` سليم البنية ولكنه غير مدعوم كبديل احتياطي إلى نظام الترقيم
المدعوم للغة المحلية. ولا تُطلق خطأ `,n.jsx(r.code,{children:`RangeError`}),` إلا معرّفات أنواع Unicode غير السليمة.`]}),`
`,n.jsxs(r.h2,{id:`الخيارات-القابلة-للاستدعاء`,children:[`الخيارات القابلة للاستدعاء`,n.jsx(r.a,{className:`header-link`,href:`#الخيارات-القابلة-للاستدعاء`,children:`#`})]}),`
`,n.jsx(r.p,{children:`يمكن أن تكون الخيارات كائنات دوال تحمل خصائص تنسيق. ويقرأ الباني
تلك الخصائص دون استدعاء الدالة.`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` options `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Object`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`assign`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`maximumFractionDigits`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`NumberFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` options`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`1.234`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// '1.23'`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`اختبارات-المطابقة`,children:[`اختبارات المطابقة`,n.jsx(r.a,{className:`header-link`,href:`#اختبارات-المطابقة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ينفّذ هدف `,n.jsx(r.code,{children:`:test262`}),` في المستودع الاختبارات الأصلية ويتحقق من خط أساس صريح
للإخفاقات المعروفة. ولا يعني نجاح فحص خط الأساس اجتياز كل اختبار.
شغّل `,n.jsx(r.code,{children:`bazel test //packages/intl-numberformat:test262-strict`}),` لاشتراط عدم وجود أي
إخفاقات. ويُبلغ كلا الوضعين عن عدد عمليات التنفيذ الناجحة والفاشلة بشكل منفصل.`]}),`
`,n.jsxs(r.p,{children:[`مع `,n.jsx(r.code,{children:`signDisplay: "exceptZero"`}),`، لا تحمل القيمة NaN أي إشارة (`,n.jsx(r.code,{children:`"NaN"`}),` بالإنجليزية).
بينما لا يزال `,n.jsx(r.code,{children:`signDisplay: "always"`}),` يضمّن علامة الجمع (`,n.jsx(r.code,{children:`"+NaN"`}),`).`]}),`
`,n.jsxs(r.h3,{id:`معاملات-النطاق`,children:[`معاملات النطاق`,n.jsx(r.a,{className:`header-link`,href:`#معاملات-النطاق`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تتطلب `,n.jsx(r.code,{children:`formatRange(start, end)`}),` و`,n.jsx(r.code,{children:`formatRangeToParts(start, end)`}),` كلا
الطرفين. وتُطلق الأطراف المفقودة أو ذات القيمة `,n.jsx(r.code,{children:`undefined`}),` خطأ `,n.jsx(r.code,{children:`TypeError`}),` قبل تحويل
أي من القيمتين. كما تُطلق أطراف NaN خطأ `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.p,{children:[`تُطلق دوال التنسيق خطأ `,n.jsx(r.code,{children:`TypeError`}),` لقيم Symbol، بما في ذلك الكائنات التي
تتحول إلى Symbol. وتظل السلاسل الرقمية غير الصالحة تُنسّق كـ NaN.`]}),`
`,n.jsxs(r.h3,{id:`التحقق-من-صحة-الخيارات`,children:[`التحقق من صحة الخيارات`,n.jsx(r.a,{className:`header-link`,href:`#التحقق-من-صحة-الخيارات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`معرّفات الوحدات حساسة لحالة الأحرف: `,n.jsx(r.code,{children:`mile`}),` صالحة، بينما يُطلق `,n.jsx(r.code,{children:`MILE`}),` خطأ `,n.jsx(r.code,{children:`RangeError`}),`،
حتى عندما لا يعرض النمط المختار الوحدات. كما تُطلق زيادات التقريب غير المدعومة
خطأ `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.p,{children:[`تُعد `,n.jsx(r.code,{children:`microsecond`}),` و`,n.jsx(r.code,{children:`nanosecond`}),` وحدتين مدعومتين، بما في ذلك في الوحدات المركّبة
وقائمة `,n.jsx(r.code,{children:`Intl.supportedValuesOf("unit")`}),`.`]}),`
`,n.jsxs(r.p,{children:[`يحافظ تحميل بيانات اللغة المحلية `,n.jsx(r.code,{children:`und`}),` على بيانات الإنجليزية الحالية. وتبقى الأنماط الجذرية
منفصلة عن الأنماط الخاصة باللغات، بغض النظر عن ترتيب التسجيل.`]}),`
`,n.jsxs(r.h3,{id:`الدوال-المدمجة`,children:[`الدوال المدمجة`,n.jsx(r.a,{className:`header-link`,href:`#الدوال-المدمجة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`دوال NumberFormat قابلة للاستدعاء ولكن لا يمكن بناؤها باستخدام `,n.jsx(r.code,{children:`new`}),`.
وليست لها خاصية `,n.jsx(r.code,{children:`prototype`}),` خاصة بها.`]}),`
`,n.jsxs(r.h3,{id:`أولوية-التقريب`,children:[`أولوية التقريب`,n.jsx(r.a,{className:`header-link`,href:`#أولوية-التقريب`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تقارن `,n.jsx(r.code,{children:`roundingPriority`}),` دقة التقريب قبل إزالة الأصفار اللاحقة.
فمع `,n.jsx(r.code,{children:`minimumSignificantDigits: 2`}),` و`,n.jsx(r.code,{children:`minimumFractionDigits: 2`}),`، ينتج عن تنسيق `,n.jsx(r.code,{children:`1`}),`
القيمة `,n.jsx(r.code,{children:`"1.0"`}),` مع `,n.jsx(r.code,{children:`"morePrecision"`}),` والقيمة `,n.jsx(r.code,{children:`"1.00"`}),` مع `,n.jsx(r.code,{children:`"lessPrecision"`}),`.`]}),`
`,n.jsxs(r.h3,{id:`التحقق-من-المستقبل-receiver`,children:[`التحقق من المستقبل (Receiver)`,n.jsx(r.a,{className:`header-link`,href:`#التحقق-من-المستقبل-receiver`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تتطلب دوال التنسيق مستقبل NumberFormat مهيأً. وتُطلق الكائنات العادية،
والكائنات التي ترث من NumberFormat.prototype، والوكلاء (proxies) المحيطون بالنسخ
خطأ `,n.jsx(r.code,{children:`TypeError`}),` قبل تحويل المعاملات. ولا يؤدي تغيير النموذج الأولي لنسخة حقيقية
إلى إزالة علامتها الداخلية.`]}),`
`,n.jsxs(r.p,{children:[`تُرجع `,n.jsx(r.code,{children:`resolvedOptions()`}),` الخصائص بترتيب المواصفة، بما في ذلك
`,n.jsx(r.code,{children:`roundingPriority`}),` قبل `,n.jsx(r.code,{children:`trailingZeroDisplay`}),`.`]}),`
`,n.jsx(r.p,{children:`يستخدم اختيار صيغة الجمع الداخلي خيارات ذات نموذج أولي فارغ (null prototype)، مما يمنع دوال الجلب الموروثة
للخيارات من التأثير في NumberFormat أو مستهلكيها في RelativeTimeFormat.`}),`
`,n.jsxs(r.p,{children:[`يحترم `,n.jsx(r.code,{children:`useGrouping: "auto"`}),` الحد الأدنى لخانات التجميع في CLDR. فتبقى الأرقام البولندية المكونة
من أربع خانات غير مجمّعة؛ بينما لا يزال `,n.jsx(r.code,{children:`"always"`}),` يطلب التجميع.`]}),`
`,n.jsxs(r.p,{children:[`تسجّل بيانات اللغات المحلية متغيرات المحتوى الافتراضي في CLDR، مثل `,n.jsx(r.code,{children:`en-US`}),` للإنجليزية.
ويحافظ تحميل البيانات الإقليمية على بيانات اللغة المحمّلة صراحةً.`]}),`
`,n.jsxs(r.p,{children:[`تحافظ نطاقات الأرقام على الفواصل الخاصة باللغة المحلية. وتُوسم اللواصق المشتركة (affixes) بـ
`,n.jsx(r.code,{children:`shared`}),` في `,n.jsx(r.code,{children:`formatRangeToParts`}),`؛ بينما تبقى إشارات الأطراف المختلفة منفصلة.`]}),`
`,n.jsxs(r.p,{children:[`تستخدم النطاقات التي يتطابق تنسيق طرفيها علامة تقريب مراعية للغة المحلية،
مثل `,n.jsx(r.code,{children:`~$3`}),` في الإنجليزية. ويتبع موضعها نمط الإشارة الخاص باللغة المحلية.`]}),`
`,n.jsx(r.p,{children:`يمكن للإشارات المتطابقة مشاركة لاصقة العملة أو الوحدة عبر النطاق؛ بينما تبقى الإشارات المختلطة
منفصلة.`}),`
`,n.jsxs(r.h2,{id:`المعالجة-المسبقة-لأنماط-اللغات-المحلية`,children:[`المعالجة المسبقة لأنماط اللغات المحلية`,n.jsx(r.a,{className:`header-link`,href:`#المعالجة-المسبقة-لأنماط-اللغات-المحلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تتضمن حزم اللغات المحلية المولّدة أنماط أرقام مُعدّة مسبقاً مشتركة مع حزمة Rust SDK.
وتظل حمولات اللغات المحلية الحالية التي لا تحتوي على أنماط مُعدّة مدعومة عبر
`,n.jsx(r.code,{children:`NumberFormat.__addLocaleData()`}),`. وتبقى عمليات الاستيراد لكل لغة محلية قابلة للتشذيب (tree-shakeable).`]}),`
`,n.jsxs(r.h2,{id:`امتداد-rust-لمحرّك-hermes`,children:[`امتداد Rust لمحرّك Hermes`,n.jsx(r.a,{className:`header-link`,href:`#امتداد-rust-لمحرّك-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تنفّذ الحزمة التجريبية `,n.jsx(r.code,{children:`formatjs_intl_numberformat`}),` التنسيق
والأجزاء والنطاقات والخيارات المحلولة ببيانات CLDR المولّدة نفسها المستخدمة في
المكتبة التكميلية لـ TypeScript. وتدعم الأنماط العشرية والنسبة المئوية والعملة والوحدات،
بما في ذلك الترميز المختصر والعلمي والهندسي.`]}),`
`,n.jsxs(r.p,{children:[`تُصرّف `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`حزمة Hermes Intl SDK`}),` بيانات اللغات المحلية المختارة
داخل Rust. ولمزودي Rust المخصصين، ابنِ `,n.jsx(r.code,{children:`//crates/intl_numberformat:locale_data`}),`
واستخدم `,n.jsx(r.code,{children:`Registry::add_locale_data`}),`؛ إذ يبدأ السجل غير المُصرَّف فارغاً. وتحتفظ المنسّقات
الحالية بسجلات لغاتها المحلية عند تسجيل حزمة بديلة.
وتُحدّث `,n.jsx(r.code,{children:`add_unit_data`}),` أنماط الوحدات المشتركة صراحةً.`]}),`
`,n.jsxs(r.p,{children:[`تقبل `,n.jsx(r.code,{children:`Registry::create`}),` وسوم اللغات المحلية والخيارات ذات الأنواع المحدّدة. وتقبل دوال التنسيق
سلاسل ToIntlMathematicalValue الموحّدة من المضيف، مع الحفاظ على أعداد
BigInt الصحيحة الدقيقة. وتتولى واجهة Hermes تحويل الأنواع القابل للملاحظة في JavaScript وترتيب دوال جلب الخيارات.
تلتقط واجهة C ABI المملوكة حل اللغة المحلية بشكل منفصل عن خيارات التنسيق
اللاحقة، مما يحافظ على النسخ الحالية عند استبدال السجل أو تدميره.
اربط هدف SDK `,n.jsx(r.code,{children:`:numberformat`}),` واستدعِ `,n.jsx(r.code,{children:`formatjs::installNumberFormat`}),` بعد
التقييس. وللإعداد المُصرَّف مسبقاً، استخدم `,n.jsx(r.code,{children:`js/38-IntlNumberFormat.js`}),` وصيغة
المثبّت التي تأخذ كائن الإعداد. وللتجاوزات الصريحة في وقت التشغيل، استخدم
`,n.jsx(r.code,{children:`Intl.NumberFormat.__addLocaleData(jsonText)`}),`؛ ولا تتطلب قواعد الجمع المملوكة لها
تثبيت JS PluralRules. تتضمن حزمة SDK أرشيفات Linux/macOS وترويسات
عامة ومصدر المهايئ (adapter) ومثال اختبار دخاني مستقل ومحدّد الأنواع للمستهلك.
راجع `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`دليل Hermes SDK`}),`.`]}),`
`,n.jsx(r.p,{children:`تستخدم الأسس العلمية أرقاماً موطّنة، بشكل مستقل عن زيادات تقريب الجزء العشري.
وتعود ترجمات أسماء العملات المفقودة كبديل احتياطي إلى رمز العملة.`}),`
`,n.jsxs(r.h2,{id:`الأداء-المقاس`,children:[`الأداء المقاس`,n.jsx(r.a,{className:`header-link`,href:`#الأداء-المقاس`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-وjavascript-الأصلية`,children:[`TypeScript وJavaScript الأصلية`,n.jsx(r.a,{className:`header-link`,href:`#typescript-وjavascript-الأصلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`قيس في 2026-10-31 على جهاز Apple M4 Max بنظام macOS arm64 وNode 24.14.0 / ICU 78.2؛ المصدر `,n.jsx(r.code,{children:`56d15e997`}),`. الوسيط لسبع جولات بعد الإحماء.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`العملية`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS مع جميع المساعدات عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS الأصلية عملية/ث`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format decimal`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,599,170`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,587,734`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,831,639`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,485,792`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,448,501`}),n.jsx(r.td,{style:{textAlign:`right`},children:`830,322`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`585,925`}),n.jsx(r.td,{style:{textAlign:`right`},children:`584,530`}),n.jsx(r.td,{style:{textAlign:`right`},children:`63,138`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`621,251`}),n.jsx(r.td,{style:{textAlign:`right`},children:`627,891`}),n.jsx(r.td,{style:{textAlign:`right`},children:`55,439`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`time values x60`}),n.jsx(r.td,{style:{textAlign:`right`},children:`79,629`}),n.jsx(r.td,{style:{textAlign:`right`},children:`80,705`}),n.jsx(r.td,{style:{textAlign:`right`},children:`98,065`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format currency`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,212,590`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,200,218`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,460,517`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format unit`}),n.jsx(r.td,{style:{textAlign:`right`},children:`847,284`}),n.jsx(r.td,{style:{textAlign:`right`},children:`510,565`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,103,808`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format percent`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,484,939`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,473,882`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,439,826`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format scientific`}),n.jsx(r.td,{style:{textAlign:`right`},children:`821,324`}),n.jsx(r.td,{style:{textAlign:`right`},children:`831,359`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,729,988`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format compact`}),n.jsx(r.td,{style:{textAlign:`right`},children:`320,403`}),n.jsx(r.td,{style:{textAlign:`right`},children:`271,129`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,385,488`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format significant digits`}),n.jsx(r.td,{style:{textAlign:`right`},children:`728,792`}),n.jsx(r.td,{style:{textAlign:`right`},children:`760,763`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,430,845`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`414,271`}),n.jsx(r.td,{style:{textAlign:`right`},children:`388,558`}),n.jsx(r.td,{style:{textAlign:`right`},children:`212,664`})]})]})]}),`
`,n.jsxs(r.p,{children:[`تستخدم TS مساعدات Intl من المضيف؛ بينما تثبّت TS مع جميع المساعدات كافة واجهات برمجة FormatJS Intl.
يُستبعد تحميل الوحدات وتسجيل البيانات. وتشمل صفوف الإنشاء
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. هذه اختبارات أداء دقيقة على سطح المكتب؛ وقد تختلف بيانات اللغات المحلية
الأصلية. تشير العلامة † إلى الصفوف ذات التباين العالي (نسبة الأعلى/الأدنى للجولة > 1.5). راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`أحمال العمل والأوامر والنتائج الخام`}),`.`]}),`
`,n.jsxs(r.h3,{id:`نواة-rust`,children:[`نواة Rust`,n.jsx(r.a,{className:`header-link`,href:`#نواة-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`عملية نواة Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`ميكروثانية/استدعاء`}),n.jsx(r.th,{style:{textAlign:`right`},children:`نواة Rust عملية/ث`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format decimal`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.430`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,326,815`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.409`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,442,026`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.035`}),n.jsx(r.td,{style:{textAlign:`right`},children:`966,362`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.950`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,052,147`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`time values x60`}),n.jsx(r.td,{style:{textAlign:`right`},children:`14.991`}),n.jsx(r.td,{style:{textAlign:`right`},children:`66,706`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format currency`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.675`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,480,993`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format unit`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.022`}),n.jsx(r.td,{style:{textAlign:`right`},children:`978,777`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format percent`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.549`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,820,686`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format scientific`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.565`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,770,631`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format compact`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.717`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,394,030`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format significant digits`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.483`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,068,331`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.057`}),n.jsx(r.td,{style:{textAlign:`right`},children:`945,655`})]})]})]}),`
`,n.jsxs(r.p,{children:[`الجهاز ومراجعة المصدر نفسهما، مع بناء Rust محسّن، وسبع جولات بعد الإحماء.
تستبعد توقيتات نواة Rust تكلفة Hermes/JSI وحدود JS؛ والمدخلات عبارة عن سلاسل
Rust/UTF-16 مُعدّة مسبقاً. وتمنع اختلافات البيانات وحدود واجهات البرمجة تقديم ادعاءات تسريع مباشرة
مقابل TS/JS الأصلية. تشير العلامة † إلى نسبة أعلى/أدنى للجولة > 1.5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`تفاصيل أحمال العمل والنتائج الخام`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};