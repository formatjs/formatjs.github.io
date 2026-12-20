import{n as e,t}from"./index-DbjOd8na.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`من أهدافنا تمكين المطورين من الوصول إلى أحدث واجهات ECMA-402 Intl البرمجية. ولهذا توفر مجموعة FormatJS أيضًا عدة مكتبات تكميلية عالية الجودة، مختبَرة بالكامل باستخدام `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`مجموعة اختبارات التوافق الرسمية لـ ECMAScript`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`تتضمن قائمتنا الحالية من المكتبات التكميلية:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/temporal`,children:`Temporal`}),` للتواريخ والأوقات والتقاويم والمناطق الزمنية`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`Intl.RelativeTimeFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Intl.ListFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Intl.DisplayNames`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`}),` (ES2020)`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-collator`,children:`Intl.Collator`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-localematcher`,children:`Intl.LocaleMatcher`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`}),` (ES2020)`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-segmenter`,children:`Intl.Segmenter`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`Intl.DurationFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-supportedvaluesof`,children:`Intl.supportedValuesOf`})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/polyfills.svg`,alt:`التسلسل الهرمي للمكتبات التكميلية`})}),`
`,(0,n.jsxs)(r.h1,{id:`بيانات-اللغات-المحلية`,children:[`بيانات اللغات المحلية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#بيانات-اللغات-المحلية`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تستخدم بيانات المكتبات التكميلية `,(0,n.jsx)(r.a,{href:`https://cldr.unicode.org/downloads/cldr-49`,children:`CLDR 49`}),`.
توفر DateTimeFormat وNumberFormat وDisplayNames وListFormat وRelativeTimeFormat
657 ملفًا لبيانات اللغات المحلية. ومقارنةً بـ CLDR 48.2، أُضيفت خمس لغات محلية
وأُزيلت 114 لغة في المصدر الأصلي؛ لذا لم يعد استيراد اللغات المحلية المُزالة مثل `,(0,n.jsx)(r.code,{children:`locale-data/aa`}),`
متاحًا. تحقّق من ملفات بيانات اللغات المحلية المتاحة عند الترقية.
وقد تتغير أيضًا الأسماء المترجمة وأنماط التنسيق مع إصدارات CLDR.`]}),`
`,(0,n.jsx)(r.p,{children:`تسجّل سكربتات اللغات المحلية بياناتها فورًا إذا كانت المكتبة التكميلية مثبَّتة، أو تضعها
في قائمة انتظار حتى يتم التثبيت. ويتضمن كل سكربت حمولته مرة واحدة فقط ويُبقي المتغيرات
المؤقتة ضمن نطاقها، لذا يمكن تحميل عدة سكربتات للغات المحلية معًا.`}),`
`,(0,n.jsxs)(r.h1,{id:`المدخلات-الرقمية`,children:[`المدخلات الرقمية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#المدخلات-الرقمية`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`تستخدم DateTimeFormat وRelativeTimeFormat وحقول المدة والخيارات الرقمية
تحويل Number الخاص بـ ECMAScript، وترفض مدخلات BigInt. أما قيم التنسيق في NumberFormat
وPluralRules فتدعم BigInt عبر آلية التحويل المستقلة الخاصة بها
إلى قيمة رياضية.`}),`
`,(0,n.jsxs)(r.h1,{id:`التكامل-مع-polyfill-fastlyio`,children:[`التكامل مع polyfill-fastly.io`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التكامل-مع-polyfill-fastlyio`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`لحالات الاستخدام الأساسية، نوصي باستخدام `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io`}),` أو `,(0,n.jsx)(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),` لإنشاء حزمة المكتبات التكميلية، لأنها تحسم الاعتماديات المذكورة أعلاه تلقائيًا نيابةً عنك.`]}),`
`,(0,n.jsxs)(r.h2,{id:`اختبارات-التوافق`,children:[`اختبارات التوافق`,(0,n.jsx)(r.a,{className:`header-link`,href:`#اختبارات-التوافق`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`يشغّل المستودع Test262 مع تثبيت كل مكتبة تكميلية على حدة،
ومع تثبيت المكتبات الاثنتي عشرة جميعها معًا. وتغطي الاختبارات المجمَّعة التفاعلات التي قد يُحيلها
الاختبار المعزول إلى تطبيقات Intl الأصلية.`}),`
`,(0,n.jsxs)(r.p,{children:[`شغّل `,(0,n.jsx)(r.code,{children:`bazel test //tools/test262:combined`}),` لتنفيذ بوابات اختبارات الانحدار المجمَّعة.
إن خط الأساس المُراجَع للإخفاقات لا يعني توافقًا كاملًا؛ استخدم الهدف
`,(0,n.jsx)(r.code,{children:`test262-strict`}),` الخاص بالحزمة أو `,(0,n.jsx)(r.code,{children:`//tools/test262:combined-<polyfill>-strict`}),` لإجراء
فحص بلا أي إخفاقات. وتُتابَع الأعداد والإخفاقات المتبقية في
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:(0,n.jsx)(r.code,{children:`knowledge-base/014-test262-conformance.md`})}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`تستخدم المجموعات المجمَّعة أربعة عمّال لإطار الاختبار مع حجوزات مطابقة من وحدة المعالجة المركزية. ويُبقي هذا
تنفيذ المجموعة الكاملة ضمن الحدود الزمنية لـ CI، مع الحفاظ على عزل العمليات لكل اختبار
وعلى مجموعة الاختبارات المختارة بالكامل.`}),`
`,(0,n.jsx)(r.p,{children:`تحمّل مقدمات Test262 ملفات بيانات اللغات المحلية المشتركة الخاصة ببيانات اللغات الوصفية في المصدر الأصلي،
بما في ذلك الاعتماديات المستخدمة عند تثبيت جميع المكتبات التكميلية معًا.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};