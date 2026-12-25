import{n as e,t}from"./index-VwdlCgs2.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`بينما يساعدك دليل `,n.jsx(r.a,{href:`/docs/getting-started/installation`,children:`التثبيت`}),` على البدء، يمنحك هذا الدليل نظرة عامة على الشكل الذي قد يبدو عليه سير عمل الترجمة اليومي لديك.`]}),`
`,n.jsx(r.p,{children:`يوجد نوعان من أدوات وخدمات الترجمة:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`أدوات تعمل محلياً على جهاز الحاسوب الخاص بك، تماماً مثل بيئة التطوير المتكاملة (IDE).`}),`
`,n.jsx(r.li,{children:`خدمات ترجمة سحابية تتطلب رفع ملفات الترجمة الخاصة بك. وتحتاج هذه الخدمات إلى مسار ترجمة بسير عمل معقد.`}),`
`]}),`
`,n.jsx(r.p,{children:`سيمنحك هذا الدليل فكرة واضحة عن كيفية العمل مع كلا النوعين من الأدوات.`}),`
`,n.jsxs(r.h2,{id:`سير-عمل-تطبيق-بسيط-باستخدام-أداة-ترجمة-محلية`,children:[`سير عمل تطبيق بسيط باستخدام أداة ترجمة محلية`,n.jsx(r.a,{className:`header-link`,href:`#سير-عمل-تطبيق-بسيط-باستخدام-أداة-ترجمة-محلية`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`projectRoot
`}),n.jsx(r.span,{className:`code-line`,children:`|-- src
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- App.js
`}),n.jsx(r.span,{className:`code-line`,children:`|-- extracted
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- en.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- lang
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- de.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- package.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,n.jsxs(r.p,{children:[`تُحفظ ملفات الترجمة المستخرجة في المجلد `,n.jsx(r.code,{children:`extracted`}),` لأن لها بنية داخلية مختلفة (على سبيل المثال، تحتوي على معلومات إضافية مثل التعليقات). أما ملفات الترجمة الناتجة أثناء عملية الترجمة فتُخزَّن في المجلد `,n.jsx(r.code,{children:`lang`}),`.`]}),`
`,n.jsxs(r.h3,{id:`سير-العمل`,children:[`سير العمل`,n.jsx(r.a,{className:`header-link`,href:`#سير-العمل`,children:`#`})]}),`
`,n.jsx(r.p,{children:`يبدو سير العمل على النحو التالي:`}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/simple-workflow.svg`,alt:`مسار الترجمة`})}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`الاستخراج`}),`: تجمع هذه الخطوة جميع نصوص `,n.jsx(r.code,{children:`defaultMessage`}),` من تطبيقك في ملف JSON واحد إلى جانب `,n.jsx(r.code,{children:`description`}),` لتصبح جاهزة للترجمة.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`التحرير`}),`: حرّر الترجمات واحفظ الملف عند الانتهاء.`]}),`
`,n.jsx(r.li,{children:`تظهر التغييرات فوراً في عملية البناء الخاصة بك.`}),`
`]}),`
`,n.jsxs(r.h2,{id:`سير-عمل-تطبيق-معقد-باستخدام-خدمة-ترجمة-سحابية`,children:[`سير عمل تطبيق معقد باستخدام خدمة ترجمة سحابية`,n.jsx(r.a,{className:`header-link`,href:`#سير-عمل-تطبيق-معقد-باستخدام-خدمة-ترجمة-سحابية`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`بنية-المشروع`,children:[`بنية المشروع`,n.jsx(r.a,{className:`header-link`,href:`#بنية-المشروع`,children:`#`})]}),`
`,n.jsx(r.p,{children:`يمكن لمشروع بسيط مهيأ للتدويل (i18n) أن يتبع البنية التالية:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`projectRoot
`}),n.jsx(r.span,{className:`code-line`,children:`|-- src
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- App.js
`}),n.jsx(r.span,{className:`code-line`,children:`|-- lang
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- en-US.json
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- package.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,n.jsxs(r.p,{children:[`حيث يضم المجلد `,n.jsx(r.code,{children:`lang`}),` ملف النصوص المجمَّعة من تطبيقك. ويمكن للتكامل مع مزود ترجمة خارجي قراءة ملف `,n.jsx(r.code,{children:`en-US.json`}),` وإنتاج ملف `,n.jsx(r.code,{children:`fr.json`}),` أو ملفات اللغات الأخرى وفقاً لذلك.`]}),`
`,n.jsxs(r.h3,{id:`مسار-الترجمة`,children:[`مسار الترجمة`,n.jsx(r.a,{className:`header-link`,href:`#مسار-الترجمة`,children:`#`})]}),`
`,n.jsx(r.p,{children:`يبدو مسار الترجمة العام مشابهاً لما يلي:`}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/workflow.svg`,alt:`مسار الترجمة`})}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`الاستخراج`}),`: تجمع هذه الخطوة جميع نصوص `,n.jsx(r.code,{children:`defaultMessage`}),` من تطبيقك في ملف JSON واحد إلى جانب `,n.jsx(r.code,{children:`description`}),` لتصبح جاهزة للترجمة.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`رفع الرسائل`}),`: ترفع هذه الخطوة ملف JSON إلى مزود الترجمة الخاص بك.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`تنزيل الترجمات`}),`: تقوم هذه الخطوة إما بالاستعلام الدوري من مزود الترجمة أو بالربط معه لتنزيل الرسائل المترجمة لمجموعة اللغات التي قمت بإعدادها.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`الاعتماد (Commit)`}),`: تعيد هذه الخطوة حفظ الرسائل المترجمة في قاعدة الشيفرة البرمجية.`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`أين-يأتي-دور-formatjs`,children:[`أين يأتي دور formatjs`,n.jsx(r.a,{className:`header-link`,href:`#أين-يأتي-دور-formatjs`,children:`#`})]}),`
`,n.jsx(r.p,{children:`لا يتمثل هدف هذا المشروع في تقديم حل لمسار الترجمة بالكامل، بل التركيز على تجربة المطورين من خلال الأدوات وأفضل الممارسات حتى يكون المطورون على دراية بمتطلبات التدويل (i18n). ويشمل ذلك:`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`تعريف رسائل مهيأة للتدويل (i18n)`}),`
`,n.jsx(r.li,{children:`أداة فحص (Linter) تفرض الالتزام بهذه الرسائل`}),`
`,n.jsx(r.li,{children:`أداة سطر أوامر (CLI) للاستخراج والترجمة البرمجية (التصريف)`}),`
`,n.jsx(r.li,{children:`مكتبات توافق (Polyfills) لتوفير بيئات تشغيل i18n مستقرة`}),`
`,n.jsx(r.li,{children:`إضافة لحازم الوحدات (Bundler plugin) لتصريف TypeScript/JavaScript`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};