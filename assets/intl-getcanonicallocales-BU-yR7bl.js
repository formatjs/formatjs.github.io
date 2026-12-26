import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`مكتبة تكميلية/مساعدة (polyfill/ponyfill) لواجهة `,n.jsx(r.code,{children:`Intl.getCanonicalLocales`}),` مختبرة عبر `,n.jsx(r.a,{href:`https://github.com/tc39/test262`,children:`مجموعة اختبارات مطابقة ECMAScript الرسمية`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-getcanonicallocales`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-getcanonicallocales.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-getcanonicallocales`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`التثبيت`,children:[`التثبيت`,n.jsx(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-getcanonicallocales
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-getcanonicallocales
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-getcanonicallocales
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تقرأ قوائم اللغات المحلية الشبيهة بالمصفوفات الخاصية `,n.jsx(r.code,{children:`length`}),` وتحوّلها مرة واحدة. وتستخدم مدخلات الكائنات غير التابعة لـ Locale
تلميح التحويل إلى سلسلة نصية، بما في ذلك كائنات المضيف بنمط `,n.jsx(r.code,{children:`document.all`}),`. وتُطلق أطوال BigInt أو
Symbol خطأ `,n.jsx(r.code,{children:`TypeError`}),`؛ بينما تُنتج القيم NaN والأطوال السالبة قائمة فارغة.`]}),`
`,n.jsxs(r.h3,{id:`عبر-polyfill-fastlyio`,children:[`عبر polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#عبر-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يمكنك استخدام `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`منشئ الروابط polyfill-fastly.io`}),` لإنشاء وسم script للمكتبة التكميلية لـ `,n.jsx(r.code,{children:`Intl.getCanonicalLocales`}),`. على سبيل المثال:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`<!-- Polyfill Intl.getCanonicalLocales & its dependencies -->`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.getCanonicalLocales`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`بسيط`,children:[`بسيط`,n.jsx(r.a,{className:`header-link`,href:`#بسيط`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`الاستيراد-الديناميكي-واكتشاف-القدرات`,children:[`الاستيراد الديناميكي واكتشاف القدرات`,n.jsx(r.a,{className:`header-link`,href:`#الاستيراد-الديناميكي-واكتشاف-القدرات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تكتشف الدالة `,n.jsx(r.code,{children:`shouldPolyfill()`}),` التنفيذات المفقودة وأخطاء التقييس
المعروفة. ويستبدل التثبيت العادي التنفيذات التي تزيل `,n.jsx(r.code,{children:`yes`}),` من
المفاتيح غير ذات الصلة (`,n.jsx(r.code,{children:`en-u-aa-yes`}),`) أو تفشل في تقييس الأسماء المستعارة المنطقية
(`,n.jsx(r.code,{children:`en-u-kn-yes`}),` إلى `,n.jsx(r.code,{children:`en-u-kn`}),`).`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Alternatively, force the polyfill regardless of support`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`حزمة-hermes-sdk-الأصلية`,children:[`حزمة Hermes SDK الأصلية`,n.jsx(r.a,{className:`header-link`,href:`#حزمة-hermes-sdk-الأصلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يمكن لمضمّني Hermes استخدام التنفيذ المدعوم بـ Rust عبر JSI.
يغطي دليل `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes Intl SDK`}),` أرشيفات سطح المكتب/Android
المبنية مسبقاً، والتثبيت باستدعاء واحد، وبيانات اللغات المحلية المُصرَّفة. كما يظل بإمكان المستهلكين الفرديين
استدعاء `,n.jsx(r.code,{children:`formatjs::installCanonicalLocales(runtime)`}),`.`]}),`
`,n.jsxs(r.h2,{id:`الاختبارات`,children:[`الاختبارات`,n.jsx(r.a,{className:`header-link`,href:`#الاختبارات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يشغّل هدف Bazel `,n.jsx(r.code,{children:`:test262`}),` مجموعة الاختبارات الأصلية (upstream) مقابل خط أساس مراجَع للأخطاء. ولا يعني نجاح فحص خط الأساس اجتياز كل اختبار. راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير المطابقة`}),`؛ وشغّل `,n.jsx(r.code,{children:`bazel test //packages/intl-getcanonicallocales:test262-strict`}),` لاشتراط عدم وجود أي إخفاقات.`]}),`
`,n.jsxs(r.h2,{id:`تحويل-قوائم-اللغات-المحلية`,children:[`تحويل قوائم اللغات المحلية`,n.jsx(r.a,{className:`header-link`,href:`#تحويل-قوائم-اللغات-المحلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ترفض الدالة `,n.jsx(r.code,{children:`getCanonicalLocales`}),` القيمة `,n.jsx(r.code,{children:`null`}),`، وتحوّل الأطوال الشبيهة بالمصفوفات مرة واحدة باستخدام
`,n.jsx(r.code,{children:`ToLength`}),`، وتقبل مدخلات الكائنات القابلة للتحويل إلى سلاسل نصية. وتستخدم قيم Locale الأصلية
والقيم الصادرة عن المكتبة التكميلية المثبّتة لـ Locale وسم اللغة المحلية الجوهري الخاص بها،
متجاهلةً خصائص النسخة التي تم تجاوزها. يتم ربط قارئات العلامات (Brand readers) أثناء
تهيئة الحزمة، بما في ذلك عبر نسخ FormatJS المجمّعة بشكل منفصل.
ولا يؤدي استبدال `,n.jsx(r.code,{children:`Intl.Locale`}),` أو دوال نموذجها الأولي (prototype) لاحقاً إلى تغيير
فحوصات العلامات هذه. وتُعامل الكائنات التي تكتفي بعرض `,n.jsx(r.code,{children:`language`}),`
و`,n.jsx(r.code,{children:`baseName`}),` كمدخلات عادية شبيهة بالمصفوفات.`]}),`
`,n.jsx(r.p,{children:`يتم توحيد حالة أحرف معرّف اللغة المحلية قبل البحث عن الأسماء المستعارة في CLDR، بما في ذلك
الوسوم الفرعية للغة ونظام الكتابة والمنطقة والمتغير.`}),`
`,n.jsxs(r.p,{children:[`تستخدم امتدادات Unicode والامتدادات المحوّلة أسماء BCP 47 المستعارة من CLDR. وتقبل الامتدادات
المحوّلة لغة أو حقولاً أو كليهما، وتحتفظ بقيم الحقول `,n.jsx(r.code,{children:`true`}),`.`]}),`
`,n.jsxs(r.p,{children:[`تحلّ مفاتيح Unicode `,n.jsx(r.code,{children:`rg`}),` و`,n.jsx(r.code,{children:`sd`}),` الأسماء المستعارة للتقسيمات الفرعية في CLDR. وتتلقى استبدالات
الأقاليم اللاحقة المطلوبة `,n.jsx(r.code,{children:`zzzz`}),`؛ وفي حالة وجود استبدالات متعددة يُستخدم الأول منها.`]}),`
`,n.jsx(r.p,{children:`تزيل الأسماء المستعارة المركّبة في CLDR الوسوم الفرعية المطابقة، وتحافظ على الحقول غير ذات الصلة،
وتطبّق القاعدة الأكثر تحديداً أولاً، بما في ذلك المتغيرات المستقلة عن اللغة.`}),`
`,n.jsxs(r.p,{children:[`يُنشئ التقييس عناصر القائمة مباشرةً دون استدعاء دالة `,n.jsx(r.code,{children:`Array.prototype.push`}),`
التي تم تجاوزها، بما في ذلك أثناء تحليل الامتدادات وإصدارها.`]}),`
`,n.jsx(r.p,{children:`يتحقق تحليل اللغات المحلية من الوسوم الفرعية لـ ASCII مباشرةً ويحافظ على الخصائص الساكنة القديمة لـ RegExp.
ولا تكون مطابقة الأحرف المفردة للامتدادات حساسة لحالة الأحرف، بما في ذلك اكتشاف التكرارات.`}),`
`,n.jsxs(r.p,{children:[`تبقى تسلسلات الاستخدام الخاص في النهاية عند فرز الامتدادات الأخرى. فعلى سبيل المثال،
تصبح `,n.jsx(r.code,{children:`en-z-foo-u-kn-x-private`}),` بالشكل `,n.jsx(r.code,{children:`en-u-kn-z-foo-x-private`}),`؛ وتبقى حمولات
الاستخدام الخاص دون تغيير باستثناء حالة الأحرف.`]}),`
`,n.jsxs(r.h2,{id:`الأداء-المقاس`,children:[`الأداء المقاس`,n.jsx(r.a,{className:`header-link`,href:`#الأداء-المقاس`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-وjavascript-الأصلية`,children:[`TypeScript وJavaScript الأصلية`,n.jsx(r.a,{className:`header-link`,href:`#typescript-وjavascript-الأصلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`قيس في 2026-10-31 على جهاز Apple M4 Max بنظام macOS arm64 وNode 24.14.0 / ICU 78.2؛ المصدر `,n.jsx(r.code,{children:`56d15e997`}),`. الوسيط لسبع جولات بعد الإحماء.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`العملية`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS مع جميع المساعدات عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS الأصلية عملية/ث`})]})}),n.jsx(r.tbody,{children:n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`aliases + deduplication`}),n.jsx(r.td,{style:{textAlign:`right`},children:`49,249`}),n.jsx(r.td,{style:{textAlign:`right`},children:`49,423`}),n.jsx(r.td,{style:{textAlign:`right`},children:`200,113`})]})})]}),`
`,n.jsxs(r.p,{children:[`تستخدم TS مساعدات Intl من المضيف؛ بينما تثبّت TS مع جميع المساعدات كافة واجهات برمجة FormatJS Intl.
يُستبعد تحميل الوحدات وتسجيل البيانات. وتشمل صفوف الإنشاء
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. هذه اختبارات أداء دقيقة على سطح المكتب؛ وقد تختلف بيانات اللغات المحلية
الأصلية. تشير العلامة † إلى الصفوف ذات التباين العالي (نسبة الأعلى/الأدنى للجولة > 1.5). راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`أحمال العمل والأوامر والنتائج الخام`}),`.`]}),`
`,n.jsxs(r.h3,{id:`نواة-rust`,children:[`نواة Rust`,n.jsx(r.a,{className:`header-link`,href:`#نواة-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`عملية نواة Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`ميكروثانية/استدعاء`}),n.jsx(r.th,{style:{textAlign:`right`},children:`نواة Rust عملية/ث`})]})}),n.jsx(r.tbody,{children:n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`aliases`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.758`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,319,086`})]})})]}),`
`,n.jsxs(r.p,{children:[`الجهاز ومراجعة المصدر نفسهما، مع بناء Rust محسّن، وسبع جولات بعد الإحماء.
تستبعد توقيتات نواة Rust تكلفة Hermes/JSI وحدود JS؛ والمدخلات عبارة عن سلاسل
Rust/UTF-16 مُعدّة مسبقاً. وتمنع اختلافات البيانات وحدود واجهات البرمجة تقديم ادعاءات تسريع مباشرة
مقابل TS/JS الأصلية. تشير العلامة † إلى نسبة أعلى/أدنى للجولة > 1.5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`تفاصيل أحمال العمل والنتائج الخام`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};