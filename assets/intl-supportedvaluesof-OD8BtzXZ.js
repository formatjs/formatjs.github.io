import{n as e,t}from"./index-CWQP8DLn.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`مكتبة تكميلية/مساعدة (polyfill/ponyfill) لواجهة `,n.jsx(r.code,{children:`Intl.supportedValuesOf`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-supportedvaluesof`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-supportedvaluesof.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-supportedvaluesof`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`التثبيت`,children:[`التثبيت`,n.jsx(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-supportedvaluesof
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-supportedvaluesof
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-supportedvaluesof
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`المتطلبات`,children:[`المتطلبات`,n.jsx(r.a,{className:`header-link`,href:`#المتطلبات`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator`,children:n.jsx(r.code,{children:`Intl.Collator`})})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` أو `,n.jsx(r.a,{href:`intl-datetimeformat`,children:`المكتبة التكميلية`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` أو `,n.jsx(r.a,{href:`intl-numberformat`,children:`المكتبة التكميلية`}),`.`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يستخدم تعداد المناطق الزمنية معرّفات IANA/CLDR الأساسية المثبّتة، بما في ذلك المعرّفات الخاصة بكل بلد
مثل `,n.jsx(r.code,{children:`Africa/Accra`}),`. ويستبعد الأسماء المستعارة مثل `,n.jsx(r.code,{children:`America/Yellowknife`}),`.
تتضمن القائمة دائماً `,n.jsx(r.code,{children:`UTC`}),`. وعند استخدام DateTimeFormat من FormatJS، فإنها تعكس أيضاً
حزمة المناطق الزمنية المحمّلة ومناطق IANA الثابتة المضمّنة. يعمل تعداد المناطق الزمنية
قبل تحميل بيانات اللغة المحلية. وقد تحل المضيفات الأقدم المعرّف الأساسي إلى
تهجئة أقدم.`]}),`
`,n.jsxs(r.h3,{id:`بسيط`,children:[`بسيط`,n.jsx(r.a,{className:`header-link`,href:`#بسيط`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`الاستيراد-الديناميكي-واكتشاف-القدرات`,children:[`الاستيراد الديناميكي واكتشاف القدرات`,n.jsx(r.a,{className:`header-link`,href:`#الاستيراد-الديناميكي-واكتشاف-القدرات`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`حزمة-hermes-sdk-الأصلية`,children:[`حزمة Hermes SDK الأصلية`,n.jsx(r.a,{className:`header-link`,href:`#حزمة-hermes-sdk-الأصلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`توفّر `,n.jsx(r.a,{href:`intl-getcanonicallocales#%D8%AD%D8%B2%D9%85%D8%A9-hermes-sdk-%D8%A7%D9%84%D8%A3%D8%B5%D9%84%D9%8A%D8%A9`,children:`حزمة Hermes SDK المشتركة`}),` أيضاً
`,n.jsx(r.code,{children:`Intl.supportedValuesOf`}),`. قم ببنائها واستخراجها على نظام Linux، ثم اربط
`,n.jsx(r.code,{children:`@formatjs_intl_getcanonicallocales_hermes//:supported_values`}),` في التطبيق المستهلك.
وهي تحتوي على أرشيف Rust مبني مسبقاً؛ لذا يحتاج المستهلكون إلى Hermes وسلسلة أدوات C++
وليس إلى مصرّف Rust. راجع `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`دليل SDK`}),` للاطلاع على حزم سطح المكتب
وAndroid وتثبيت جميع واجهات البرمجة الاثنتي عشرة.`]}),`
`,n.jsxs(r.p,{children:[`ثبّت أولاً تنفيذات موثوقة لكل من `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` و`,n.jsx(r.code,{children:`Intl.NumberFormat`}),` و`,n.jsx(r.code,{children:`Intl.Collator`}),`.
تقوم Rust بتصفية مرشحي CLDR/IANA وفقاً للقدرات الفعلية لتلك
المنسّقات. ويوفر المثبّت `,n.jsx(r.code,{children:`UTC`}),` و`,n.jsx(r.code,{children:`iso8601`}),`
والوحدات وأنظمة الترقيم المطلوبة دون اعتماديات على المنسّقات.`]}),`
`,n.jsx(r.pre,{className:`language-cpp`,children:n.jsxs(r.code,{className:`language-cpp code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/supported_values.h>`})]}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installSupportedValuesOf`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`لبدء تشغيل الامتداد باستخدام الشيفرة الثنائية (bytecode) فقط، صرّف ملف `,n.jsx(r.code,{children:`js/extensions.js`}),` الخاص بـ SDK باستخدام
`,n.jsx(r.code,{children:`hermesc`}),` المطابق، وقيّمه للحصول على `,n.jsx(r.code,{children:`extensions`}),`، ثم استدعِ:`]}),`
`,n.jsx(r.pre,{className:`language-cpp`,children:n.jsx(r.code,{className:`language-cpp code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installSupportedValuesOf`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` extensions`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`لتسجيل نواة/مساهمات Hermes، أضف `,n.jsx(r.code,{children:`js/31-IntlSupportedValuesOf.js`}),` إلى
قائمة مصادر الامتداد واستدعِ المثبّت نفسه ذا الوسيطين من
موزّع C++ الخاص به. راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/native/hermes/package/README.md`,children:`تعليمات SDK`}),`
و`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/examples/hermes-intl`,children:`التطبيق المستهلك المستقل`}),`.`]}),`
`,n.jsxs(r.h2,{id:`الاختبارات`,children:[`الاختبارات`,n.jsx(r.a,{className:`header-link`,href:`#الاختبارات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يشغّل هدف Bazel `,n.jsx(r.code,{children:`:test262`}),` المجموعة الأصلية مقابل خط أساس مراجَع للأخطاء. ولا يعني نجاح فحص خط الأساس اجتياز كل اختبار. راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير المطابقة`}),`؛ وشغّل `,n.jsx(r.code,{children:`bazel test //packages/intl-supportedvaluesof:test262-strict`}),` لاشتراط عدم وجود أي إخفاقات.`]}),`
`,n.jsxs(r.p,{children:[`يقارن الاختبار `,n.jsx(r.code,{children:`//packages/intl-supportedvaluesof:rust_conformance_test`}),` كل قائمة مخرجات
من Rust مع TypeScript باستخدام ملاحظات حقيقية لمنسّقات المضيف.
ويكرر الاختبار `,n.jsx(r.code,{children:`//native/hermes/tests:supported_values_conformance_test`}),` المقارنة
داخل Hermes باستخدام منسّقات TS حقيقية ويتحقق من تحويل الأنواع وهوية الاستثناءات
وواصفات الدوال ومصفوفات النتائج الجديدة. يقوم BuildBuddy على Linux ببناء/اختبار
حزمة SDK والتصريف المتقاطع للمستهلك المستقل؛ بينما يشغّل macOS فقط
الملف التنفيذي والشيفرة الثنائية المنزّلة.`]}),`
`,n.jsxs(r.h2,{id:`تحويل-المفتاح`,children:[`تحويل المفتاح`,n.jsx(r.a,{className:`header-link`,href:`#تحويل-المفتاح`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تحوّل `,n.jsx(r.code,{children:`Intl.supportedValuesOf`}),` مفتاحها إلى سلسلة نصية قبل التحقق من صحة
الفئة. وتُقبل كائنات تغليف السلاسل النصية (String wrapper objects)؛ بينما تُطلق الرموز (Symbols) خطأ `,n.jsx(r.code,{children:`TypeError`}),`.`]}),`
`,n.jsxs(r.p,{children:[`تُعد `,n.jsx(r.code,{children:`Intl.supportedValuesOf`}),` قابلة للاستدعاء ولكن لا يمكن استخدامها كبانٍ (constructor).`]}),`
`,n.jsx(r.p,{children:`مع DateTimeFormat من FormatJS، تعكس نتائج التقاويم بيانات التقاويم المحمّلة
عبر جميع اللغات المحلية وتستخدم معرّفات قياسية.`}),`
`,n.jsxs(r.p,{children:[`تُرجع الفئة `,n.jsx(r.code,{children:`unit`}),` جميع الوحدات المعتمدة بغض النظر عن دعم
المنسّق. `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalunits`,children:`ECMA-402 §6.6.3`})]}),`
`,n.jsxs(r.p,{children:[`تتضمن الفئة `,n.jsx(r.code,{children:`numberingSystem`}),` كل نظام في الجدول 30. وتتطلب الأنظمة الإضافية
دعماً في NumberFormat وDateTimeFormat وRelativeTimeFormat.
وتتحقق المكتبة التكميلية من اللغة الإنجليزية واللغات المحلية المرتبطة بالنظام في CLDR.
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalnumberingsystems`,children:`ECMA-402 §6.7.1`})]}),`
`,n.jsxs(r.p,{children:[`يتم التحقق من رموز العملات مقابل NumberFormat ومقابل DisplayNames
عند تثبيتها. وتفحص المكتبة التكميلية لغات CLDR المحلية الأخرى عندما يفتقر CLDR إلى اسم
إنجليزي. كما توفر FormatJS الاسم الإنجليزي المسجّل للعملة `,n.jsx(r.code,{children:`XAD`}),`.
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalcurrencies`,children:`ECMA-402 §6.4`}),`
`,n.jsx(r.a,{href:`https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/amendments/dl-currency-iso-amendment-179.pdf`,children:`تعديل ISO 4217 رقم 179`})]}),`
`,n.jsxs(r.p,{children:[`يوفر DateTimeFormat من FormatJS قائمة التقاويم المحمّلة لديه مباشرةً. أما بالنسبة للمنسّقات
الأخرى، فتجرّب فحوصات التقاويم اللغة الإنجليزية واللغات المحلية المرتبطة بكل
تقويم في CLDR. `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecalendars`,children:`ECMA-402 §6.9.1`})]}),`
`,n.jsxs(r.p,{children:[`تشمل مرشحات المناطق الزمنية سجلات المنطقة `,n.jsx(r.code,{children:`etcetera`}),` المثبّتة من IANA و`,n.jsx(r.code,{children:`UTC`}),`،
بالإضافة إلى مناطق التحول القارية. وتحتفظ التصفية في وقت التشغيل بالمعرّفات
الأساسية وتستبعد الأسماء المستعارة مثل `,n.jsx(r.code,{children:`Etc/UTC`}),`.`]}),`
`,n.jsxs(r.p,{children:[`يفحص تعداد الترتيب (Collation) اللغات المحلية المرشحة المشتقة من CLDR لكل نوع،
بما في ذلك الترتيبات الخاصة بلغة محلية معينة مثل `,n.jsx(r.code,{children:`phonebk`}),` الألمانية و`,n.jsx(r.code,{children:`trad`}),` الإسبانية.
ولا تُرجع سوى الترتيبات التي يقبلها Collator المثبّت.`]}),`
`,n.jsxs(r.h2,{id:`الأداء-المقاس`,children:[`الأداء المقاس`,n.jsx(r.a,{className:`header-link`,href:`#الأداء-المقاس`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-وjavascript-الأصلية`,children:[`TypeScript وJavaScript الأصلية`,n.jsx(r.a,{className:`header-link`,href:`#typescript-وjavascript-الأصلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`قيس في 2026-10-31 على جهاز Apple M4 Max بنظام macOS arm64 وNode 24.14.0 / ICU 78.2؛ المصدر `,n.jsx(r.code,{children:`56d15e997`}),`. الوسيط لسبع جولات بعد الإحماء.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`العملية`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS مع جميع المساعدات عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS الأصلية عملية/ث`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`calendar`}),n.jsx(r.td,{style:{textAlign:`right`},children:`29,875`}),n.jsx(r.td,{style:{textAlign:`right`},children:`45,964`}),n.jsx(r.td,{style:{textAlign:`right`},children:`319,540†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`timeZone`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,193`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,702`}),n.jsx(r.td,{style:{textAlign:`right`},children:`16,757`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`unit`}),n.jsx(r.td,{style:{textAlign:`right`},children:`10,122`}),n.jsx(r.td,{style:{textAlign:`right`},children:`39,207`}),n.jsx(r.td,{style:{textAlign:`right`},children:`519,946`})]})]})]}),`
`,n.jsxs(r.p,{children:[`تستخدم TS مساعدات Intl من المضيف؛ بينما تثبّت TS مع جميع المساعدات كافة واجهات برمجة FormatJS Intl.
يُستبعد تحميل الوحدات وتسجيل البيانات. وتشمل صفوف الإنشاء
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. هذه اختبارات أداء دقيقة على سطح المكتب؛ وقد تختلف بيانات اللغات المحلية
الأصلية. تشير العلامة † إلى الصفوف ذات التباين العالي (نسبة الأعلى/الأدنى للجولة > 1.5). راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`أحمال العمل والأوامر والنتائج الخام`}),`.`]}),`
`,n.jsxs(r.h3,{id:`نواة-rust`,children:[`نواة Rust`,n.jsx(r.a,{className:`header-link`,href:`#نواة-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`عملية نواة Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`ميكروثانية/استدعاء`}),n.jsx(r.th,{style:{textAlign:`right`},children:`نواة Rust عملية/ث`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`calendar`}),n.jsx(r.td,{style:{textAlign:`right`},children:`878.891`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,138`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`timeZone`}),n.jsx(r.td,{style:{textAlign:`right`},children:`20653.490`}),n.jsx(r.td,{style:{textAlign:`right`},children:`48`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`unit`}),n.jsx(r.td,{style:{textAlign:`right`},children:`60.491`}),n.jsx(r.td,{style:{textAlign:`right`},children:`16,531`})]})]})]}),`
`,n.jsxs(r.p,{children:[`الجهاز ومراجعة المصدر نفسهما، مع بناء Rust محسّن، وسبع جولات بعد الإحماء.
تستبعد توقيتات نواة Rust تكلفة Hermes/JSI وحدود JS؛ والمدخلات عبارة عن سلاسل
Rust/UTF-16 مُعدّة مسبقاً. وتمنع اختلافات البيانات وحدود واجهات البرمجة تقديم ادعاءات تسريع مباشرة
مقابل TS/JS الأصلية. تشير العلامة † إلى نسبة أعلى/أدنى للجولة > 1.5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`تفاصيل أحمال العمل والنتائج الخام`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};