import{n as e,t}from"./index-DQ_yvHrQ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`مكتبة تكميلية لواجهة Intl.DurationFormat`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.com/package/@formatjs/intl-durationformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-durationformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-durationformat`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`التوافق-مع-مواصفات-ecma-402`,children:[`التوافق مع مواصفات ECMA-402`,n.jsx(r.a,{className:`header-link`,href:`#التوافق-مع-مواصفات-ecma-402`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تُنفذ هذه الحزمة واجهة `,n.jsx(r.code,{children:`Intl.DurationFormat`}),`. راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير المطابقة`}),` للاطلاع على التغطية المختبرة والقيود المعروفة.`]}),`
`,n.jsxs(r.p,{children:[`تخضع الحقول الشبيهة بالمدة لتحويل Number مرة واحدة. وتُطلق النتائج الكسرية أو غير المنتهية
خطأ `,n.jsx(r.code,{children:`RangeError`}),`؛ بينما تُطلق قيم BigInt وSymbol خطأ `,n.jsx(r.code,{children:`TypeError`}),`.`]}),`
`,n.jsxs(r.p,{children:[`تحافظ كائنات المضيف مثل `,n.jsx(r.code,{children:`document.all`}),` على دلالات الكائن للخيارات
والحقول الشبيهة بالمدة، بما في ذلك عند التنسيق عبر `,n.jsx(r.code,{children:`Temporal.Duration.prototype.toLocaleString`}),`.`]}),`
`,n.jsx(r.p,{children:`يمكن تحميل Temporal قبل أو بعد DurationFormat. وبعد تحميل تنفيذ Temporal
متوافق، سجّل مساحة أسمائه لتنسيق المدد الموسومة (branded durations)
وسلاسل مدة ISO:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`DurationFormat`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`DurationFormat`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`__addTemporalNamespace`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`style`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'PT1H2M3S'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// '1:02:03'`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`يقوم مثبّت Temporal الخاص بـ FormatJS بالتسجيل تلقائياً. سجّل قبل تغيير
الدوال العامة أو دوال الجلب لـ Temporal؛ إذ يستخدم التنسيق الدوال الجوهرية الملتقطة.`}),`
`,n.jsxs(r.h3,{id:`تفاصيل-المواصفات`,children:[`تفاصيل المواصفات`,n.jsx(r.a,{className:`header-link`,href:`#تفاصيل-المواصفات`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`مقترح TC39`}),`: `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-duration-format/`,children:`Intl.DurationFormat`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`المرحلة`}),`: المرحلة 4 (نهائية)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`إصدار ECMA-402`}),`: الإصدار الثاني عشر (يونيو 2025)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`صفحات المواصفة`}),`: 57-62`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`-جميع-الميزات-منفّذة`,children:[`✅ جميع الميزات منفّذة`,n.jsx(r.a,{className:`header-link`,href:`#-جميع-الميزات-منفّذة`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`الدوال-الأساسية`,children:[`الدوال الأساسية`,n.jsx(r.a,{className:`header-link`,href:`#الدوال-الأساسية`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`format(duration)`})}),` - تنسيق كائن مدة إلى سلسلة نصية موطّنة`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatToParts(duration)`})}),` - تنسيق مدة وإرجاع مصفوفة من الأجزاء`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` - إرجاع خيارات التنسيق المحلولة`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`supportedLocalesOf(locales)`})}),` - التحقق من اللغات المحلية المدعومة`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`خيارات-النمط-style`,children:[`خيارات النمط (Style)`,n.jsx(r.a,{className:`header-link`,href:`#خيارات-النمط-style`,children:`#`})]}),`
`,n.jsx(r.p,{children:`جميع قيم النمط الأربع مدعومة:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'long'`})}),` - تنسيق كامل (مثل "3 hours, 25 minutes")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'short'`})}),` (افتراضي) - تنسيق مختصر (مثل "3 hr, 25 min")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'narrow'`})}),` - التنسيق الأكثر إيجازاً (مثل "3h 25m")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'digital'`})}),` - تنسيق الساعة الرقمية (مثل "3:25:00")`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`وحدات-المدة`,children:[`وحدات المدة`,n.jsx(r.a,{className:`header-link`,href:`#وحدات-المدة`,children:`#`})]}),`
`,n.jsx(r.p,{children:`جميع حقول المدة العشرة مدعومة بالكامل:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`السنوات`}),` (`,n.jsx(r.code,{children:`years`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`الأشهر`}),` (`,n.jsx(r.code,{children:`months`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`الأسابيع`}),` (`,n.jsx(r.code,{children:`weeks`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`الأيام`}),` (`,n.jsx(r.code,{children:`days`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`الساعات`}),` (`,n.jsx(r.code,{children:`hours`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`الدقائق`}),` (`,n.jsx(r.code,{children:`minutes`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`الثواني`}),` (`,n.jsx(r.code,{children:`seconds`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`المللي ثانية`}),` (`,n.jsx(r.code,{children:`milliseconds`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`الميكروثانية`}),` (`,n.jsx(r.code,{children:`microseconds`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`النانوثانية`}),` (`,n.jsx(r.code,{children:`nanoseconds`}),`)`]}),`
`]}),`
`,n.jsx(r.p,{children:`تدعم كل وحدة عدة أنماط تنسيق:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'long'`}),`، `,n.jsx(r.code,{children:`'short'`}),`، `,n.jsx(r.code,{children:`'narrow'`}),` - تنسيقات نصية`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'numeric'`}),` - تنسيق رقمي`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'2-digit'`}),` - تنسيق رقمي من خانتين (للساعات والدقائق والثواني)`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`التحكم-في-العرض`,children:[`التحكم في العرض`,n.jsx(r.a,{className:`header-link`,href:`#التحكم-في-العرض`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`خيارات عرض لكل وحدة بقيم `,n.jsx(r.code,{children:`'always'`}),` | `,n.jsx(r.code,{children:`'auto'`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`yearsDisplay`}),`، `,n.jsx(r.code,{children:`monthsDisplay`}),`، `,n.jsx(r.code,{children:`weeksDisplay`}),`، `,n.jsx(r.code,{children:`daysDisplay`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`hoursDisplay`}),`، `,n.jsx(r.code,{children:`minutesDisplay`}),`، `,n.jsx(r.code,{children:`secondsDisplay`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`millisecondsDisplay`}),`، `,n.jsx(r.code,{children:`microsecondsDisplay`}),`، `,n.jsx(r.code,{children:`nanosecondsDisplay`})]}),`
`]}),`
`,n.jsxs(r.p,{children:[`عند الضبط على `,n.jsx(r.code,{children:`'auto'`}),`، تُحذف القيم الصفرية. وعند الضبط على `,n.jsx(r.code,{children:`'always'`}),`، تُضمّن القيم الصفرية.`]}),`
`,n.jsxs(r.h4,{id:`خيارات-إضافية`,children:[`خيارات إضافية`,n.jsx(r.a,{className:`header-link`,href:`#خيارات-إضافية`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`fractionalDigits`})}),` - التحكم في الدقة العشرية (0-9 خانات)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`numberingSystem`})}),` - أنظمة ترقيم بديلة (أكثر من 50 نظاماً مدعوماً)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`localeMatcher`})}),` - خوارزمية حل اللغات المحلية (`,n.jsx(r.code,{children:`'best fit'`}),` أو `,n.jsx(r.code,{children:`'lookup'`}),`)`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`أمثلة-الاستخدام`,children:[`أمثلة الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#أمثلة-الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`الاستيراد-العام`,children:[`الاستيراد العام`,n.jsx(r.a,{className:`header-link`,href:`#الاستيراد-العام`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`25`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`7`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Digital format`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` digital `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`digital`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`45`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "1:30:45"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// formatToParts`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` parts `,n.jsx(r.span,{className:`token operator`,children:`=`}),` formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatToParts`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "integer", value: "2", unit: "hour"},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "literal", value: " hours, "},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "integer", value: "30", unit: "minute"},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "literal", value: " minutes"}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`لا يتضمن الاستيراد العام تصريحات أنواع TypeScript.
لمشاريع TypeScript، نوصي باستخدام استيراد وحدات ES بدلاً من ذلك.`}),n.jsx(r.p,{children:`إذا اخترت استخدام الاستيراد العام، فلتجنب أخطاء الأنواع، يجب عليك تضمين ملفات تصريح الأنواع المقابلة (.d.ts) يدوياً في مشروعك.`})]}),`
`,n.jsxs(r.h4,{id:`وحدات-es`,children:[`وحدات ES`,n.jsx(r.a,{className:`header-link`,href:`#وحدات-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`25`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`7`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`التثبيت`,children:[`التثبيت`,n.jsx(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-durationformat
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`المتطلبات`,children:[`المتطلبات`,n.jsx(r.a,{className:`header-link`,href:`#المتطلبات`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:n.jsx(r.code,{children:`Intl.ListFormat`})}),` أو `,n.jsx(r.a,{href:`intl-listformat`,children:`المكتبة التكميلية`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` أو `,n.jsx(r.a,{href:`intl-numberformat`,children:`المكتبة التكميلية`}),`.`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`حمّل أي مكتبة تكميلية مطلوبة لـ NumberFormat أو ListFormat قبل إنشاء
نسخ DurationFormat. واستخدم نقطة الدخول `,n.jsx(r.code,{children:`polyfill`}),` أو `,n.jsx(r.code,{children:`polyfill-force`}),` الخاصة بالحزمة
حتى تلتقط النسخ الجديدة المنسّق المثبّت. وتحتفظ كل نسخة
بالمنسّقات التي اختارتها عند الإنشاء.`]}),`
`,n.jsxs(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`بسيط`,children:[`بسيط`,n.jsx(r.a,{className:`header-link`,href:`#بسيط`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`الاستيراد-الديناميكي-واكتشاف-القدرات`,children:[`الاستيراد الديناميكي واكتشاف القدرات`,n.jsx(r.a,{className:`header-link`,href:`#الاستيراد-الديناميكي-واكتشاف-القدرات`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`التحقق-من-نظام-الترقيم`,children:[`التحقق من نظام الترقيم`,n.jsx(r.a,{className:`header-link`,href:`#التحقق-من-نظام-الترقيم`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يعود خيار `,n.jsx(r.code,{children:`numberingSystem`}),` سليم البنية ولكنه غير مدعوم كبديل احتياطي إلى نظام الترقيم
المدعوم للغة المحلية. ولا تُطلق خطأ `,n.jsx(r.code,{children:`RangeError`}),` إلا معرّفات أنواع Unicode غير السليمة.`]}),`
`,n.jsxs(r.h2,{id:`التحقق-من-سجل-المدة`,children:[`التحقق من سجل المدة`,n.jsx(r.a,{className:`header-link`,href:`#التحقق-من-سجل-المدة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يُقرأ كل حقل مدة مرة واحدة وفق ترتيب ECMA-402. ويجب أن تتحول الحقول إلى
أعداد صحيحة منتهية ذات إشارة مشتركة. وتُطلق الحقول الرقمية غير الصالحة خطأ `,n.jsx(r.code,{children:`RangeError`}),`؛
ويُطلق السجل الفارغ خطأ `,n.jsx(r.code,{children:`TypeError`}),`. يجب أن تكون القيمة المطلقة للسنوات والأشهر والأسابيع
أقل من `,n.jsx(r.code,{children:`2 ** 32`}),`؛ ويجب أن تكون القيمة المطلقة للثواني الموحّدة أقل من `,n.jsx(r.code,{children:`2 ** 53`}),`.
وتشارك أجزاء الثانية في مقارنة الحدود بدقة تامة.`]}),`
`,n.jsxs(r.h2,{id:`البيانات-الوصفية-المدمجة`,children:[`البيانات الوصفية المدمجة`,n.jsx(r.a,{className:`header-link`,href:`#البيانات-الوصفية-المدمجة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تساوي `,n.jsx(r.code,{children:`DurationFormat.length`}),` القيمة `,n.jsx(r.code,{children:`0`}),`؛ وتساوي `,n.jsx(r.code,{children:`DurationFormat.supportedLocalesOf.length`}),` القيمة `,n.jsx(r.code,{children:`1`}),`.
وتُعرّف النسخ نفسها كـ `,n.jsx(r.code,{children:`[object Intl.DurationFormat]`}),` عبر `,n.jsx(r.code,{children:`Symbol.toStringTag`}),`.
وتُرجع `,n.jsx(r.code,{children:`resolvedOptions()`}),` الخصائص بترتيب المواصفة وتحذف `,n.jsx(r.code,{children:`fractionalDigits`}),`
عندما لا يتم تعيين قيمة صريحة.`]}),`
`,n.jsxs(r.h2,{id:`المدد-السالبة`,children:[`المدد السالبة`,n.jsx(r.a,{className:`header-link`,href:`#المدد-السالبة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تحتوي المدة السالبة على علامة ناقص واحدة فقط، عند أول وحدة معروضة. ويشمل ذلك
الصفر البادئ: إذ ينتج التنسيق الرقمي للقيمة `,n.jsx(r.code,{children:`{seconds: -1}`}),` السلسلة `,n.jsx(r.code,{children:`"-0:00:01"`}),` بالإنجليزية.
وتحذف الوحدات اللاحقة إشاراتها في كل من `,n.jsx(r.code,{children:`format()`}),` و`,n.jsx(r.code,{children:`formatToParts()`}),`.`]}),`
`,n.jsx(r.p,{children:`تحذف حقول المدة الرقمية فواصل التجميع، حتى للقيم الكبيرة.
وتتبع فواصل الساعة اللغة المحلية المحلولة عند إنشاء المنسّق.
بينما تحتفظ الأنماط النصية بتجميع اللغة المحلية. وتحافظ الحسابات الكسرية على القيمة الصحيحة الدقيقة
لكل رقم مدخل، بما في ذلك القيم التي تتجاوز نطاق الأعداد الصحيحة الآمنة.`}),`
`,n.jsxs(r.p,{children:[`يمتد نمط الوقت الرقمي ليشمل الوحدات الأصغر. وتبقى الدقائق والثواني
معروضة افتراضياً؛ بينما تستخدم الوحدات الكسرية الأصغر القيمة `,n.jsx(r.code,{children:`auto`}),`. ولا يمكن للوحدات
الكسرية طلب العرض `,n.jsx(r.code,{children:`always`}),` أو أن يتبعها نمط وحدة نصي.`]}),`
`,n.jsxs(r.p,{children:[`تبقى الدقائق الصفرية ظاهرة بين الساعات والثواني الرقمية المعروضة، حتى مع
`,n.jsx(r.code,{children:`minutesDisplay: "auto"`}),`. فعلى سبيل المثال، يُنسّق `,n.jsx(r.code,{children:`{hours: 1, seconds: 1}`}),` بالشكل `,n.jsx(r.code,{children:`"1:00:01"`}),`.`]}),`
`,n.jsxs(r.p,{children:[`يشمل حل نظام الترقيم الأنظمة المدعومة من اعتمادية `,n.jsx(r.code,{children:`Intl.NumberFormat`}),`
المختارة، مع إبقاء النظام الافتراضي للغة المحلية أولاً. ويتم التحقق من الدعم
بشكل كسول لكل بانٍ. وتتضمن بيانات فاصل الوقت كل
سجل رموز لنظام الترقيم يزوده CLDR.`]}),`
`,n.jsxs(r.h3,{id:`التكامل-مع-temporal`,children:[`التكامل مع Temporal`,n.jsx(r.a,{className:`header-link`,href:`#التكامل-مع-temporal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`عند توفر تنفيذ Temporal قبل تحميل هذه الحزمة،
تقبل `,n.jsx(r.code,{children:`format`}),` و`,n.jsx(r.code,{children:`formatToParts`}),` سلاسل مدة ISO عبر `,n.jsx(r.code,{children:`Temporal.Duration.from`}),`.
وتُقرأ مدد Temporal باستخدام دوال الجلب الجوهرية الملتقطة، لذا فإن أي تغييرات لاحقة على
`,n.jsx(r.code,{children:`Temporal.Duration.prototype`}),` لا تؤثر في التنسيق. بينما تحتفظ الكائنات العادية الشبيهة بالمدة
بترتيب قراءة الخصائص وفق ECMA-402.`]}),`
`,n.jsxs(r.p,{children:[`دون Temporal، تظل الكائنات الشبيهة بالمدة مدعومة؛ بينما تُطلق سلاسل المدة خطأ
`,n.jsx(r.code,{children:`RangeError`}),`. ويتبع هذا التكامل تغييرات Intl الخاصة بمقترح Temporal.`]}),`
`,n.jsxs(r.h2,{id:`امتداد-rust-لمحرّك-hermes`,children:[`امتداد Rust لمحرّك Hermes`,n.jsx(r.a,{className:`header-link`,href:`#امتداد-rust-لمحرّك-hermes`,children:`#`})]}),`
`,n.jsx(r.p,{children:`ينفّذ المنفذ الأصلي التحقق من المدة وحل اللغة المحلية والخيارات
والتنسيق بلغة Rust. وتحافظ واجهة Hermes على دوال الجلب المرتّبة وتحويل القيم الأولية
وعلامات المستقبلات والدوال الجوهرية الملتقطة لـ Temporal. ويستخدم مثبّتا المصدر والشيفرة الثنائية
المصنع نفسه؛ ويُقارَن كلاهما مع حزمة TypeScript هذه.`}),`
`,n.jsxs(r.p,{children:[`تبقى البيانات الوصفية للغة المحلية للمدة وفاصل الوقت ثابتة. وتستخدم اعتماديات NumberFormat
وListFormat الأصلية بيانات اللغات المحلية المُصرَّفة في SDK؛ ولا حاجة إلى دوال رد نداء عامة
لمنسّقات JS. راجع `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`دليل Hermes SDK`}),`
للاطلاع على التثبيت وخطافات البيانات وتوقيت Temporal والتطبيق المستهلك المستقل.`]}),`
`,n.jsxs(r.h2,{id:`الأداء-المقاس`,children:[`الأداء المقاس`,n.jsx(r.a,{className:`header-link`,href:`#الأداء-المقاس`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-وjavascript-الأصلية`,children:[`TypeScript وJavaScript الأصلية`,n.jsx(r.a,{className:`header-link`,href:`#typescript-وjavascript-الأصلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`قيس في 2026-10-31 على جهاز Apple M4 Max بنظام macOS arm64 وNode 24.14.0 / ICU 78.2؛ المصدر `,n.jsx(r.code,{children:`56d15e997`}),`. الوسيط لسبع جولات بعد الإحماء.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`العملية`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS مع جميع المساعدات عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS الأصلية عملية/ث`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format long`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,664`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,675`}),n.jsx(r.td,{style:{textAlign:`right`},children:`31,950`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts long`}),n.jsx(r.td,{style:{textAlign:`right`},children:`91,340`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,470`}),n.jsx(r.td,{style:{textAlign:`right`},children:`29,683`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format digital`}),n.jsx(r.td,{style:{textAlign:`right`},children:`132,696`}),n.jsx(r.td,{style:{textAlign:`right`},children:`176,617`}),n.jsx(r.td,{style:{textAlign:`right`},children:`77,434`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts digital`}),n.jsx(r.td,{style:{textAlign:`right`},children:`134,372`}),n.jsx(r.td,{style:{textAlign:`right`},children:`172,715`}),n.jsx(r.td,{style:{textAlign:`right`},children:`65,289`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`184,968`}),n.jsx(r.td,{style:{textAlign:`right`},children:`175,152`}),n.jsx(r.td,{style:{textAlign:`right`},children:`33,707`})]})]})]}),`
`,n.jsxs(r.p,{children:[`تستخدم TS مساعدات Intl من المضيف؛ بينما تثبّت TS مع جميع المساعدات كافة واجهات برمجة FormatJS Intl.
يُستبعد تحميل الوحدات وتسجيل البيانات. وتشمل صفوف الإنشاء
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. هذه اختبارات أداء دقيقة على سطح المكتب؛ وقد تختلف بيانات اللغات المحلية
الأصلية. تشير العلامة † إلى الصفوف ذات التباين العالي (نسبة الأعلى/الأدنى للجولة > 1.5). راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`أحمال العمل والأوامر والنتائج الخام`}),`.`]}),`
`,n.jsxs(r.h3,{id:`نواة-rust`,children:[`نواة Rust`,n.jsx(r.a,{className:`header-link`,href:`#نواة-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`عملية نواة Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`ميكروثانية/استدعاء`}),n.jsx(r.th,{style:{textAlign:`right`},children:`نواة Rust عملية/ث`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format long`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4.084`}),n.jsx(r.td,{style:{textAlign:`right`},children:`244,837`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts long`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3.996`}),n.jsx(r.td,{style:{textAlign:`right`},children:`250,227`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format digital`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.719`}),n.jsx(r.td,{style:{textAlign:`right`},children:`581,591`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts digital`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.628`}),n.jsx(r.td,{style:{textAlign:`right`},children:`614,293`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.806`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,241,261`})]})]})]}),`
`,n.jsxs(r.p,{children:[`الجهاز ومراجعة المصدر نفسهما، مع بناء Rust محسّن، وسبع جولات بعد الإحماء.
تستبعد توقيتات نواة Rust تكلفة Hermes/JSI وحدود JS؛ والمدخلات عبارة عن سلاسل
Rust/UTF-16 مُعدّة مسبقاً. وتمنع اختلافات البيانات وحدود واجهات البرمجة تقديم ادعاءات تسريع مباشرة
مقابل TS/JS الأصلية. تشير العلامة † إلى نسبة أعلى/أدنى للجولة > 1.5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`تفاصيل أحمال العمل والنتائج الخام`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};