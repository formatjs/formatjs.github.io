import{n as e,t}from"./index-DowCoH6o.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`مكتبة تكميلية لواجهة Intl.DurationFormat`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.com/package/@formatjs/intl-durationformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-durationformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-durationformat`,alt:`size`})]}),`
`,(0,n.jsxs)(r.h2,{id:`التوافق-مع-مواصفات-ecma-402`,children:[`التوافق مع مواصفات ECMA-402`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التوافق-مع-مواصفات-ecma-402`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تُنفذ هذه الحزمة واجهة `,(0,n.jsx)(r.code,{children:`Intl.DurationFormat`}),`. راجع `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير المطابقة`}),` للاطلاع على التغطية المختبرة والقيود المعروفة.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تخضع الحقول الشبيهة بالمدة لتحويل Number مرة واحدة. وتُطلق النتائج الكسرية أو غير المنتهية
خطأ `,(0,n.jsx)(r.code,{children:`RangeError`}),`؛ بينما تُطلق قيم BigInt وSymbol خطأ `,(0,n.jsx)(r.code,{children:`TypeError`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تحافظ كائنات المضيف مثل `,(0,n.jsx)(r.code,{children:`document.all`}),` على دلالات الكائن للخيارات
والحقول الشبيهة بالمدة، بما في ذلك عند التنسيق عبر `,(0,n.jsx)(r.code,{children:`Temporal.Duration.prototype.toLocaleString`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`يمكن تحميل Temporal قبل أو بعد DurationFormat. وبعد تحميل تنفيذ Temporal
متوافق، سجّل مساحة أسمائه لتنسيق المدد الموسومة (branded durations)
وسلاسل مدة ISO:`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`DurationFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`DurationFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`__addTemporalNamespace`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`Temporal`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`DurationFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`style`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'digital'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'PT1H2M3S'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// '1:02:03'`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`يقوم مثبّت Temporal الخاص بـ FormatJS بالتسجيل تلقائياً. سجّل قبل تغيير
الدوال العامة أو دوال الجلب لـ Temporal؛ إذ يستخدم التنسيق الدوال الجوهرية الملتقطة.`}),`
`,(0,n.jsxs)(r.h3,{id:`تفاصيل-المواصفات`,children:[`تفاصيل المواصفات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#تفاصيل-المواصفات`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`مقترح TC39`}),`: `,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-intl-duration-format/`,children:`Intl.DurationFormat`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`المرحلة`}),`: المرحلة 4 (نهائية)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`إصدار ECMA-402`}),`: الإصدار الثاني عشر (يونيو 2025)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`صفحات المواصفة`}),`: 57-62`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`-جميع-الميزات-منفّذة`,children:[`✅ جميع الميزات منفّذة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-جميع-الميزات-منفّذة`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`الدوال-الأساسية`,children:[`الدوال الأساسية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الدوال-الأساسية`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`format(duration)`})}),` - تنسيق كائن مدة إلى سلسلة نصية موطّنة`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatToParts(duration)`})}),` - تنسيق مدة وإرجاع مصفوفة من الأجزاء`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` - إرجاع خيارات التنسيق المحلولة`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`supportedLocalesOf(locales)`})}),` - التحقق من اللغات المحلية المدعومة`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`خيارات-النمط-style`,children:[`خيارات النمط (Style)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#خيارات-النمط-style`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`جميع قيم النمط الأربع مدعومة:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'long'`})}),` - تنسيق كامل (مثل "3 hours, 25 minutes")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'short'`})}),` (افتراضي) - تنسيق مختصر (مثل "3 hr, 25 min")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'narrow'`})}),` - التنسيق الأكثر إيجازاً (مثل "3h 25m")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'digital'`})}),` - تنسيق الساعة الرقمية (مثل "3:25:00")`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`وحدات-المدة`,children:[`وحدات المدة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#وحدات-المدة`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`جميع حقول المدة العشرة مدعومة بالكامل:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`السنوات`}),` (`,(0,n.jsx)(r.code,{children:`years`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`الأشهر`}),` (`,(0,n.jsx)(r.code,{children:`months`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`الأسابيع`}),` (`,(0,n.jsx)(r.code,{children:`weeks`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`الأيام`}),` (`,(0,n.jsx)(r.code,{children:`days`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`الساعات`}),` (`,(0,n.jsx)(r.code,{children:`hours`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`الدقائق`}),` (`,(0,n.jsx)(r.code,{children:`minutes`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`الثواني`}),` (`,(0,n.jsx)(r.code,{children:`seconds`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`المللي ثانية`}),` (`,(0,n.jsx)(r.code,{children:`milliseconds`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`الميكروثانية`}),` (`,(0,n.jsx)(r.code,{children:`microseconds`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`النانوثانية`}),` (`,(0,n.jsx)(r.code,{children:`nanoseconds`}),`)`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`تدعم كل وحدة عدة أنماط تنسيق:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'long'`}),`، `,(0,n.jsx)(r.code,{children:`'short'`}),`، `,(0,n.jsx)(r.code,{children:`'narrow'`}),` - تنسيقات نصية`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'numeric'`}),` - تنسيق رقمي`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'2-digit'`}),` - تنسيق رقمي من خانتين (للساعات والدقائق والثواني)`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`التحكم-في-العرض`,children:[`التحكم في العرض`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التحكم-في-العرض`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`خيارات عرض لكل وحدة بقيم `,(0,n.jsx)(r.code,{children:`'always'`}),` | `,(0,n.jsx)(r.code,{children:`'auto'`}),`:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`yearsDisplay`}),`، `,(0,n.jsx)(r.code,{children:`monthsDisplay`}),`، `,(0,n.jsx)(r.code,{children:`weeksDisplay`}),`، `,(0,n.jsx)(r.code,{children:`daysDisplay`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`hoursDisplay`}),`، `,(0,n.jsx)(r.code,{children:`minutesDisplay`}),`، `,(0,n.jsx)(r.code,{children:`secondsDisplay`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`millisecondsDisplay`}),`، `,(0,n.jsx)(r.code,{children:`microsecondsDisplay`}),`، `,(0,n.jsx)(r.code,{children:`nanosecondsDisplay`})]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`عند الضبط على `,(0,n.jsx)(r.code,{children:`'auto'`}),`، تُحذف القيم الصفرية. وعند الضبط على `,(0,n.jsx)(r.code,{children:`'always'`}),`، تُضمّن القيم الصفرية.`]}),`
`,(0,n.jsxs)(r.h4,{id:`خيارات-إضافية`,children:[`خيارات إضافية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#خيارات-إضافية`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`fractionalDigits`})}),` - التحكم في الدقة العشرية (0-9 خانات)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`numberingSystem`})}),` - أنظمة ترقيم بديلة (أكثر من 50 نظاماً مدعوماً)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`localeMatcher`})}),` - خوارزمية حل اللغات المحلية (`,(0,n.jsx)(r.code,{children:`'best fit'`}),` أو `,(0,n.jsx)(r.code,{children:`'lookup'`}),`)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`أمثلة-الاستخدام`,children:[`أمثلة الاستخدام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#أمثلة-الاستخدام`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`الاستيراد-العام`,children:[`الاستيراد العام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستيراد-العام`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`25`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`7`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Digital format`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` digital `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'digital'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`digital`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`45`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "1:30:45"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// formatToParts`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` parts `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatToParts`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// [`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "integer", value: "2", unit: "hour"},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "literal", value: " hours, "},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "integer", value: "30", unit: "minute"},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "literal", value: " minutes"}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// ]`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`لا يتضمن الاستيراد العام تصريحات أنواع TypeScript.
لمشاريع TypeScript، نوصي باستخدام استيراد وحدات ES بدلاً من ذلك.`}),(0,n.jsx)(r.p,{children:`إذا اخترت استخدام الاستيراد العام، فلتجنب أخطاء الأنواع، يجب عليك تضمين ملفات تصريح الأنواع المقابلة (.d.ts) يدوياً في مشروعك.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`وحدات-es`,children:[`وحدات ES`,(0,n.jsx)(r.a,{className:`header-link`,href:`#وحدات-es`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DurationFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`DurationFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`25`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`7`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`التثبيت`,children:[`التثبيت`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-durationformat
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`المتطلبات`,children:[`المتطلبات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#المتطلبات`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:(0,n.jsx)(r.code,{children:`Intl.ListFormat`})}),` أو `,(0,n.jsx)(r.a,{href:`intl-listformat`,children:`المكتبة التكميلية`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` أو `,(0,n.jsx)(r.a,{href:`intl-numberformat`,children:`المكتبة التكميلية`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`حمّل أي مكتبة تكميلية مطلوبة لـ NumberFormat أو ListFormat قبل إنشاء
نسخ DurationFormat. واستخدم نقطة الدخول `,(0,n.jsx)(r.code,{children:`polyfill`}),` أو `,(0,n.jsx)(r.code,{children:`polyfill-force`}),` الخاصة بالحزمة
حتى تلتقط النسخ الجديدة المنسّق المثبّت. وتحتفظ كل نسخة
بالمنسّقات التي اختارتها عند الإنشاء.`]}),`
`,(0,n.jsxs)(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`بسيط`,children:[`بسيط`,(0,n.jsx)(r.a,{className:`header-link`,href:`#بسيط`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`الاستيراد-الديناميكي-واكتشاف-القدرات`,children:[`الاستيراد الديناميكي واكتشاف القدرات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستيراد-الديناميكي-واكتشاف-القدرات`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/should-polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`التحقق-من-نظام-الترقيم`,children:[`التحقق من نظام الترقيم`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التحقق-من-نظام-الترقيم`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يعود خيار `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` سليم البنية ولكنه غير مدعوم كبديل احتياطي إلى نظام الترقيم
المدعوم للغة المحلية. ولا تُطلق خطأ `,(0,n.jsx)(r.code,{children:`RangeError`}),` إلا معرّفات أنواع Unicode غير السليمة.`]}),`
`,(0,n.jsxs)(r.h2,{id:`التحقق-من-سجل-المدة`,children:[`التحقق من سجل المدة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التحقق-من-سجل-المدة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يُقرأ كل حقل مدة مرة واحدة وفق ترتيب ECMA-402. ويجب أن تتحول الحقول إلى
أعداد صحيحة منتهية ذات إشارة مشتركة. وتُطلق الحقول الرقمية غير الصالحة خطأ `,(0,n.jsx)(r.code,{children:`RangeError`}),`؛
ويُطلق السجل الفارغ خطأ `,(0,n.jsx)(r.code,{children:`TypeError`}),`. يجب أن تكون القيمة المطلقة للسنوات والأشهر والأسابيع
أقل من `,(0,n.jsx)(r.code,{children:`2 ** 32`}),`؛ ويجب أن تكون القيمة المطلقة للثواني الموحّدة أقل من `,(0,n.jsx)(r.code,{children:`2 ** 53`}),`.
وتشارك أجزاء الثانية في مقارنة الحدود بدقة تامة.`]}),`
`,(0,n.jsxs)(r.h2,{id:`البيانات-الوصفية-المدمجة`,children:[`البيانات الوصفية المدمجة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#البيانات-الوصفية-المدمجة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تساوي `,(0,n.jsx)(r.code,{children:`DurationFormat.length`}),` القيمة `,(0,n.jsx)(r.code,{children:`0`}),`؛ وتساوي `,(0,n.jsx)(r.code,{children:`DurationFormat.supportedLocalesOf.length`}),` القيمة `,(0,n.jsx)(r.code,{children:`1`}),`.
وتُعرّف النسخ نفسها كـ `,(0,n.jsx)(r.code,{children:`[object Intl.DurationFormat]`}),` عبر `,(0,n.jsx)(r.code,{children:`Symbol.toStringTag`}),`.
وتُرجع `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` الخصائص بترتيب المواصفة وتحذف `,(0,n.jsx)(r.code,{children:`fractionalDigits`}),`
عندما لا يتم تعيين قيمة صريحة.`]}),`
`,(0,n.jsxs)(r.h2,{id:`المدد-السالبة`,children:[`المدد السالبة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#المدد-السالبة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تحتوي المدة السالبة على علامة ناقص واحدة فقط، عند أول وحدة معروضة. ويشمل ذلك
الصفر البادئ: إذ ينتج التنسيق الرقمي للقيمة `,(0,n.jsx)(r.code,{children:`{seconds: -1}`}),` السلسلة `,(0,n.jsx)(r.code,{children:`"-0:00:01"`}),` بالإنجليزية.
وتحذف الوحدات اللاحقة إشاراتها في كل من `,(0,n.jsx)(r.code,{children:`format()`}),` و`,(0,n.jsx)(r.code,{children:`formatToParts()`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`تحذف حقول المدة الرقمية فواصل التجميع، حتى للقيم الكبيرة.
وتتبع فواصل الساعة اللغة المحلية المحلولة عند إنشاء المنسّق.
بينما تحتفظ الأنماط النصية بتجميع اللغة المحلية. وتحافظ الحسابات الكسرية على القيمة الصحيحة الدقيقة
لكل رقم مدخل، بما في ذلك القيم التي تتجاوز نطاق الأعداد الصحيحة الآمنة.`}),`
`,(0,n.jsxs)(r.p,{children:[`يمتد نمط الوقت الرقمي ليشمل الوحدات الأصغر. وتبقى الدقائق والثواني
معروضة افتراضياً؛ بينما تستخدم الوحدات الكسرية الأصغر القيمة `,(0,n.jsx)(r.code,{children:`auto`}),`. ولا يمكن للوحدات
الكسرية طلب العرض `,(0,n.jsx)(r.code,{children:`always`}),` أو أن يتبعها نمط وحدة نصي.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تبقى الدقائق الصفرية ظاهرة بين الساعات والثواني الرقمية المعروضة، حتى مع
`,(0,n.jsx)(r.code,{children:`minutesDisplay: "auto"`}),`. فعلى سبيل المثال، يُنسّق `,(0,n.jsx)(r.code,{children:`{hours: 1, seconds: 1}`}),` بالشكل `,(0,n.jsx)(r.code,{children:`"1:00:01"`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`يشمل حل نظام الترقيم الأنظمة المدعومة من اعتمادية `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),`
المختارة، مع إبقاء النظام الافتراضي للغة المحلية أولاً. ويتم التحقق من الدعم
بشكل كسول لكل بانٍ. وتتضمن بيانات فاصل الوقت كل
سجل رموز لنظام الترقيم يزوده CLDR.`]}),`
`,(0,n.jsxs)(r.h3,{id:`التكامل-مع-temporal`,children:[`التكامل مع Temporal`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التكامل-مع-temporal`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`عند توفر تنفيذ Temporal قبل تحميل هذه الحزمة،
تقبل `,(0,n.jsx)(r.code,{children:`format`}),` و`,(0,n.jsx)(r.code,{children:`formatToParts`}),` سلاسل مدة ISO عبر `,(0,n.jsx)(r.code,{children:`Temporal.Duration.from`}),`.
وتُقرأ مدد Temporal باستخدام دوال الجلب الجوهرية الملتقطة، لذا فإن أي تغييرات لاحقة على
`,(0,n.jsx)(r.code,{children:`Temporal.Duration.prototype`}),` لا تؤثر في التنسيق. بينما تحتفظ الكائنات العادية الشبيهة بالمدة
بترتيب قراءة الخصائص وفق ECMA-402.`]}),`
`,(0,n.jsxs)(r.p,{children:[`دون Temporal، تظل الكائنات الشبيهة بالمدة مدعومة؛ بينما تُطلق سلاسل المدة خطأ
`,(0,n.jsx)(r.code,{children:`RangeError`}),`. ويتبع هذا التكامل تغييرات Intl الخاصة بمقترح Temporal.`]}),`
`,(0,n.jsxs)(r.h2,{id:`امتداد-rust-لمحرّك-hermes`,children:[`امتداد Rust لمحرّك Hermes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#امتداد-rust-لمحرّك-hermes`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`ينفّذ المنفذ الأصلي التحقق من المدة وحل اللغة المحلية والخيارات
والتنسيق بلغة Rust. وتحافظ واجهة Hermes على دوال الجلب المرتّبة وتحويل القيم الأولية
وعلامات المستقبلات والدوال الجوهرية الملتقطة لـ Temporal. ويستخدم مثبّتا المصدر والشيفرة الثنائية
المصنع نفسه؛ ويُقارَن كلاهما مع حزمة TypeScript هذه.`}),`
`,(0,n.jsxs)(r.p,{children:[`تبقى البيانات الوصفية للغة المحلية للمدة وفاصل الوقت ثابتة. وتستخدم اعتماديات NumberFormat
وListFormat الأصلية بيانات اللغات المحلية المُصرَّفة في SDK؛ ولا حاجة إلى دوال رد نداء عامة
لمنسّقات JS. راجع `,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`دليل Hermes SDK`}),`
للاطلاع على التثبيت وخطافات البيانات وتوقيت Temporal والتطبيق المستهلك المستقل.`]}),`
`,(0,n.jsxs)(r.h2,{id:`الأداء-المقاس`,children:[`الأداء المقاس`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الأداء-المقاس`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-وjavascript-الأصلية`,children:[`TypeScript وJavaScript الأصلية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-وjavascript-الأصلية`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`قيس في 2026-10-31 على جهاز Apple M4 Max بنظام macOS arm64 وNode 24.14.0 / ICU 78.2؛ المصدر `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. الوسيط لسبع جولات بعد الإحماء.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`العملية`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS عملية/ث`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS مع جميع المساعدات عملية/ث`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`JS الأصلية عملية/ث`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format long`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`89,664`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`89,675`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`31,950`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts long`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`91,340`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`89,470`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`29,683`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format digital`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`132,696`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`176,617`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`77,434`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts digital`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`134,372`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`172,715`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`65,289`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`construct + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`184,968`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`175,152`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`33,707`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`تستخدم TS مساعدات Intl من المضيف؛ بينما تثبّت TS مع جميع المساعدات كافة واجهات برمجة FormatJS Intl.
يُستبعد تحميل الوحدات وتسجيل البيانات. وتشمل صفوف الإنشاء
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. هذه اختبارات أداء دقيقة على سطح المكتب؛ وقد تختلف بيانات اللغات المحلية
الأصلية. تشير العلامة † إلى الصفوف ذات التباين العالي (نسبة الأعلى/الأدنى للجولة > 1.5). راجع `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`أحمال العمل والأوامر والنتائج الخام`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`نواة-rust`,children:[`نواة Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#نواة-rust`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`عملية نواة Rust`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`ميكروثانية/استدعاء`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`نواة Rust عملية/ث`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format long`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`4.084`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`244,837`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts long`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.996`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`250,227`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format digital`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.719`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`581,591`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts digital`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.628`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`614,293`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`construct + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.806`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,241,261`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`الجهاز ومراجعة المصدر نفسهما، مع بناء Rust محسّن، وسبع جولات بعد الإحماء.
تستبعد توقيتات نواة Rust تكلفة Hermes/JSI وحدود JS؛ والمدخلات عبارة عن سلاسل
Rust/UTF-16 مُعدّة مسبقاً. وتمنع اختلافات البيانات وحدود واجهات البرمجة تقديم ادعاءات تسريع مباشرة
مقابل TS/JS الأصلية. تشير العلامة † إلى نسبة أعلى/أدنى للجولة > 1.5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`تفاصيل أحمال العمل والنتائج الخام`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};