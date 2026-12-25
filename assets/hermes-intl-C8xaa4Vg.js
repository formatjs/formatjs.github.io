import{n as e,t}from"./index-DYQJrtix.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`توفر FormatJS اثنتي عشرة واجهة `,n.jsx(r.code,{children:`Intl`}),` برمجية مدعومة بـ Rust، إضافةً إلى `,n.jsx(r.code,{children:`Temporal`}),`، لمحرّك Hermes.
مكتبات Rust وبيانات اللغات المحلية مبنية مسبقًا؛ فلا يحتاج المستخدمون إلى سلسلة أدوات
Rust.`]}),`
`,n.jsxs(r.h2,{id:`react-native-موصى-به`,children:[`React Native (موصى به)`,n.jsx(r.a,{className:`header-link`,href:`#react-native-موصى-به`,children:`#`})]}),`
`,n.jsx(r.p,{children:`لتطبيقات React Native 0.76 وما بعده التي تستخدم البنية الجديدة New Architecture وHermes، ثبّت
حزم التغليف ذات الربط التلقائي (autolinked):`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` `,n.jsx(r.span,{className:`token function`,children:`install`}),` @formatjs/react-native-hermes-intl @formatjs/react-native-hermes-temporal
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token builtin class-name`,children:`cd`}),` ios `,n.jsx(r.span,{className:`token operator`,children:`&&`}),` pod `,n.jsx(r.span,{className:`token function`,children:`install`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`احذف `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),` إذا كنت تحتاج إلى `,n.jsx(r.code,{children:`Intl`}),` فقط. استورد
Intl أولًا، ثم Temporal، في أعلى نقطة الدخول (`,n.jsx(r.code,{children:`index.js`}),` /
`,n.jsx(r.code,{children:`index.ts`}),`) قبل شيفرة التطبيق أو `,n.jsx(r.code,{children:`react-intl`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/react-native-hermes-intl'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/react-native-hermes-temporal'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`يتولى Gradle وCocoaPods تلقائيًا تنزيل أرشيف SDK المبني مسبقًا والمطابق للمنصة
النشطة، والتحقق منه باستخدام SHA-256، وتخزينه مؤقتًا. اضبط `,n.jsx(r.code,{children:`FORMATJS_HERMES_SDK`}),`
لتوجيه أيٍّ من حزمتي التغليف إلى نسخة SDK محلية أو مبنية بلغات محلية مخصّصة بدلًا من ذلك.`]}),`
`,n.jsxs(r.p,{children:[`بعد ذلك، استخدم `,n.jsx(r.code,{children:`IntlProvider`}),` و`,n.jsx(r.code,{children:`react-intl`}),` كالمعتاد. وإذا لم تتمكن من إضافة شيفرة
أصلية أو إعادة بناء تطبيقك، فاستخدم
`,n.jsx(r.a,{href:`/docs/guides/react-native-hermes`,children:`البديل الاحتياطي المعتمد على مكتبات TypeScript التكميلية`}),`.`]}),`
`,n.jsxs(r.h2,{id:`الواجهات-البرمجية-المضمَّنة`,children:[`الواجهات البرمجية المضمَّنة`,n.jsx(r.a,{className:`header-link`,href:`#الواجهات-البرمجية-المضمَّنة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getCanonicalLocales`}),` و`,n.jsx(r.code,{children:`supportedValuesOf`}),` و`,n.jsx(r.code,{children:`Locale`}),` و`,n.jsx(r.code,{children:`PluralRules`}),`
و`,n.jsx(r.code,{children:`ListFormat`}),` و`,n.jsx(r.code,{children:`DisplayNames`}),` و`,n.jsx(r.code,{children:`Segmenter`}),` و`,n.jsx(r.code,{children:`Collator`}),` و`,n.jsx(r.code,{children:`NumberFormat`}),`
و`,n.jsx(r.code,{children:`RelativeTimeFormat`}),` و`,n.jsx(r.code,{children:`DateTimeFormat`}),` و`,n.jsx(r.code,{children:`DurationFormat`}),`.`]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`12.5`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// '$12.50'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`ListFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'fr'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`'A'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'B'`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// 'A et B'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`PluralRules`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`select`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// 'one'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token known-class-name class-name`,children:`Array`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token keyword module`,children:`from`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'A🙂B'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token parameter`,children:`part`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` part`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ['A', '🙂', 'B']`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`temporal`,children:[`Temporal`,n.jsx(r.a,{className:`header-link`,href:`#temporal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`توفر SDK أيضًا `,n.jsx(r.a,{href:`/docs/polyfills/temporal`,children:`Temporal`}),` مدعومة بـ Rust
(`,n.jsx(r.code,{children:`globalThis.Temporal`}),` و`,n.jsx(r.code,{children:`Date.prototype.toTemporalInstant`}),`) باستخدام بيانات التقاويم
والمناطق الزمنية المدمجة في SDK، ومن دون WebAssembly.`]}),`
`,n.jsxs(r.p,{children:[`في React Native، تقرأ `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),` المنطقة الزمنية الحالية
للجهاز وفق IANA تلقائيًا (`,n.jsx(r.code,{children:`CFTimeZoneCopySystem`}),` على iOS/macOS،
و`,n.jsx(r.code,{children:`persist.sys.timezone`}),` على Android).`]}),`
`,n.jsx(r.p,{children:`للتكامل المباشر عبر CMake، اربط مهايئ Temporal إلى جانب Intl،
وثبّت كليهما على خيط JavaScript قبل سكربتات التطبيق:`}),`
`,n.jsx(r.pre,{className:`language-cmake`,children:n.jsxs(r.code,{className:`language-cmake code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`formatjs_intl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`appmodules`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`formatjs_temporal`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`appmodules`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsx(r.pre,{className:`language-cpp`,children:n.jsxs(r.code,{className:`language-cpp code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/intl.h>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/temporal.h>`})]}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installTemporal`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),` `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token string`,children:`"America/New_York"`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token comment`,children:`// replace with platform IANA timezone`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token comment`,children:`// optional decimal epoch nanoseconds callback`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`التكامل-المباشر-عبر-cmake`,children:[`التكامل المباشر عبر CMake`,n.jsx(r.a,{className:`header-link`,href:`#التكامل-المباشر-عبر-cmake`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`لتضمينات Hermes خارج React Native أو للربط الأصلي اليدوي، نزّل
أرشيفًا مبنيًا مسبقًا من
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/releases?q=formatjs-hermes-intl`,children:`إصدارات SDK`}),`
(`,n.jsx(r.code,{children:`formatjs-hermes-intl_v<version>`}),`):`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`الأرشيف`}),n.jsx(r.th,{children:`المنصات المستهدفة`}),n.jsx(r.th,{children:`اللغات المحلية`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`formatjs-hermes-intl-desktop.tar.gz`})}),n.jsx(r.td,{children:`Linux x86_64 GNU، وmacOS arm64/x86_64`}),n.jsx(r.td,{children:`واجهة Chromium (351، افتراضي)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`formatjs-hermes-intl-android.tar.gz`})}),n.jsx(r.td,{children:`Android arm64-v8a، وarmeabi-v7a، وx86، وx86_64`}),n.jsx(r.td,{children:`واجهة Chromium (351، افتراضي)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`formatjs-hermes-intl-apple.tar.gz`})}),n.jsx(r.td,{children:`iOS arm64، والمحاكي arm64/x86_64، وmacOS arm64/x86_64`}),n.jsx(r.td,{children:`واجهة Chromium (351، افتراضي)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`formatjs-hermes-intl-desktop-all-locales.tar.gz`})}),n.jsx(r.td,{children:`Linux x86_64 GNU، وmacOS arm64/x86_64`}),n.jsx(r.td,{children:`جميع لغات CLDR (657)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`formatjs-hermes-intl-android-all-locales.tar.gz`})}),n.jsx(r.td,{children:`Android arm64-v8a، وarmeabi-v7a، وx86، وx86_64`}),n.jsx(r.td,{children:`جميع لغات CLDR (657)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`formatjs-hermes-intl-apple-all-locales.tar.gz`})}),n.jsx(r.td,{children:`iOS arm64، والمحاكي arm64/x86_64، وmacOS arm64/x86_64`}),n.jsx(r.td,{children:`جميع لغات CLDR (657)`})]})]})]}),`
`,n.jsxs(r.p,{children:[`لا تتضمن الإصدارات حزم SDK لنظام Windows. استخرج الأرشيف، وصدّر
`,n.jsx(r.code,{children:`FORMATJS_HERMES_SDK`}),` بمساره المطلق، واربطه بهدف CMake موجود
يستخدم بالفعل ترويسات JSI الخاصة ببيئة التشغيل لديك (CMake 3.17 أو أحدث، وC++17 مع
الاستثناءات، وiOS 15.1 أو أحدث):`]}),`
`,n.jsx(r.pre,{className:`language-cmake`,children:n.jsxs(r.code,{className:`language-cmake code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`include`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`"$ENV{FORMATJS_HERMES_SDK}/cmake/FormatJSIntl.cmake"`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`formatjs_intl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`appmodules`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`استدعِ `,n.jsx(r.code,{children:`formatjs::installIntl(runtime)`}),` على خيط JavaScript قبل تحميل
شيفرة التطبيق (الاستدعاءات المتكررة على بيئة التشغيل نفسها لا تُحدث أي أثر):`]}),`
`,n.jsx(r.pre,{className:`language-cpp`,children:n.jsxs(r.code,{className:`language-cpp code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/intl.h>`})]}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`لبدء التشغيل بالشيفرة البايتية (bytecode) فقط، صرّف `,n.jsx(r.code,{children:`js/extensions.js`}),` باستخدام نسخة
`,n.jsx(r.code,{children:`hermesc`}),` المطابقة تمامًا لبيئة التشغيل لديك، وقيّمه إلى كائن إعداد، ثم مرّره إلى
`,n.jsx(r.code,{children:`formatjs::installIntl(runtime, extensions)`}),`.`]}),`
`,n.jsxs(r.h2,{id:`بيانات-اللغات-المحلية-المخصّصة`,children:[`بيانات اللغات المحلية المخصّصة`,n.jsx(r.a,{className:`header-link`,href:`#بيانات-اللغات-المحلية-المخصّصة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تُصرِّف حزم SDK الافتراضية مجموعة لغات واجهة Chromium لسطح المكتب (351 لغة محلية، بما فيها
المتغيّرات الإقليمية ومتغيّرات نظام الكتابة) وجداول ثابتة للمناطق الزمنية والتقاويم وفق IANA مباشرةً داخل
Rust، باستخدام مقارنة الفروق مع اللغة المحلية الأم دون فقدان للبيانات، وإزالة تكرار الخرائط الفرعية المشتركة،
وضغط deflate (نحو 8.55 ميغابايت من حزم اللغات المحلية المصرَّفة لكل ABI، تُفكّ ضغطها عند
الطلب لكل لغة محلية؛ ونحو 30 ميغابايت إجمالي الملف الثنائي المربوط لكل ABI على Android / نحو 31 ميغابايت
بعد التثبيت / نحو 15 ميغابايت حجم التنزيل المضغوط بعد تضمين جداول المناطق الزمنية وفق IANA، وبيانات التقاويم،
وجداول collation/segmenter/ICU4X، والشيفرة الأصلية)، ومن دون أي تحليل لملفات
JSON أو استيراد للغات المحلية في وقت التشغيل. ويظل تجاوز المناطق الزمنية في وقت التشغيل متاحًا عبر
`,n.jsx(r.code,{children:`Intl.DateTimeFormat.__addTZData`}),`.`]}),`
`,n.jsxs(r.p,{children:[`إذا كنت بحاجة إلى جميع لغات CLDR المحلية البالغ عددها 657 دون البناء من المصدر، فاستخدم الأرشيفات
المبنية مسبقًا `,n.jsx(r.code,{children:`*-all-locales.tar.gz`}),` (نحو 19.95 ميغابايت من حزم اللغات المحلية المصرَّفة لكل ABI، ونحو 41 ميغابايت
إجمالي الملف الثنائي المربوط لكل ABI). وفي React Native، اضبط
`,n.jsx(r.code,{children:`FORMATJS_HERMES_SDK_LOCALES=all`}),` قبل تشغيل `,n.jsx(r.code,{children:`pod install`}),` أو Gradle لكي
تنزّل حزم التغليف النسخة `,n.jsx(r.code,{children:`all-locales`}),` وتخزّنها مؤقتًا.`]}),`
`,n.jsxs(r.p,{children:[`لشحن مجموعة فرعية مخصّصة من اللغات المحلية (مثل `,n.jsx(r.code,{children:`en,fr`}),`)، ابنِ SDK من المصدر
باستخدام `,n.jsx(r.code,{children:`--//crates/intl_data:locales=en,fr`}),` ووجّه `,n.jsx(r.code,{children:`FORMATJS_HERMES_SDK`}),` إلى
المخرجات المستخرَجة. راجع
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/native/hermes/package#build-from-source`,children:`دليل SDK`}),`
للاطلاع على أوامر البناء لسطح المكتب وAndroid وApple.`]}),`
`,n.jsxs(r.h2,{id:`أمثلة`,children:[`أمثلة`,n.jsx(r.a,{className:`header-link`,href:`#أمثلة`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/hermes-intl`,children:`مثال React Native لنظامي Android وiOS`}),`:
جميع الواجهات البرمجية في شاشة واحدة، مع تأكيدات على النص المعروض، ومقارنة لقطات الشاشة.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/examples/hermes-intl`,children:`مستهلك Bazel مستقل`}),`:
إعداد من المصدر وآخر مصرَّف مسبقًا على Hermes حقيقي دون تصريف Rust.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/native/hermes/package/contrib`,children:`تكامل Hermes contrib`}),`:
التسجيل في نظام الامتدادات الخاص بـ Hermes بحيث يجري التثبيت قبل السكربتات.`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};