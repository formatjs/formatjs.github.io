import{n as e,t}from"./index-ZhhymIh6.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`مكتبة تكميلية (polyfill/ponyfill) لـ Intl.Locale مختبَرة باستخدام `,n.jsx(r.a,{href:`https://github.com/tc39/test262`,children:`مجموعة اختبارات التوافق الرسمية لـ ECMAScript`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-locale`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-locale.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-locale`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`التوافق-مع-مواصفات-ecma-402`,children:[`التوافق مع مواصفات ECMA-402`,n.jsx(r.a,{className:`header-link`,href:`#التوافق-مع-مواصفات-ecma-402`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تطبّق هذه الحزمة `,n.jsx(r.code,{children:`Intl.Locale`}),`. راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير التوافق`}),` للاطلاع على التغطية المختبَرة والقيود المعروفة.`]}),`
`,n.jsxs(r.p,{children:[`يضبط `,n.jsx(r.code,{children:`-u-kn-false`}),` قيمة `,n.jsx(r.code,{children:`numeric`}),` على `,n.jsx(r.code,{children:`false`}),`؛ وتتبع مقارنة الامتدادات
`,n.jsx(r.a,{href:`https://tc39.es/ecma262/#sec-samevalue`,children:`ECMA-262 §7.2.9 SameValue`}),`.`]}),`
`,n.jsxs(r.h3,{id:`-الميزات-المطبَّقة`,children:[`✅ الميزات المطبَّقة`,n.jsx(r.a,{className:`header-link`,href:`#-الميزات-المطبَّقة`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`الخصائص-الأساسية`,children:[`الخصائص الأساسية`,n.jsx(r.a,{className:`header-link`,href:`#الخصائص-الأساسية`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`baseName`})}),` - اللغة المحلية الأساسية دون امتدادات (مثل "en-US")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`language`})}),` - الوسم الفرعي للغة (مثل "en")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`script`})}),` - الوسم الفرعي لنظام الكتابة (مثل "Latn")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`region`})}),` - الوسم الفرعي للمنطقة (مثل "US")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`calendar`})}),` - معرّف التقويم (مثل "gregory")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`collation`})}),` - معرّف الترتيب الأبجدي (collation) (مثل "emoji")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`hourCycle`})}),` - دورة الساعات (مثل "h12" و"h23")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`numberingSystem`})}),` - نظام الترقيم (مثل "latn")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`numeric`})}),` - علم الترتيب الرقمي`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`caseFirst`})}),` - خيار الترتيب حسب أولوية حالة الأحرف`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`الدوال-الأساسية`,children:[`الدوال الأساسية`,n.jsx(r.a,{className:`header-link`,href:`#الدوال-الأساسية`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`maximize()`})}),` - إضافة الوسوم الفرعية المرجّحة (مثل "en" → "en-Latn-US")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`minimize()`})}),` - إزالة الوسوم الفرعية المرجّحة (مثل "en-Latn-US" → "en")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`toString()`})}),` - تُعيد سلسلة اللغة المحلية الكاملة`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getCalendars()`})}),` - تُعيد التقاويم المدعومة للغة المحلية`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getCollations()`})}),` - تُعيد أنواع الترتيب الأبجدي المدعومة للغة المحلية`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getHourCycles()`})}),` - تُعيد دورات الساعات المدعومة للغة المحلية`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getNumberingSystems()`})}),` - تُعيد أنظمة الترقيم المدعومة للغة المحلية`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getTimeZones()`})}),` - تُعيد المناطق الزمنية المدعومة لمنطقة اللغة المحلية`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getTextInfo()`})}),` - تُعيد معلومات اتجاه النص`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getWeekInfo()`})}),` - تُعيد المعلومات المتعلقة بالأسبوع`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`مثال-على-الاستخدام`,children:[`مثال على الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#مثال-على-الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`الاستيراد-العام`,children:[`الاستيراد العام`,n.jsx(r.a,{className:`header-link`,href:`#الاستيراد-العام`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Create locale`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` locale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Locale`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`language`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`region`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "US"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`baseName`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en-US"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// With Unicode extensions`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` localeWithExt `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Locale`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-US-u-ca-buddhist-nu-thai'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`localeWithExt`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`calendar`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "buddhist"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`localeWithExt`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`numberingSystem`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "thai"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Maximize/minimize`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` minimal `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Locale`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` maximized `,n.jsx(r.span,{className:`token operator`,children:`=`}),` minimal`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`maximize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`maximized`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en-Latn-US"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` full `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Locale`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-Latn-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` minimized `,n.jsx(r.span,{className:`token operator`,children:`=`}),` full`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`minimize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`minimized`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Get locale capabilities`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getCalendars`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// ["gregory"]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getNumberingSystems`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// ["latn"]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getHourCycles`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// ["h12"]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getTimeZones`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// ["America/Adak", "America/Anchorage", ...]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Text and week info`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getTextInfo`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// {direction: "ltr"}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getWeekInfo`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// {firstDay: 7, weekend: [6, 7]}`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`لا يتضمن الاستيراد العام تصريحات أنواع TypeScript.
لمشاريع TypeScript، نوصي باستخدام استيرادات وحدات ES بدلًا من ذلك.`}),n.jsx(r.p,{children:`إذا اخترت استخدام الاستيراد العام، فلتجنّب أخطاء الأنواع، عليك تضمين ملفات تصريح الأنواع المقابلة (.d.ts) يدويًا في مشروعك.`})]}),`
`,n.jsxs(r.h4,{id:`وحدات-es`,children:[`وحدات ES`,n.jsx(r.a,{className:`header-link`,href:`#وحدات-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Locale`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Create locale`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` locale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Locale`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`language`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en"`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`التثبيت`,children:[`التثبيت`,n.jsx(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-locale
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-locale
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-locale
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`المتطلبات`,children:[`المتطلبات`,n.jsx(r.a,{className:`header-link`,href:`#المتطلبات`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:n.jsx(r.code,{children:`Intl.getCanonicalLocales`})}),` أو `,n.jsx(r.a,{href:`intl-getcanonicallocales`,children:`مكتبتها التكميلية`})]}),`
`]}),`
`,n.jsxs(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`عبر-polyfill-fastlyio`,children:[`عبر polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#عبر-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يمكنك استخدام `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`أداة إنشاء الروابط في polyfill-fastly.io`}),` لإنشاء وسم script للمكتبة التكميلية الخاصة بـ `,n.jsx(r.code,{children:`Intl.Locale`}),`. على سبيل المثال:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`<!-- Polyfill Intl.Locale & its dependencies -->`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.Locale`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`الاستخدام-البسيط`,children:[`الاستخدام البسيط`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام-البسيط`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`الاستيراد-الديناميكي-مع-اكتشاف-الإمكانات`,children:[`الاستيراد الديناميكي مع اكتشاف الإمكانات`,n.jsx(r.a,{className:`header-link`,href:`#الاستيراد-الديناميكي-مع-اكتشاف-الإمكانات`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// This platform already supports Intl.Locale`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Alternatively, force the polyfill regardless of support`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`عندما تثبّت هذه الحزمة `,n.jsx(r.code,{children:`Intl.Locale`}),`، فإنها تربط أيضًا قيم Locale بـ
`,n.jsx(r.code,{children:`Intl.getCanonicalLocales`}),`. وإذا لم تتمكن أداة التوحيد القياسي المثبَّتة من التعرّف على
الحقول الخاصة بـ Locale في FormatJS، فإن التثبيت يستبدلها بأداة التوحيد القياسي
المستورَدة من FormatJS. وتظل قيم Locale الأصلية المُنشأة قبل الاستبدال
معروفة. أما استيراد ponyfill الخاص بـ `,n.jsx(r.code,{children:`Locale`}),` وحده فيحافظ على الواجهات البرمجية العامة الأصلية.`]}),`
`,n.jsxs(r.h2,{id:`الاختبارات`,children:[`الاختبارات`,n.jsx(r.a,{className:`header-link`,href:`#الاختبارات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يشغّل الهدف `,n.jsx(r.code,{children:`:test262`}),` في Bazel مجموعة الاختبارات الأصلية مقابل خط أساس مُراجَع للإخفاقات. ونجاح فحص خط الأساس لا يعني أن جميع الاختبارات قد نجحت. راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير التوافق`}),`؛ وشغّل `,n.jsx(r.code,{children:`bazel test //packages/intl-locale:test262-strict`}),` لاشتراط عدم وجود أي إخفاقات.`]}),`
`,n.jsxs(r.p,{children:[`تشمل تغطية Locale Info ترتيب الترتيب الأبجدي، والقيم الافتراضية للمنسّقات، وبيانات
اتجاه أنظمة الكتابة الوصفية، والأسماء البديلة لامتدادات Unicode. وتختبر المجموعة المعزولة
تثبيت Locale، بما في ذلك ربطها بأداة التوحيد القياسي.
ويثبّت `,n.jsx(r.code,{children:`bazel test //tools/test262:combined-locale`}),` جميع المكتبات التكميلية في FormatJS
للتحقق من سلوكها مجتمعةً.`]}),`
`,n.jsxs(r.h2,{id:`خيارات-أيام-الأسبوع-والخيارات-الرقمية`,children:[`خيارات أيام الأسبوع والخيارات الرقمية`,n.jsx(r.a,{className:`header-link`,href:`#خيارات-أيام-الأسبوع-والخيارات-الرقمية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يقبل `,n.jsx(r.code,{children:`firstDayOfWeek`}),` معرّفات أنواع Unicode مثل `,n.jsx(r.code,{children:`mon`}),`. وتتحول السلسلتان الرقميتان
`,n.jsx(r.code,{children:`0`}),` و`,n.jsx(r.code,{children:`7`}),` كلتاهما إلى `,n.jsx(r.code,{children:`sun`}),`؛ بينما تتحول القيم من `,n.jsx(r.code,{children:`1`}),` إلى `,n.jsx(r.code,{children:`6`}),` إلى ما بين `,n.jsx(r.code,{children:`mon`}),` و`,n.jsx(r.code,{children:`sat`}),`.
وتضبط الكلمة المفتاحية الرقمية الفارغة في Unicode ضمن `,n.jsx(r.code,{children:`en-u-kn`}),` قيمة `,n.jsx(r.code,{children:`numeric`}),` على `,n.jsx(r.code,{children:`true`}),`.`]}),`
`,n.jsxs(r.h2,{id:`التوافق-في-معلومات-الأسبوع`,children:[`التوافق في معلومات الأسبوع`,n.jsx(r.a,{className:`header-link`,href:`#التوافق-في-معلومات-الأسبوع`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تتبع `,n.jsx(r.code,{children:`getWeekInfo()`}),` مسودة ECMA-402 الحالية: `,n.jsx(r.code,{children:`{firstDay, weekend}`}),` مع
أرقام أيام الأسبوع وفق ISO (الاثنين = 1، الأحد = 7) ومصفوفة جديدة لعطلة نهاية الأسبوع في كل استدعاء.
`,n.jsx(r.strong,{children:`تغيير غير متوافق مع الإصدارات السابقة:`}),` أُزيلت الخاصية `,n.jsx(r.code,{children:`minimalDays`}),` الواردة في المقترح السابق.
ويجب على المستهلكين الذين يحسبون أرقام الأسابيع المحلية الحصول على تلك القيمة بشكل منفصل.
وتراعي بيانات الأسبوع تجاوزات المنطقة `,n.jsx(r.code,{children:`rg`}),` المتاحة، وتفضيلات التقسيم الفرعي `,n.jsx(r.code,{children:`sd`}),`
عند عدم تحديد منطقة صراحةً، وتجاوزات اليوم الأول `,n.jsx(r.code,{children:`fw`}),` المعروفة.`]}),`
`,n.jsxs(r.h3,{id:`التحقق-من-الكائن-المستقبِل`,children:[`التحقق من الكائن المستقبِل`,n.jsx(r.a,{className:`header-link`,href:`#التحقق-من-الكائن-المستقبِل`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تتطلب دوال الجلب (getters) والدوال الخاصة بـ Locale نسخةً حقيقية مهيَّأة من Locale.
فالكائنات التي ترث من `,n.jsx(r.code,{children:`Locale.prototype`}),` والوكلاء (proxies) المحيطة بنسخ Locale
تُلقي `,n.jsx(r.code,{children:`TypeError`}),`. ولا تمنح الاستدعاءات الفاشلة الكائنَ المستقبِل علامة Locale.`]}),`
`,n.jsxs(r.p,{children:[`تستخدم وسوم اللغات المحلية من نوع الكائنات التحويل القياسي إلى سلسلة نصية، بما في ذلك `,n.jsx(r.code,{children:`Symbol.toPrimitive`}),`
مع التلميح string والرجوع الاحتياطي العادي إلى `,n.jsx(r.code,{children:`valueOf`}),`. وتُقبل الكائنات القابلة للاستدعاء؛
بينما تُرفض القيم الأولية غير السلاسل النصية.`]}),`
`,n.jsxs(r.p,{children:[`يستبدل خيار المُنشئ `,n.jsx(r.code,{children:`variants`}),` الوسوم الفرعية للمتغيّرات الموجودة مع
الحفاظ على الامتدادات. وتُلقي المتغيّرات الفارغة أو المشوّهة أو المكرّرة `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsx(r.p,{children:`تُوحَّد وسوم اللغات المحلية قياسيًا قبل تطبيق تجاوزات المُنشئ، لذا
يستخدم حسم الأسماء البديلة سياق اللغة ونظام الكتابة الأصليين.`}),`
`,n.jsxs(r.p,{children:[`تختبر `,n.jsx(r.code,{children:`minimize()`}),` اختزالات اللغة المحلية بعد توسيعها، مع الحفاظ على المتغيّرات
والامتدادات. فعلى سبيل المثال، تُختزل `,n.jsx(r.code,{children:`und-Thai`}),` إلى `,n.jsx(r.code,{children:`th`}),` و`,n.jsx(r.code,{children:`zh-Hant`}),` إلى `,n.jsx(r.code,{children:`zh-TW`}),`.`]}),`
`,n.jsxs(r.p,{children:[`تراعي تفضيلات التقويم ودورة الساعات بيانات التجاوز `,n.jsx(r.code,{children:`rg`}),` المتاحة، ثم
المنطقة المحدّدة صراحةً، ثم التقسيم الفرعي `,n.jsx(r.code,{children:`sd`}),`، ثم المنطقة المرجّحة، ثم القيمة الاحتياطية العالمية. ويرجع التجاوز
الذي لا تتوفر له بيانات إلى المنطقة المفضّلة العادية.`]}),`
`,n.jsxs(r.p,{children:[`تكشف دوال الجلب الخاصة بخيارات Locale قيم Unicode القياسية، بما يتّسق مع
الوسم المتسلسل. فعلى سبيل المثال، يُحسَم خيار التقويم `,n.jsx(r.code,{children:`islamicc`}),` إلى `,n.jsx(r.code,{children:`islamic-civil`}),`.`]}),`
`,n.jsxs(r.p,{children:[`تحافظ `,n.jsx(r.code,{children:`maximize()`}),` على المكوّنات المُمرَّرة وتترك الوسوم غير المطابقة دون تغيير.
ولا تبحث إلا في المرشّحين من الوسوم الفرعية المرجّحة للغة المطلوبة.`]}),`
`,n.jsxs(r.p,{children:[`ترشّح `,n.jsx(r.code,{children:`getCollations()`}),` المرشّحين العامّين عبر اللغة المحلية المطلوبة. ويُعيد
الامتداد `,n.jsx(r.code,{children:`co`}),` المحدّد صراحةً تلك القيمة؛ بينما تُعيد اللغة المحلية غير المطابقة
`,n.jsx(r.code,{children:`emoji`}),` و`,n.jsx(r.code,{children:`eor`}),`.`]}),`
`,n.jsxs(r.h2,{id:`تغييرات-معلومات-اللغة-المحلية`,children:[`تغييرات معلومات اللغة المحلية`,n.jsx(r.a,{className:`header-link`,href:`#تغييرات-معلومات-اللغة-المحلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تتبع `,n.jsx(r.code,{children:`getTextInfo()`}),` البيانات الوصفية لنظام الكتابة. ولا تغيّر امتدادات Unicode
الاتجاه؛ وتُعيد أنظمة الكتابة غير المعروفة أو غير محدّدة الاتجاه `,n.jsx(r.code,{children:`{direction: undefined}`}),`.
ويجب على المستهلكين التعامل مع هذا الاحتمال.`]}),`
`,n.jsxs(r.p,{children:[`تُعيد `,n.jsx(r.code,{children:`getNumberingSystems()`}),` نظامًا افتراضيًا واحدًا للغة المحلية المطابقة في
`,n.jsx(r.code,{children:`Intl.NumberFormat`}),`، ما لم يقيّده امتداد `,n.jsx(r.code,{children:`nu`}),` صريح.
ومن دون لغة محلية مطابقة للمنسّق، تُعيد `,n.jsx(r.code,{children:`['latn']`}),`.`]}),`
`,n.jsxs(r.h2,{id:`امتداد-rust-لـ-hermes`,children:[`امتداد Rust لـ Hermes`,n.jsx(r.a,{className:`header-link`,href:`#امتداد-rust-لـ-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تتضمن Hermes SDK تطبيقًا لـ `,n.jsx(r.code,{children:`Intl.Locale`}),` بلغة Rust. ابنِ الأرشيف
على Linux، واستخرجه، واربط هدف Bazel `,n.jsx(r.code,{children:`:locale`}),` الخاص به إلى جانب بيئة تشغيل
Hermes. راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/native/hermes/package/README.md`,children:`تثبيت SDK`}),`
و`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/examples/hermes-intl`,children:`المثال المستقل`}),`.`]}),`
`,n.jsx(r.pre,{className:`language-cpp`,children:n.jsxs(r.code,{className:`language-cpp code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/canonical_locales.h>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/supported_values.h>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/intl_locale.h>`})]}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installCanonicalLocales`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Install any trusted formatter backends here.`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installSupportedValuesOf`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installLocale`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installCanonicalLocales`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),` `,n.jsx(r.span,{className:`token comment`,children:`// Capture the new Locale brand.`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`لبدء التشغيل بالشيفرة البايتية فقط، صرّف `,n.jsx(r.code,{children:`js/extensions.js`}),` الخاص بـ SDK ومرّر
كائن الإعداد الناتج عن تقييمه وسيطًا ثانيًا إلى كل مُثبِّت. ويستخدم تكامل Core/contrib
الملف `,n.jsx(r.code,{children:`js/32-IntlLocale.js`}),` والتسجيل الصريح عبر C++.`]}),`
`,n.jsxs(r.p,{children:[`تمتلك Rust سجلات Locale إلى أن تُجمَع نسخ JS الخاصة بها. والبيانات الوصفية للتفضيلات
ثابتة؛ أما إمكانات أنظمة الترقيم والترتيب الأبجدي فيُستعلَم عنها في
وقت استدعاء الدالة. وترى النسخ الموجودة بيانات اللغات المحلية للمنسّقات المحمَّلة لاحقًا.
ومن دون دعم المنسّقات، ترجع أنظمة الترقيم احتياطيًا إلى `,n.jsx(r.code,{children:`latn`}),` وأنواع الترتيب الأبجدي
إلى `,n.jsx(r.code,{children:`emoji`}),`/`,n.jsx(r.code,{children:`eor`}),`؛ وتظل قيود `,n.jsx(r.code,{children:`nu`}),`/`,n.jsx(r.code,{children:`co`}),` الصريحة سارية.`]}),`
`,n.jsxs(r.p,{children:[`تُعيد `,n.jsx(r.code,{children:`getTimeZones()`}),` معرّفات مناطق زمنية قياسية فريدة. وتستخدم الأسماء البديلة
المهجورة للأقاليم الرجوعَ الاحتياطي إلى اللغة المرجّحة: إذ يُوحَّد `,n.jsx(r.code,{children:`hye-Latn-SU`}),` قياسيًا إلى
`,n.jsx(r.code,{children:`hy-Latn-AM`}),` حتى من دون وجود مدخل للوسوم الفرعية المرجّحة لـ `,n.jsx(r.code,{children:`hy-Latn`}),`.`]}),`
`,n.jsxs(r.h2,{id:`الأداء-المقيس`,children:[`الأداء المقيس`,n.jsx(r.a,{className:`header-link`,href:`#الأداء-المقيس`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-وjavascript-الأصلية`,children:[`TypeScript وJavaScript الأصلية`,n.jsx(r.a,{className:`header-link`,href:`#typescript-وjavascript-الأصلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`قيس بتاريخ 2026-10-31 على Apple M4 Max، وmacOS arm64، وNode 24.14.0 / ICU 78.2؛ المصدر `,n.jsx(r.code,{children:`56d15e997`}),`. القيمة الوسيطة لسبع جولات بعد الإحماء.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`العملية`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS عملية/ثانية`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS مع الدوال المساعدة الكاملة عملية/ثانية`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS الأصلية عملية/ثانية`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`153,508`}),n.jsx(r.td,{style:{textAlign:`right`},children:`212,989`}),n.jsx(r.td,{style:{textAlign:`right`},children:`495,987`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`maximize`}),n.jsx(r.td,{style:{textAlign:`right`},children:`129,910`}),n.jsx(r.td,{style:{textAlign:`right`},children:`167,115`}),n.jsx(r.td,{style:{textAlign:`right`},children:`926,798`})]})]})]}),`
`,n.jsxs(r.p,{children:[`يستخدم TS الدوال المساعدة لـ Intl في البيئة المضيفة؛ بينما يثبّت "TS مع الدوال المساعدة الكاملة" جميع واجهات FormatJS Intl البرمجية.
ويُستثنى من القياس تحميل الوحدات وتسجيل البيانات. وتتضمن صفوف الإنشاء
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. هذه قياسات مرجعية دقيقة على أجهزة سطح المكتب؛ وقد تختلف بيانات
اللغات المحلية الأصلية. وتشير العلامة † إلى الصفوف المتذبذبة (نسبة أقصى جولة إلى أدناها > 1.5). راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`أحمال العمل والأوامر والنتائج الخام`}),`.`]}),`
`,n.jsxs(r.h3,{id:`نواة-rust`,children:[`نواة Rust`,n.jsx(r.a,{className:`header-link`,href:`#نواة-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`عملية نواة Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`ميكروثانية/استدعاء`}),n.jsx(r.th,{style:{textAlign:`right`},children:`نواة Rust عملية/ثانية`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.168`}),n.jsx(r.td,{style:{textAlign:`right`},children:`5,948,875`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`maximize`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.218`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4,578,961`})]})]})]}),`
`,n.jsxs(r.p,{children:[`الجهاز نفسه ومراجعة المصدر نفسها، مع بناء Rust مُحسَّن، وسبع جولات بعد الإحماء.
تستثني أزمنة نواة Rust العمل المتعلق بـ Hermes/JSI وحدود JS؛ والمدخلات عبارة عن
سلاسل نصية Rust/UTF-16 مُعدّة مسبقًا. وتحول الفروق في البيانات وحدود الواجهات البرمجية دون الادعاء بنسب تسريع
مباشرة مقارنةً بـ TS/JS الأصلية. وتشير العلامة † إلى نسبة أقصى جولة إلى أدناها > 1.5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`تفاصيل أحمال العمل والنتائج الخام`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};