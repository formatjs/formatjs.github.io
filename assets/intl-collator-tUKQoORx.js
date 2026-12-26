import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`مكتبة تكميلية/مساعدة (polyfill/ponyfill) لواجهة `,n.jsx(r.code,{children:`Intl.Collator`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-collator`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-collator.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-collator`,alt:`size`})]}),`
`,n.jsxs(r.p,{children:[`توفر `,n.jsx(r.code,{children:`Intl.Collator`}),` مقارنة سلاسل نصية مراعية للغة المحلية لأغراض الفرز
والبحث. وتنفذ المكتبة التكميلية لـ FormatJS واجهة برمجة ECMA-402 وتستخدم
خوارزمية الترتيب في Unicode (UCA) المولّدة وبيانات ترتيب CLDR لإجراء
المقارنة في وقت التشغيل.`]}),`
`,n.jsxs(r.h2,{id:`التثبيت`,children:[`التثبيت`,n.jsx(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-collator
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-collator
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-collator
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`المكتبة-التكميلية-العامة`,children:[`المكتبة التكميلية العامة`,n.jsx(r.a,{className:`header-link`,href:`#المكتبة-التكميلية-العامة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تحافظ نقطة الدخول الشرطية على واجهة `,n.jsx(r.code,{children:`Intl.Collator`}),` القابلة للاستدعاء لدى المضيف.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-collator/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` collator `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`Collator`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'sv'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` sorted `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`'ä'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'z'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'å'`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`sort`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`collator`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`compare`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`فرض-المكتبة-التكميلية`,children:[`فرض المكتبة التكميلية`,n.jsx(r.a,{className:`header-link`,href:`#فرض-المكتبة-التكميلية`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-collator/polyfill-force.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`وحدات-es`,children:[`وحدات ES`,n.jsx(r.a,{className:`header-link`,href:`#وحدات-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Collator`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-collator'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` collator `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Collator`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'zh-u-co-pinyin'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  sensitivity`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'variant'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`الميزات-المدعومة`,children:[`الميزات المدعومة`,n.jsx(r.a,{className:`header-link`,href:`#الميزات-المدعومة`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator(locales, options)`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator.supportedLocalesOf(locales, options)`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator.prototype.compare`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator.prototype.resolvedOptions()`})}),`
`,n.jsxs(r.li,{children:[`مفاتيح امتداد Unicode: `,n.jsx(r.code,{children:`co`}),` و`,n.jsx(r.code,{children:`kn`}),` و`,n.jsx(r.code,{children:`kf`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`numeric`}),` و`,n.jsx(r.code,{children:`caseFirst`}),` و`,n.jsx(r.code,{children:`sensitivity`}),` و`,n.jsx(r.code,{children:`usage`}),` و`,n.jsx(r.code,{children:`ignorePunctuation`})]}),`
`,n.jsx(r.li,{children:`بيانات ترتيب CLDR الجذرية بالإضافة إلى البيانات الوصفية وتخصيصات الترتيب المولّدة
للغات المحلية`}),`
`,n.jsxs(r.li,{children:[`ترتيب علامات التشكيل للفرنسية الكندية لـ `,n.jsx(r.code,{children:`fr-CA`})]}),`
`,n.jsx(r.li,{children:`ترتيب أنظمة الكتابة في CLDR، بما في ذلك اليونانية والسيريلية والعربية قبل اللاتينية في
لغاتها المحلية المعنية`}),`
`]}),`
`,n.jsxs(r.h2,{id:`نموذج-البيانات`,children:[`نموذج البيانات`,n.jsx(r.a,{className:`header-link`,href:`#نموذج-البيانات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تستهلك الحزمة بيانات ترتيب CLDR المولّدة من
`,n.jsx(r.code,{children:`@formatjs_generated/cldr.collation`}),`. وتحلّل سكربتات وقت البناء بيانات UCA المشتركة في CLDR
وملفات XML لترتيب LDML بحيث لا تحتاج التطبيقات إلى تحليل XML في وقت التشغيل.`]}),`
`,n.jsxs(r.h2,{id:`الاختبارات`,children:[`الاختبارات`,n.jsx(r.a,{className:`header-link`,href:`#الاختبارات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تُختبر هذه الحزمة مقابل اختبارات الوحدة لـ FormatJS، واختبارات المحلّل، وبيانات
المطابقة المولّدة من ICU4J وواجهة `,n.jsx(r.code,{children:`Intl.Collator`}),` الأصلية.`]}),`
`,n.jsxs(r.p,{children:[`يتحقق هدف Bazel `,n.jsx(r.code,{children:`:test262`}),` من المجموعة الأصلية مقابل خط أساس مراجَع للأخطاء.
راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`تقرير المطابقة`}),`
للاطلاع على القيود المعروفة؛ ويشترط `,n.jsx(r.code,{children:`bazel test //packages/intl-collator:test262-strict`}),`
عدم وجود أي إخفاقات.`]}),`
`,n.jsxs(r.h2,{id:`التحقق-من-صحة-المدخلات`,children:[`التحقق من صحة المدخلات`,n.jsx(r.a,{className:`header-link`,href:`#التحقق-من-صحة-المدخلات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تُطلق خيارات `,n.jsx(r.code,{children:`collation`}),` غير السليمة خطأ `,n.jsx(r.code,{children:`RangeError`}),`؛ بينما تعود القيم السليمة غير المدعومة
كبديل احتياطي أثناء تفاوض اللغات المحلية. وتحوّل `,n.jsx(r.code,{children:`compare`}),` المعاملات إلى سلاسل نصية
بترتيب من اليسار إلى اليمين وترفض الرموز (Symbols) بخطأ `,n.jsx(r.code,{children:`TypeError`}),`.`]}),`
`,n.jsxs(r.h3,{id:`الواصفات-المدمجة`,children:[`الواصفات المدمجة`,n.jsx(r.a,{className:`header-link`,href:`#الواصفات-المدمجة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تُنشئ `,n.jsx(r.code,{children:`Collator()`}),` نسخة جديدة عند استدعائها مع `,n.jsx(r.code,{children:`new`}),` أو بدونه.`]}),`
`,n.jsxs(r.p,{children:[`تُعد `,n.jsx(r.code,{children:`resolvedOptions`}),` و`,n.jsx(r.code,{children:`supportedLocalesOf`}),` دالتين قابلتين للكتابة والتهيئة،
لكن لا يمكن بناؤهما باستخدام `,n.jsx(r.code,{children:`new`}),`. وتكون خاصية `,n.jsx(r.code,{children:`prototype`}),` للبانٍ غير قابلة
للكتابة؛ كما تكشف دالة الجلب compare والدالة المرتبطة عن الأسماء القياسية.`]}),`
`,n.jsxs(r.p,{children:[`تزوّد اللغة المحلية المحلولة وخيار `,n.jsx(r.code,{children:`usage`}),` القيم الافتراضية لكل من `,n.jsx(r.code,{children:`caseFirst`}),`
و`,n.jsx(r.code,{children:`ignorePunctuation`}),`. وتعتمد التايلاندية تجاهل علامات الترقيم افتراضياً. اضبط
`,n.jsx(r.code,{children:`ignorePunctuation: false`}),` للحفاظ عليها.`]}),`
`,n.jsxs(r.p,{children:[`تظل بيانات `,n.jsx(r.code,{children:`root`}),` من CLDR متاحة لوراثة الترتيب، ولكنها تُستبعد
من معرّفات اللغات المحلية المتاحة المستخدمة أثناء التفاوض.`]}),`
`,n.jsxs(r.p,{children:[`تستخدم البيانات الوصفية للترتيب ومفاتيح التخصيص أنواع BCP 47 القياسية من CLDR،
مثل `,n.jsx(r.code,{children:`phonebk`}),` و`,n.jsx(r.code,{children:`trad`}),` و`,n.jsx(r.code,{children:`dict`}),`، بدلاً من أسماء LDML القديمة.`]}),`
`,n.jsxs(r.p,{children:[`يختار `,n.jsx(r.code,{children:`usage: "search"`}),` تخصيص البحث في CLDR بشكل مستقل عن الكلمات المفتاحية لترتيب
الفرز. وتكون نتيجة الترتيب المحلول له هي `,n.jsx(r.code,{children:`default`}),`؛ ومقارنات البحث مخصصة
للمطابقة وليس لترتيب فرز مستقر.`]}),`
`,n.jsxs(r.h2,{id:`اختبارات-الأداء`,children:[`اختبارات الأداء`,n.jsx(r.a,{className:`header-link`,href:`#اختبارات-الأداء`,children:`#`})]}),`
`,n.jsx(r.p,{children:`من نسخة مستنسخة للمستودع:`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`bazel run //packages/intl-collator/benchmark:run
`})})}),`
`,n.jsxs(r.p,{children:[`يقارن اختبار الأداء حالات اللاتينية وعلامات التشكيل والأرقام والتطبيع وتخصيص اللغة السويدية
وCJK مع واجهة `,n.jsx(r.code,{children:`Intl.Collator`}),` الأصلية. وتنفّذ كل مهمة مُوقّتة 32 مقارنة؛
ويُستبعد إنشاء المنسّق وتهيئة الوحدة.`]}),`
`,n.jsxs(r.h2,{id:`اتساق-المقارنة`,children:[`اتساق المقارنة`,n.jsx(r.a,{className:`header-link`,href:`#اتساق-المقارنة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يحافظ `,n.jsx(r.code,{children:`numeric: true`}),` على أهمية سلاسل الأرقام غير المتطابقة (`,n.jsx(r.code,{children:`x < x1 < x2`}),`).
ويستخدم `,n.jsx(r.code,{children:`sensitivity: 'case'`}),` الأوزان الأساسية وأوزان حالة الأحرف، لذا تتساوى متغيرات العرض
والوصلات الكتابية (ligature) ذات حالة الأحرف نفسها في المقارنة.
وعند حساسية variant، يرتّب `,n.jsx(r.code,{children:`caseFirst`}),` الصريح حالة الأحرف قبل الفروقات الثلاثية
الأخرى، مثل الأشكال المحاطة بدائرة. ويحافظ `,n.jsx(r.code,{children:`ignorePunctuation`}),` على الحروف
والأرقام ويتجاهل علامات التشكيل المرتبطة بعلامات الترقيم المتجاهَلة. وتتساوى السلاسل المتكافئة
قياسياً في المقارنة، بما في ذلك الحروف المشكّلة المركّبة مسبقاً والمفككة. ويمكن لعلامة التشكيل المركّبة
أن تبقي الإدغام سليماً مع الإسهام بوزن التشكيل الخاص بها. وتختار الحساسية مستويات UCA بعد
تخصيص اللغة المحلية. وفي السويدية، يشترك الحرفان `,n.jsx(r.code,{children:`ä`}),` و`,n.jsx(r.code,{children:`æ`}),` في الوزن الأساسي ويختلفان عند
حساسية التشكيل (accent).`]}),`
`,n.jsxs(r.h2,{id:`امتداد-rust-لمحرّك-hermes`,children:[`امتداد Rust لمحرّك Hermes`,n.jsx(r.a,{className:`header-link`,href:`#امتداد-rust-لمحرّك-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تنقل الحزمة `,n.jsx(r.code,{children:`crates/intl_collator`}),` ملف تعريف المقارنة للفرز/البحث في CLDR إلى Rust.
وتزوّد ICU4X عملية التطبيع. وتبقى البيانات المولّدة
ثابتة بما يطابق هذه الحزمة. ويستخدم كلا التنفيذين ترتيب الجذر وعدد الضربات (radical-stroke) من CLDR
لأحرف Han ويفرزان نقاط الترميز غير المعيّنة قبل الأحرف اللاحقة.
ويرتّب الترتيب الياباني القياسي اللاتينية ثم Kana ثم Han.
وتُقارَن علامات المد الطويلة اليابانية باستخدام Kana السابق لها.
وترتّب البريتونية `,n.jsx(r.code,{children:`ch`}),` ثم `,n.jsx(r.code,{children:`c’h`}),` ثم `,n.jsx(r.code,{children:`d`}),`.
ويستخدم ترتيب البحث قواعد البحث في CLDR، بما في ذلك المطابقة بالترتيب المنطقي
لحروف العلة التايلاندية واللاوية.
وترتّب الدنماركية والمالطية الأحرف الكبيرة أولاً افتراضياً. وتتجاهل التايلاندية علامات الترقيم
افتراضياً للفرز وتبقيها ذات أهمية للبحث. وتتجاوز الخيارات الصريحة
هذه القيم الافتراضية.
عندما تعود لغة محلية لدى المضيف كبديل احتياطي إلى بيانات الأصل المدمجة، تستخدم المقارنة
ترتيب ذلك الأصل بينما تحتفظ `,n.jsx(r.code,{children:`resolvedOptions().locale`}),` باللغة المحلية للمضيف.
وقد تختلف نتائج ICU باختلاف إصدارات Unicode وتخصيصات اللغات المحلية.`]}),`
`,n.jsxs(r.p,{children:[`اتبع `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`دليل حزمة SDK الأصلية`}),`: اربط
`,n.jsx(r.code,{children:`:collator`}),`، وثبّتها بعد التقييس، أو سجّل `,n.jsx(r.code,{children:`js/37-IntlCollator.js`}),`
واستدعِ المثبّت المُصرَّف مسبقاً. وتوفر حزمة SDK ترويسات عامة وشيفرة مصدرية لمهايئ C++
وأرشيفات Rust لـ Linux/macOS ومثال اختبار دخاني مستقل ومحدّد الأنواع للمستهلك.
كما يغطي دليل SDK أرشيفات Android ومثال React Native.`]}),`
`,n.jsx(r.p,{children:`تغطي الاختبارات جميع اللغات المحلية والترتيبات المعلنة، ومجموعة الاختبارات الأصلية/TS الحالية،
وتوليفات الخيارات، واتساق المقارن، ومدخلات UTF-16، والتكامل مع Hermes بالمصدر
وبالشيفرة الثنائية المحسّنة.`}),`
`,n.jsxs(r.h2,{id:`الأداء-المقاس`,children:[`الأداء المقاس`,n.jsx(r.a,{className:`header-link`,href:`#الأداء-المقاس`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-وjavascript-الأصلية`,children:[`TypeScript وJavaScript الأصلية`,n.jsx(r.a,{className:`header-link`,href:`#typescript-وjavascript-الأصلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`قيس في 2026-10-31 على جهاز Apple M4 Max بنظام macOS arm64 وNode 24.14.0 / ICU 78.2؛ المصدر `,n.jsx(r.code,{children:`56d15e997`}),`. الوسيط لسبع جولات بعد الإحماء.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`العملية`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS مع جميع المساعدات عملية/ث`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS الأصلية عملية/ث`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare Latin`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,737,941`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,730,040`}),n.jsx(r.td,{style:{textAlign:`right`},children:`24,294,971`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare accent`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,518,781`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,571,911`}),n.jsx(r.td,{style:{textAlign:`right`},children:`15,283,545`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare numeric`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,056,659`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,087,461`}),n.jsx(r.td,{style:{textAlign:`right`},children:`10,675,164`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare normalization`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,225,996`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,260,143`}),n.jsx(r.td,{style:{textAlign:`right`},children:`11,569,382`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare Swedish`}),n.jsx(r.td,{style:{textAlign:`right`},children:`844,532`}),n.jsx(r.td,{style:{textAlign:`right`},children:`833,611`}),n.jsx(r.td,{style:{textAlign:`right`},children:`17,516,847`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare CJK`}),n.jsx(r.td,{style:{textAlign:`right`},children:`5,823`}),n.jsx(r.td,{style:{textAlign:`right`},children:`5,840`}),n.jsx(r.td,{style:{textAlign:`right`},children:`21,267,978`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`751,190`}),n.jsx(r.td,{style:{textAlign:`right`},children:`623,669`}),n.jsx(r.td,{style:{textAlign:`right`},children:`477,774`})]})]})]}),`
`,n.jsxs(r.p,{children:[`تستخدم TS مساعدات Intl من المضيف؛ بينما تثبّت TS مع جميع المساعدات كافة واجهات برمجة FormatJS Intl.
يُستبعد تحميل الوحدات وتسجيل البيانات. وتشمل صفوف الإنشاء
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. هذه اختبارات أداء دقيقة على سطح المكتب؛ وقد تختلف بيانات اللغات المحلية
الأصلية. تشير العلامة † إلى الصفوف ذات التباين العالي (نسبة الأعلى/الأدنى للجولة > 1.5). راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`أحمال العمل والأوامر والنتائج الخام`}),`.`]}),`
`,n.jsxs(r.h3,{id:`نواة-rust`,children:[`نواة Rust`,n.jsx(r.a,{className:`header-link`,href:`#نواة-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`عملية نواة Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`ميكروثانية/استدعاء`}),n.jsx(r.th,{style:{textAlign:`right`},children:`نواة Rust عملية/ث`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare Latin`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.039`}),n.jsx(r.td,{style:{textAlign:`right`},children:`962,836`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare accent`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.923`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,083,543`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare numeric`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.358`}),n.jsx(r.td,{style:{textAlign:`right`},children:`736,517`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare normalization`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.213`}),n.jsx(r.td,{style:{textAlign:`right`},children:`824,714`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare Swedish`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.905`}),n.jsx(r.td,{style:{textAlign:`right`},children:`524,860`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare CJK`}),n.jsx(r.td,{style:{textAlign:`right`},children:`124.791`}),n.jsx(r.td,{style:{textAlign:`right`},children:`8,013`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.910`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,098,627`})]})]})]}),`
`,n.jsxs(r.p,{children:[`الجهاز ومراجعة المصدر نفسهما، مع بناء Rust محسّن، وسبع جولات بعد الإحماء.
تستبعد توقيتات نواة Rust تكلفة Hermes/JSI وحدود JS؛ والمدخلات عبارة عن سلاسل
Rust/UTF-16 مُعدّة مسبقاً. وتمنع اختلافات البيانات وحدود واجهات البرمجة تقديم ادعاءات تسريع مباشرة
مقابل TS/JS الأصلية. تشير العلامة † إلى نسبة أعلى/أدنى للجولة > 1.5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`تفاصيل أحمال العمل والنتائج الخام`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};