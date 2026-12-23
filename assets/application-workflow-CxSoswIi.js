import{n as e,t}from"./index-CAI406yJ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`بينما يساعدك دليل `,(0,n.jsx)(r.a,{href:`/docs/getting-started/installation`,children:`التثبيت`}),` على البدء، يمنحك هذا الدليل نظرة عامة على الشكل الذي قد يبدو عليه سير عمل الترجمة اليومي لديك.`]}),`
`,(0,n.jsx)(r.p,{children:`يوجد نوعان من أدوات وخدمات الترجمة:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`أدوات تعمل محلياً على جهاز الحاسوب الخاص بك، تماماً مثل بيئة التطوير المتكاملة (IDE).`}),`
`,(0,n.jsx)(r.li,{children:`خدمات ترجمة سحابية تتطلب رفع ملفات الترجمة الخاصة بك. وتحتاج هذه الخدمات إلى مسار ترجمة بسير عمل معقد.`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`سيمنحك هذا الدليل فكرة واضحة عن كيفية العمل مع كلا النوعين من الأدوات.`}),`
`,(0,n.jsxs)(r.h2,{id:`سير-عمل-تطبيق-بسيط-باستخدام-أداة-ترجمة-محلية`,children:[`سير عمل تطبيق بسيط باستخدام أداة ترجمة محلية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#سير-عمل-تطبيق-بسيط-باستخدام-أداة-ترجمة-محلية`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`projectRoot
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- src
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- App.js
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- extracted
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- en.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- lang
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- de.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- package.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`تُحفظ ملفات الترجمة المستخرجة في المجلد `,(0,n.jsx)(r.code,{children:`extracted`}),` لأن لها بنية داخلية مختلفة (على سبيل المثال، تحتوي على معلومات إضافية مثل التعليقات). أما ملفات الترجمة الناتجة أثناء عملية الترجمة فتُخزَّن في المجلد `,(0,n.jsx)(r.code,{children:`lang`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`سير-العمل`,children:[`سير العمل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#سير-العمل`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`يبدو سير العمل على النحو التالي:`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/simple-workflow.svg`,alt:`مسار الترجمة`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`الاستخراج`}),`: تجمع هذه الخطوة جميع نصوص `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` من تطبيقك في ملف JSON واحد إلى جانب `,(0,n.jsx)(r.code,{children:`description`}),` لتصبح جاهزة للترجمة.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`التحرير`}),`: حرّر الترجمات واحفظ الملف عند الانتهاء.`]}),`
`,(0,n.jsx)(r.li,{children:`تظهر التغييرات فوراً في عملية البناء الخاصة بك.`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`سير-عمل-تطبيق-معقد-باستخدام-خدمة-ترجمة-سحابية`,children:[`سير عمل تطبيق معقد باستخدام خدمة ترجمة سحابية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#سير-عمل-تطبيق-معقد-باستخدام-خدمة-ترجمة-سحابية`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`بنية-المشروع`,children:[`بنية المشروع`,(0,n.jsx)(r.a,{className:`header-link`,href:`#بنية-المشروع`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`يمكن لمشروع بسيط مهيأ للتدويل (i18n) أن يتبع البنية التالية:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`projectRoot
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- src
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- App.js
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- lang
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- en-US.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- package.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`حيث يضم المجلد `,(0,n.jsx)(r.code,{children:`lang`}),` ملف النصوص المجمَّعة من تطبيقك. ويمكن للتكامل مع مزود ترجمة خارجي قراءة ملف `,(0,n.jsx)(r.code,{children:`en-US.json`}),` وإنتاج ملف `,(0,n.jsx)(r.code,{children:`fr.json`}),` أو ملفات اللغات الأخرى وفقاً لذلك.`]}),`
`,(0,n.jsxs)(r.h3,{id:`مسار-الترجمة`,children:[`مسار الترجمة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#مسار-الترجمة`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`يبدو مسار الترجمة العام مشابهاً لما يلي:`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/workflow.svg`,alt:`مسار الترجمة`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`الاستخراج`}),`: تجمع هذه الخطوة جميع نصوص `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` من تطبيقك في ملف JSON واحد إلى جانب `,(0,n.jsx)(r.code,{children:`description`}),` لتصبح جاهزة للترجمة.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`رفع الرسائل`}),`: ترفع هذه الخطوة ملف JSON إلى مزود الترجمة الخاص بك.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`تنزيل الترجمات`}),`: تقوم هذه الخطوة إما بالاستعلام الدوري من مزود الترجمة أو بالربط معه لتنزيل الرسائل المترجمة لمجموعة اللغات التي قمت بإعدادها.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`الاعتماد (Commit)`}),`: تعيد هذه الخطوة حفظ الرسائل المترجمة في قاعدة الشيفرة البرمجية.`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`أين-يأتي-دور-formatjs`,children:[`أين يأتي دور formatjs`,(0,n.jsx)(r.a,{className:`header-link`,href:`#أين-يأتي-دور-formatjs`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`لا يتمثل هدف هذا المشروع في تقديم حل لمسار الترجمة بالكامل، بل التركيز على تجربة المطورين من خلال الأدوات وأفضل الممارسات حتى يكون المطورون على دراية بمتطلبات التدويل (i18n). ويشمل ذلك:`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`تعريف رسائل مهيأة للتدويل (i18n)`}),`
`,(0,n.jsx)(r.li,{children:`أداة فحص (Linter) تفرض الالتزام بهذه الرسائل`}),`
`,(0,n.jsx)(r.li,{children:`أداة سطر أوامر (CLI) للاستخراج والترجمة البرمجية (التصريف)`}),`
`,(0,n.jsx)(r.li,{children:`مكتبات توافق (Polyfills) لتوفير بيئات تشغيل i18n مستقرة`}),`
`,(0,n.jsx)(r.li,{children:`إضافة لحازم الوحدات (Bundler plugin) لتصريف TypeScript/JavaScript`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};