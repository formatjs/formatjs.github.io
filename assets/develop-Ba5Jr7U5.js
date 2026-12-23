import{n as e,t}from"./index-DVDqETjG.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`إلى جانب التركيز القوي على تسهيل مسار إنتاج التدويل (i18n)، تهدف `,n.jsx(r.code,{children:`formatjs`}),` أيضاً إلى تحسين تجربة المطورين في التدويل من خلال إضافة `,n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`.`]}),`
`,n.jsxs(r.h2,{id:`تثبيت-أداة-الفحص-linter`,children:[`تثبيت أداة الفحص (Linter)`,n.jsx(r.a,{className:`header-link`,href:`#تثبيت-أداة-الفحص-linter`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})})]}),`
`,n.jsx(r.p,{children:`ثم في ملف إعدادات eslint الخاص بك:`}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"plugins"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`"formatjs"`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"rules"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"formatjs/no-offset"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"error"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`انتقل إلى `,n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),` للاطلاع على مزيد من التفاصيل حول قواعدنا.`]}),`
`,n.jsxs(r.h2,{id:`خرائط-المصدر-source-maps`,children:[`خرائط المصدر (Source maps)`,n.jsx(r.a,{className:`header-link`,href:`#خرائط-المصدر-source-maps`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تتضمن حزم JavaScript المنشورة خرائط مصدر مع محتوى مصدري مضمّن.
تحدد المسارات ضمن `,n.jsx(r.code,{children:`sources/`}),` ملفات مساحة العمل والاعتماديات الأصلية؛ ولا يلزم وجود ملفات
TypeScript مصدرية منفصلة. ويمكن لأدوات التجميع تسلسل هذه الخرائط دون
حل مسارات خارج الحزمة المثبّتة.`]}),`
`,n.jsxs(r.h2,{id:`رموز-الأخطاء`,children:[`رموز الأخطاء`,n.jsx(r.a,{className:`header-link`,href:`#رموز-الأخطاء`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`صُممت `,n.jsx(r.code,{children:`react-intl`}),` لتفشل سريعاً عند وجود مشكلة في الإعدادات، ولكنها تعود كبديل احتياطي إلى `,n.jsx(r.code,{children:`defaultLocale`}),` عند وجود مشكلات في الترجمة. فيما يلي قائمة الأخطاء التي نصدرها والتي يمكن التقاطها أثناء الاختبار:`]}),`
`,n.jsxs(r.h3,{id:`format_error`,children:[n.jsx(r.code,{children:`FORMAT_ERROR`}),n.jsx(r.a,{className:`header-link`,href:`#format_error`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تحدث هذه المشكلة عند محاولة تنسيق جملة ولكن بعض قيم العناصر النائبة غير سليمة، مثل تمرير `,n.jsx(r.code,{children:`string`}),` بدلاً من `,n.jsx(r.code,{children:`Date`}),` وما شابه ذلك.`]}),`
`,n.jsxs(r.h3,{id:`unsupported_formatter`,children:[n.jsx(r.code,{children:`UNSUPPORTED_FORMATTER`}),n.jsx(r.a,{className:`header-link`,href:`#unsupported_formatter`,children:`#`})]}),`
`,n.jsx(r.p,{children:`نُطلق هذا الخطأ عند التصريح عن تنسيق مخصص ولكن لا يوجد منسّق مقابل له. على سبيل المثال:`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'the price is {p, number, customCurrency}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`ولا يوجد منسّق لـ `,n.jsx(r.code,{children:`customCurrency`}),`.`]}),`
`,n.jsxs(r.h3,{id:`invalid_config`,children:[n.jsx(r.code,{children:`INVALID_CONFIG`}),n.jsx(r.a,{className:`header-link`,href:`#invalid_config`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`عندما تكون بعض قيم الإعدادات مضبوطة بشكل خاطئ مثل فقدان `,n.jsx(r.code,{children:`locale`}),`.`]}),`
`,n.jsxs(r.h3,{id:`missing_data`,children:[n.jsx(r.code,{children:`MISSING_DATA`}),n.jsx(r.a,{className:`header-link`,href:`#missing_data`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`عندما لا تدعم بعض واجهات برمجة Intl الأصلية لغات محلية معينة، أو عند فقدان `,n.jsx(r.code,{children:`locale-data`}),` عند إعداد المكتبات التكميلية. يحدث هذا عادةً عند التشغيل على متصفحات أو إصدارات Node قديمة، أو عند محاولة استخدام واجهات برمجة أحدث في متصفحات لم تدعمها بعد.`]}),`
`,n.jsxs(r.h3,{id:`missing_translation`,children:[n.jsx(r.code,{children:`MISSING_TRANSLATION`}),n.jsx(r.a,{className:`header-link`,href:`#missing_translation`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يُطلق هذا الخطأ كلما حاولنا البحث عن رسالة مترجمة في `,n.jsx(r.code,{children:`messages`}),` لمعرّف `,n.jsx(r.code,{children:`id`}),` معين ولم تكن موجودة، ولم يكن هناك `,n.jsx(r.code,{children:`defaultMessage`}),` احتياطي للمعرّف `,n.jsx(r.code,{children:`id`}),` المحدد.`]}),`
`,n.jsx(i,{type:`caution`,title:`كثرة التسجيل`,children:n.jsx(r.p,{children:`سيُطلق هذا الخطأ بشكل متكرر جداً لأنه يحدث مع كل رسالة لا تملك ترجمة. لذلك إذا
كنت تسجّله عن بُعد، فينبغي تطبيق آلية للحد من المعدل (throttling).`})}),`
`,n.jsxs(r.h3,{id:`missing_other_clause`,children:[n.jsx(r.code,{children:`MISSING_OTHER_CLAUSE`}),n.jsx(r.a,{className:`header-link`,href:`#missing_other_clause`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يحدث هذا الخطأ أثناء تصريف الرسالة عندما يفتقد معامل `,n.jsx(r.code,{children:`plural`}),` أو `,n.jsx(r.code,{children:`select`}),` إلى عبارة `,n.jsx(r.code,{children:`other`}),` المطلوبة. وفقاً لمواصفات ICU MessageFormat، يجب أن تتضمن معاملات الجمع والاختيار دائماً خيار `,n.jsx(r.code,{children:`other`}),` كبديل احتياطي.`]}),`
`,n.jsx(r.p,{children:`على سبيل المثال، ستُطلق هذه الرسالة الخطأ:`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`لإصلاحه، أضف عبارة `,n.jsx(r.code,{children:`other`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items} other {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`تغطية-test262-للمكتبات-التكميلية`,children:[`تغطية Test262 للمكتبات التكميلية`,n.jsx(r.a,{className:`header-link`,href:`#تغطية-test262-للمكتبات-التكميلية`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تملك كل مكتبة تكميلية لـ Intl ثلاثة أهداف في Bazel:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`ينفّذ `,n.jsx(r.code,{children:`:test262`}),` المجموعة المثبّتة الكاملة مقابل خط أساس مراجَع للأخطاء.`]}),`
`,n.jsxs(r.li,{children:[`يشترط `,n.jsx(r.code,{children:`:test262-strict`}),` اجتياز كل تنفيذ.`]}),`
`,n.jsxs(r.li,{children:[`يشغّل `,n.jsx(r.code,{children:`:test262-native`}),` المجموعة نفسها مقابل بيئة تشغيل Node المثبّتة دون المكتبة التكميلية.`]}),`
`]}),`
`,n.jsx(r.p,{children:`تُبلغ فحوصات خط الأساس عن الإخفاقات بشكل منفصل وترفض الإخفاقات الجديدة والتشخيصات
المتغيرة وعمليات التنفيذ المفقودة والنجاحات غير المتوقعة. ولا يُعد نجاح فحص خط الأساس
ادعاءً بالمطابقة الكاملة. وتتلقى النطاقات الفرعية (Child realms) المكتبة التكميلية أيضاً؛
وتستخدم جميع أوضاع أداة الاختبار إصدار Node 26.8.1 المثبّت مع دعم Temporal المستقر. بينما تحتفظ أدوات البناء
بإصدار Node 24.14.0. وتظل تغطية تثبيت المكتبات التكميلية مجتمعةً عملاً منفصلاً.`}),`
`,n.jsxs(r.p,{children:[`تستخدم أهداف Test262 الصارمة والأصلية قاعدة اختبار أداة الاختبار المولّدة بواسطة rules_js.
وتستدعي اختبارات خط الأساس الملف التنفيذي المولّد لأداة الاختبار وتتحقق من صحة JSON الخاص به
ورمز الخروج داخل الاختبار نفسه. وتُعد التقارير مخرجات للاختبار؛ استخدم
`,n.jsx(r.code,{children:`--nocache_test_results`}),` لإعادة تشغيل تنفيذ أداة الاختبار. وتظل تمهيدات النطاقات (Realm preludes)
مدخلات مولّدة.`]}),`
`,n.jsxs(r.h2,{id:`استعادة-إصدارات-npm`,children:[`استعادة إصدارات npm`,n.jsx(r.a,{className:`header-link`,href:`#استعادة-إصدارات-npm`,children:`#`})]}),`
`,n.jsx(r.p,{children:`يقوم Release Please بمطابقة كل إصدار حزمة عام حالي مع npm بعد
تشغيله. وتُضمَّن الإصدارات المفقودة من إصدارات فاشلة سابقة حتى عندما لم يغيّرها
آخر التزام. وتعيد الاستعادة التحقق من البيانات الوصفية للسجل؛ وتتم إعادة محاولة الإصدارات الغائبة، بينما
توقف أخطاء السجل عملية الاستعادة.`}),`
`,n.jsxs(r.p,{children:[`يبني سير عمل الإصدار مخرجات الحزم المحددة فقط، وينشر اعتماديات مساحة العمل
أولاً، ويتحقق من إصداراتها
على npm قبل نشر الحزم المعتمدة عليها. ويتم تخطي الإصدارات الموجودة مسبقاً، مما يتيح
للمشرفين إعادة محاولة `,n.jsx(r.code,{children:`release.yml`}),` مع مسارات `,n.jsx(r.code,{children:`npm_paths`}),` المتأثرة بعد حل
مشكلة النشر.`]}),`
`,n.jsxs(r.h2,{id:`استعادة-إصدارات-rust`,children:[`استعادة إصدارات Rust`,n.jsx(r.a,{className:`header-link`,href:`#استعادة-إصدارات-rust`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تنشر أحداث إصدار الحزم (Crate) الاعتماديات المحلية المفقودة قبل الحزم المعتمدة عليها.
ويتم تخطي الإصدارات المنشورة؛ ويجب أن يظهر كل رفع في فهرس crates.io
قبل استمرار النشر. وتوقف أخطاء السجل عملية التشغيل.`}),`
`,n.jsxs(r.p,{children:[`أعد محاولة الإصدارات الفاشلة عبر `,n.jsx(r.code,{children:`crates-release.yml`}),` مع تحديد الحزمة
المتأثرة. أبقِ `,n.jsx(r.code,{children:`dry_run`}),` مفعّلاً للتحقق من الحزم المفقودة دون رفعها؛
وعطّله للنشر. ولا تزال البيانات المولّدة تأتي من تجميع حزم Bazel.`]}),`
`,n.jsxs(r.h2,{id:`صيانة-ملفات-build-للغة-rust`,children:[`صيانة ملفات BUILD للغة Rust`,n.jsx(r.a,{className:`header-link`,href:`#صيانة-ملفات-build-للغة-rust`,children:`#`})]}),`
`,n.jsx(r.p,{children:`بعد تغيير وحدات Rust أو عمليات الاستيراد، أعد توليد ملفات BUILD باستخدام:`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,n.jsx(r.span,{className:`token parameter variable`,children:`-strict`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,n.jsx(r.span,{className:`token parameter variable`,children:`-strict`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-mode`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`diff
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //crates/`,n.jsx(r.span,{className:`token punctuation`,children:`..`}),`. //packages/icu-messageformat-parser/integration-tests:integration_tests
`]})]})}),`
`,n.jsxs(r.p,{children:[`أبقِ جذور حزم Rust (`,n.jsx(r.code,{children:`lib.rs`}),` و`,n.jsx(r.code,{children:`main.rs`}),`) بجانب ملفات BUILD. وضع الاختبارات في
ملفات `,n.jsx(r.code,{children:`*.test.rs`}),` مستقلة واستورد واجهة برمجة المكتبة العامة. يكتشف Gazelle
تلك الملفات؛ ويولّد ماكرو الاختبار دالة main مجمّعة واحدة لكل هدف. وأبقِ مساعدات
الاختبار في وحدات اختبار مجاورة دون إضافة واجهات برمجة عامة مخصصة للاختبار فقط.`]}),`
`,n.jsx(r.p,{children:`تُحل عمليات الاستيراد الداخلية باسم الحزمة. وتحدد تصريحات اعتماديات Cargo الجذرية
وملف القفل (lockfile) الأسماء المستعارة المختصرة الخارجية. وأبقِ رايات الميزات وإعدادات الرابط
الأصلي وأهداف الإصدار وبيانات الاختبار في ملفات BUILD. ولا تزال ملفات بيان Cargo
تصف الحزم المنشورة؛ بينما يتولى Bazel عمليات البناء والاختبار في المستودع.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};