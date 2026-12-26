import{n as e,t}from"./index-BdsAH8Df.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`مكتبة تكميلية لواجهة `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-segmenter`,children:n.jsx(r.code,{children:`Intl.Segmenter`})}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-segmenter`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-segmenter.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-segmenter`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`التوافق-مع-مواصفات-ecma-402`,children:[`التوافق مع مواصفات ECMA-402`,n.jsx(r.a,{className:`header-link`,href:`#التوافق-مع-مواصفات-ecma-402`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تُنفذ هذه الحزمة واجهة `,n.jsx(r.code,{children:`Intl.Segmenter`}),`. راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير المطابقة`}),` للاطلاع على التغطية المختبرة والقيود المعروفة.`]}),`
`,n.jsxs(r.p,{children:[`يتشارك تنفيذا Rust وTypeScript مصفوفة اختبارات مستقلة من ICU4C/ICU4J
لحدود UTF-16 وتصنيف الكلمات. ويشغّل Hermes كلا
التنفيذين في وضعي المصدر والشيفرة الثنائية، بما في ذلك `,n.jsx(r.code,{children:`containing()`}),` وفحوصات
خصائص السجلات. وقد يختلف التقسيم القائم على القواميس وكبح فواصل الجمل بعد الاختصارات
بين التنفيذين.`]}),`
`,n.jsxs(r.h3,{id:`تفاصيل-المواصفات`,children:[`تفاصيل المواصفات`,n.jsx(r.a,{className:`header-link`,href:`#تفاصيل-المواصفات`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`مقترح TC39`}),`: `,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-segmenter`,children:`Intl.Segmenter`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`المرحلة`}),`: المرحلة 4 (نهائية)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`المواصفة`}),`: `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#segmenter-objects`,children:`ECMA-402 Intl.Segmenter`})]}),`
`]}),`
`,n.jsxs(r.h3,{id:`-الميزات-المنفّذة`,children:[`✅ الميزات المنفّذة`,n.jsx(r.a,{className:`header-link`,href:`#-الميزات-المنفّذة`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`الدوال-الأساسية`,children:[`الدوال الأساسية`,n.jsx(r.a,{className:`header-link`,href:`#الدوال-الأساسية`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`segment(string)`})}),` - تُرجع كائن `,n.jsx(r.code,{children:`Segments`}),` قابل للتكرار للسلسلة النصية`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` - تُرجع الخيارات المحلولة`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`supportedLocalesOf(locales)`})}),` - تُرجع اللغات المحلية المدعومة`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`خيارات-مستوى-التقسيم-granularity`,children:[`خيارات مستوى التقسيم (Granularity)`,n.jsx(r.a,{className:`header-link`,href:`#خيارات-مستوى-التقسيم-granularity`,children:`#`})]}),`
`,n.jsx(r.p,{children:`جميع مستويات التقسيم الثلاثة مدعومة:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'grapheme'`})}),` - حدود عنقود الجرافيم (الأحرف كما يراها المستخدم)`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`يتعامل مع العلامات المركِّبة (combining marks) والرموز التعبيرية (emoji) وغيرها`}),`
`,n.jsx(r.li,{children:`مثال: "👨‍👩‍👧‍👦" يُعد جرافيماً واحداً`}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'word'`})}),` - حدود الكلمات مع تصنيف الكلمات/علامات الترقيم`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`يحدّد الكلمات والمسافات وعلامات الترقيم`}),`
`,n.jsxs(r.li,{children:[`يوفّر الخاصية `,n.jsx(r.code,{children:`isWordLike`})]}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'sentence'`})}),` - حدود الجمل`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`يتعامل مع الاختصارات والأرقام وعلامات الاقتباس`}),`
`,n.jsx(r.li,{children:`فواصل جمل مراعية للغة المحلية`}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`كائن-segments`,children:[`كائن Segments`,n.jsx(r.a,{className:`header-link`,href:`#كائن-segments`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يتميّز كائن `,n.jsx(r.code,{children:`Segments`}),` المُرجع من `,n.jsx(r.code,{children:`segment()`}),` بما يلي:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`قابل للتكرار (Iterable)`}),` - يمكن استخدامه مع حلقات `,n.jsx(r.code,{children:`for...of`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`containing(index)`})}),` - يجد المقطع الذي يحتوي على فهرس وحدة ترميز UTF-16 معيّن`]}),`
`]}),`
`,n.jsx(r.p,{children:`تحافظ سجلات المقاطع على نص UTF-16 الأصلي، بما في ذلك البدائل المنفردة (lone surrogates).`}),`
`,n.jsxs(r.h4,{id:`خصائص-كائن-segment`,children:[`خصائص كائن Segment`,n.jsx(r.a,{className:`header-link`,href:`#خصائص-كائن-segment`,children:`#`})]}),`
`,n.jsx(r.p,{children:`يملك كل مقطع الخصائص التالية:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`segment`})}),` - نص المقطع`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`index`})}),` - فهرس البداية في السلسلة النصية الأصلية`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`input`})}),` - السلسلة النصية المدخلة الأصلية`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`isWordLike`})}),` - (لمستوى الكلمات فقط) ما إذا كان المقطع كلمة أم لا`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`أمثلة-الاستخدام`,children:[`أمثلة الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#أمثلة-الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`الاستيراد-العام`,children:[`الاستيراد العام`,n.jsx(r.a,{className:`header-link`,href:`#الاستيراد-العام`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Grapheme segmentation (user-perceived characters)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` graphemeSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'grapheme'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` graphemes `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`graphemeSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello👋'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'H', index: 0, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'e', index: 1, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'l', index: 2, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'l', index: 3, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'o', index: 4, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: '👋', index: 5, input: 'Hello👋'}  // Emoji as one grapheme`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Word segmentation`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` wordSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'word'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` words `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`wordSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello, world!'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'Hello', index: 0, isWordLike: true},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: ',', index: 5, isWordLike: false},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: ' ', index: 6, isWordLike: false},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'world', index: 7, isWordLike: true},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: '!', index: 12, isWordLike: false}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Filter to only word-like segments`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` onlyWords `,n.jsx(r.span,{className:`token operator`,children:`=`}),` words`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`filter`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token parameter`,children:`s`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` s`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`isWordLike`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [{segment: 'Hello', ...}, {segment: 'world', ...}]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Sentence segmentation`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` sentenceSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'sentence'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` sentences `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token spread operator`,children:`...`}),`sentenceSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello! How are you? I am fine.'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'Hello! ', index: 0, input: '...'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'How are you? ', index: 7, input: '...'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'I am fine.', index: 20, input: '...'}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// containing() method - find segment at specific index`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` segments `,n.jsx(r.span,{className:`token operator`,children:`=`}),` wordSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello, world!'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`segments`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`containing`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`7`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// {segment: 'world', index: 7, isWordLike: true}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Locale-aware segmentation`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` thaiSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'th'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'word'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` thaiWords `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`thaiSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'สวัสดีครับ'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Correctly segments Thai text without spaces`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Complex emoji handling`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` emojiSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'grapheme'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` emojis `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`emojiSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'👨‍👩‍👧‍👦🏴󠁧󠁢󠁳󠁣󠁴󠁿'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: '👨‍👩‍👧‍👦', index: 0},  // Family emoji (ZWJ sequence)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', index: ...}   // Scotland flag`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`لا يتضمن الاستيراد العام تصريحات أنواع TypeScript.
لمشاريع TypeScript، نوصي باستخدام استيراد وحدات ES بدلاً من ذلك.`}),n.jsx(r.p,{children:`إذا اخترت استخدام الاستيراد العام، فلتجنب أخطاء الأنواع، يجب عليك تضمين ملفات تصريح الأنواع المقابلة (.d.ts) يدوياً في مشروعك.`})]}),`
`,n.jsxs(r.h4,{id:`وحدات-es`,children:[`وحدات ES`,n.jsx(r.a,{className:`header-link`,href:`#وحدات-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Segmenter`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Grapheme segmentation (user-perceived characters)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` graphemeSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Segmenter`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'grapheme'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` graphemes `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`graphemeSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello👋'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`حالات-الاستخدام`,children:[`حالات الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#حالات-الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`عدّ الأحرف`}),`: الحصول على عدد دقيق للأحرف بما في ذلك الرموز التعبيرية المركّبة`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`عدّ الكلمات`}),`: عدّ الكلمات عبر أنظمة الكتابة واللغات المختلفة`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`اقتطاع النص`}),`: اقتطاع النص بأمان عند حدود الجرافيم`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`تلوين الصيغة البرمجية`}),`: تقسيم الشيفرة إلى مقاطع كلمات`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`فهرسة البحث`}),`: تقسيم النص لأغراض البحث في النص الكامل`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`تحليل النص`}),`: تحليل بنية الجمل`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`التثبيت`,children:[`التثبيت`,n.jsx(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-segmenter
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-segmenter
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-segmenter
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`الميزات`,children:[`الميزات`,n.jsx(r.a,{className:`header-link`,href:`#الميزات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`كل ما ورد في `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-segmenter`,children:`مقترح intl-segmenter`})]}),`
`,n.jsxs(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`بسيط`,children:[`بسيط`,n.jsx(r.a,{className:`header-link`,href:`#بسيط`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`الاستيراد-الديناميكي-واكتشاف-القدرات`,children:[`الاستيراد الديناميكي واكتشاف القدرات`,n.jsx(r.a,{className:`header-link`,href:`#الاستيراد-الديناميكي-واكتشاف-القدرات`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`التكرار-واللغة-المحلية-الافتراضية`,children:[`التكرار واللغة المحلية الافتراضية`,n.jsx(r.a,{className:`header-link`,href:`#التكرار-واللغة-المحلية-الافتراضية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تُرجع `,n.jsx(r.code,{children:`segment()`}),` كائناً قابلاً للتكرار وإعادة الاستخدام يضم الدالة `,n.jsx(r.code,{children:`containing()`}),`. ويُنشئ كل استدعاء
لـ `,n.jsx(r.code,{children:`Symbol.iterator`}),` مكرّراً (iterator) مستقلاً. كما يُرجع المكرّر نفسه
من `,n.jsx(r.code,{children:`Symbol.iterator`}),` ويستأنف من موضعه الحالي. وتنتمي `,n.jsx(r.code,{children:`next()`}),` إلى
المكرّر، وليس إلى الكائن القابل للتكرار المُرجع من `,n.jsx(r.code,{children:`segment()`}),`.
اللغة المحلية الاحتياطية هي `,n.jsx(r.code,{children:`en`}),`، مدعومةً بقواعد التقسيم الجذرية.`]}),`
`,n.jsxs(r.p,{children:[`تحوّل `,n.jsx(r.code,{children:`containing(index)`}),` الفهرس إلى رقم وتقتطعه باتجاه الصفر.
تُطلق قيم BigInt خطأ `,n.jsx(r.code,{children:`TypeError`}),`، بما في ذلك كائنات BigInt المغلّفة والكائنات التي
تُحوَّل إلى BigInt. وتنتشر الأخطاء المُطلقة أثناء التحويل دون تغيير.`]}),`
`,n.jsx(r.p,{children:`تستخدم اللغات المحلية التي تفتقر إلى تخصيص CLDR خاص بها قواعد تقسيم Unicode الجذرية.
بينما تحتفظ اللغات المحلية الإقليمية بتخصيص لغتها، بما في ذلك كبح فواصل الجمل بعد الاختصارات.`}),`
`,n.jsxs(r.h2,{id:`امتداد-rust-لمحرّك-hermes`,children:[`امتداد Rust لمحرّك Hermes`,n.jsx(r.a,{className:`header-link`,href:`#امتداد-rust-لمحرّك-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يستخدم المنفذ التجريبي بلغة Rust نماذج الجرافيم والكلمات والجمل من ICU4X. ثبّت
هدف SDK `,n.jsx(r.code,{children:`:segmenter`}),` بعد التقييس، باتباع
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`دليل حزمة SDK الأصلية`}),`. وسجّل
`,n.jsx(r.code,{children:`js/36-IntlSegmenter.js`}),` لإعداد امتداد Hermes المُصرَّف مسبقاً. وتتضمن حزمة SDK
ترويسات عامة ومصدر المهايئ (adapter) وبيانات ICU المُصرَّفة ومثال مستهلك محدّد الأنواع.
كما يغطي `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`دليل SDK`}),` أرشيفات سطح المكتب وAndroid.`]}),`
`,n.jsxs(r.p,{children:[`تتعرّف نماذج القواميس وLSTM في ICU على كلمات أنظمة الكتابة المعقدة. وتبقى مدخلات UTF-16 الأصلية
والفهارس دقيقة؛ وتتقدم المؤشرات بشكل مستقل. وتقتطع `,n.jsx(r.code,{children:`containing`}),` القيمة
قبل فحوصات الحدود، لذا يختار `,n.jsx(r.code,{children:`-0.5`}),` الفهرس صفر؛ بينما يُطلق BigInt خطأ `,n.jsx(r.code,{children:`TypeError`}),`.`]}),`
`,n.jsx(r.p,{children:`تعتمد حدود الكلمات والجمل وحالة كون المقطع شبيهاً بكلمة على التنفيذ.
ومقارنةً بـ TS، تجمع ICU كلمات القاموس، وتطبّق ملفات تعريف مختلفة للاختصارات،
وتستبعد العلامات المنفصلة والرموز التعبيرية من المقاطع الشبيهة بالكلمات. وتقارن الاختبارات بشكل متقاطع بين ICU4C/J/X وكلا التنفيذين ومجموعات Unicode 17 الكاملة
للجرافيم والكلمات والجمل.
ويحتفظ Segmenter بالبيانات الثابتة، بما يتطابق مع نموذج التحميل الخاص بالحزمة الحالية.`}),`
`,n.jsxs(r.h2,{id:`الأداء-المقاس`,children:[`الأداء المقاس`,n.jsx(r.a,{className:`header-link`,href:`#الأداء-المقاس`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-وjavascript-الأصلية`,children:[`TypeScript وJavaScript الأصلية`,n.jsx(r.a,{className:`header-link`,href:`#typescript-وjavascript-الأصلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`قيس في 2026-10-31 على جهاز Apple M4 Max بنظام macOS arm64 وNode 24.14.0 / ICU 78.2؛ المصدر `,n.jsx(r.code,{children:`56d15e997`}),`. الوسيط لسبع جولات بعد الإحماء.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`العملية`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS مع جميع المساعدات عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS الأصلية عملية/ث`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`iterate grapheme`}),n.jsx(r.td,{style:{textAlign:`right`},children:`124,953`}),n.jsx(r.td,{style:{textAlign:`right`},children:`125,293`}),n.jsx(r.td,{style:{textAlign:`right`},children:`408,686`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`containing grapheme`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,249,213†`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,012,022†`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,690,622†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`iterate word`}),n.jsx(r.td,{style:{textAlign:`right`},children:`83,901`}),n.jsx(r.td,{style:{textAlign:`right`},children:`80,581`}),n.jsx(r.td,{style:{textAlign:`right`},children:`415,554†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`containing word`}),n.jsx(r.td,{style:{textAlign:`right`},children:`462,305`}),n.jsx(r.td,{style:{textAlign:`right`},children:`451,576`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,123,222†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`iterate sentence`}),n.jsx(r.td,{style:{textAlign:`right`},children:`49,657`}),n.jsx(r.td,{style:{textAlign:`right`},children:`50,576`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,085,707†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`containing sentence`}),n.jsx(r.td,{style:{textAlign:`right`},children:`99,709`}),n.jsx(r.td,{style:{textAlign:`right`},children:`100,245`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,950,412†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`11,380`}),n.jsx(r.td,{style:{textAlign:`right`},children:`11,391`}),n.jsx(r.td,{style:{textAlign:`right`},children:`221,330`})]})]})]}),`
`,n.jsxs(r.p,{children:[`تستخدم TS مساعدات Intl من المضيف؛ بينما تثبّت TS مع جميع المساعدات كافة واجهات برمجة FormatJS Intl.
يُستبعد تحميل الوحدات وتسجيل البيانات. وتشمل صفوف الإنشاء
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. هذه اختبارات أداء دقيقة على سطح المكتب؛ وقد تختلف بيانات اللغات المحلية
الأصلية. تشير العلامة † إلى الصفوف ذات التباين العالي (نسبة الأعلى/الأدنى للجولة > 1.5). راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`أحمال العمل والأوامر والنتائج الخام`}),`.`]}),`
`,n.jsxs(r.h3,{id:`نواة-rust`,children:[`نواة Rust`,n.jsx(r.a,{className:`header-link`,href:`#نواة-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`عملية نواة Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`ميكروثانية/استدعاء`}),n.jsx(r.th,{style:{textAlign:`right`},children:`نواة Rust عملية/ث`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`iterate grapheme`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.603`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,659,686`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`containing grapheme`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.547`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,828,818`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`iterate word`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.669`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,493,850`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`containing word`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.643`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,556,216`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`iterate sentence`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.222`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4,503,509`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`containing sentence`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.216`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4,622,556`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.749`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,335,186`})]})]})]}),`
`,n.jsxs(r.p,{children:[`الجهاز ومراجعة المصدر نفسهما، مع بناء Rust محسّن، وسبع جولات بعد الإحماء.
تستبعد توقيتات نواة Rust تكلفة Hermes/JSI وحدود JS؛ والمدخلات عبارة عن سلاسل
Rust/UTF-16 مُعدّة مسبقاً. وتمنع اختلافات البيانات وحدود واجهات البرمجة تقديم ادعاءات تسريع مباشرة
مقابل TS/JS الأصلية. تشير العلامة † إلى نسبة أعلى/أدنى للجولة > 1.5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`تفاصيل أحمال العمل والنتائج الخام`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};