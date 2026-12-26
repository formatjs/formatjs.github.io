import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.h1,{id:`temporal`,children:[`Temporal`,n.jsx(r.a,{className:`header-link`,href:`#temporal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`توفر `,n.jsx(r.code,{children:`@formatjs/temporal`}),` أنواع القيم الثمانية في Temporal، و`,n.jsx(r.code,{children:`Now`}),`، و16
تقويمًا بلغة JavaScript.`]}),`
`,n.jsxs(r.h2,{id:`التثبيت`,children:[`التثبيت`,n.jsx(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` `,n.jsx(r.span,{className:`token function`,children:`install`}),` @formatjs/temporal
`]})})}),`
`,n.jsxs(r.p,{children:[`لتطبيقات React Native العاملة على Hermes (الإصدار 0.76 وما بعده مع البنية الجديدة New Architecture)، استخدم بدلًا من ذلك
المغلِّف الأصلي `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),` المدعوم بـ Rust؛ راجع
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`دليل Hermes Intl وTemporal`}),`.`]}),`
`,n.jsx(r.p,{children:`استورد مساحة الأسماء دون تغيير الكائنات العامة:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/temporal'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` meeting `,n.jsx(r.span,{className:`token operator`,children:`=`}),` Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`ZonedDateTime`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`from`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'2020-03-07T12:00-05:00[America/New_York]'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`meeting`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`add`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`days`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// '2020-03-08T12:00:00-04:00[America/New_York]'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`meeting`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`add`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`hours`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`24`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// '2020-03-08T13:00:00-04:00[America/New_York]'`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`قد يختلف اليوم التقويمي عن 24 ساعة عندما تتغير الإزاحة الزمنية.`}),`
`,n.jsxs(r.h2,{id:`اختيار-نقطة-الدخول`,children:[`اختيار نقطة الدخول`,n.jsx(r.a,{className:`header-link`,href:`#اختيار-نقطة-الدخول`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`نقطة الدخول`}),n.jsx(r.th,{children:`الغرض من استخدامها`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal`})}),n.jsx(r.td,{children:`مساحة أسماء معزولة تستخدم بيانات Intl المثبَّتة`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/polyfill.js`})}),n.jsx(r.td,{children:`تثبيت عام عندما تكون واجهة Temporal البرمجية في البيئة المضيفة مفقودة أو غير مكتملة`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/polyfill-force.js`})}),n.jsx(r.td,{children:`تثبيت عام غير مشروط`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/standalone.js`})}),n.jsx(r.td,{children:`مساحة أسماء معزولة مع بيانات التقاويم والمناطق الزمنية مضمَّنة في الحزمة`})]})]})]}),`
`,n.jsxs(r.p,{children:[`توفر نقاط دخول التثبيت أيضًا `,n.jsx(r.code,{children:`Date.prototype.toTemporalInstant`}),`.`]}),`
`,n.jsxs(r.h2,{id:`التقاويم-وبيانات-المناطق-الزمنية`,children:[`التقاويم وبيانات المناطق الزمنية`,n.jsx(r.a,{className:`header-link`,href:`#التقاويم-وبيانات-المناطق-الزمنية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`حمّل أي مكتبات Intl تكميلية وبياناتها `,n.jsx(r.strong,{children:`قبل استيراد Temporal`}),`. إذ تلتقط
نقطة الدخول الافتراضية DateTimeFormat المثبَّتة للمناطق الزمنية المسمّاة ولبيانات
تقويم أم القرى. وتعمل الإزاحات الرقمية وUTC من دون Intl.`]}),`
`,n.jsx(r.p,{children:`توفر Intl الأصلية الإزاحات، لذا تأخذ نقطة الدخول الافتراضية عيّنات منها لاكتشاف
التحولات. وقد تفلت التغييرات المتقاربة جدًا من الاكتشاف إذا تطابقت الإزاحتان عند
طرفي فترة العيّنة. استخدم standalone للحصول على سجل IANA المضمَّن في الحزمة والقواعد
المتكررة لما بعد عام 2100. وحدّث الحزمة عند تغيّر تلك القواعد.`}),`
`,n.jsx(r.p,{children:`يستخدم التقويمان الصيني وDangi بيانات ICU4X مضغوطة للفترة 1900–2102، وتقريبًا
حسابيًا خارج هذا النطاق. وتستخدم نقطة الدخول الافتراضية بيانات أم القرى من البيئة المضيفة
للفترة 1300–1600 هـ، مع الحساب المدني خارج هذا النطاق.`}),`
`,n.jsxs(r.p,{children:[`يستخدم `,n.jsx(r.code,{children:`Temporal.Now`}),` المنطقة الزمنية للنظام. ومن دون DateTimeFormat يستخدم
الإزاحة الحالية من `,n.jsx(r.code,{children:`Date`}),`. وإذا فشل البحث أو كان المعرّف غير قابل للاستخدام، فإنه يرجع
احتياطيًا إلى UTC. وإذا ألقت ساعة مُعَدّة استثناءً، يستخدم Now ساعة الحائط الخاصة ببيئة التشغيل.
أما وسائط المناطق الزمنية غير الصالحة المحدَّدة صراحةً فتظل تُلقي استثناءً.`]}),`
`,n.jsxs(r.p,{children:[`تتحقق مجاميع Duration المحسوبة بوحدات التقويم من نقطتي الاستيفاء كلتيهما. وبالقرب من حدود
التواريخ، قد تظل النتيجة الدقيقة أو المجموع الصفري المرتبط بمنطقة زمنية تُلقي `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.h2,{id:`التنسيق-وفق-اللغة-المحلية`,children:[`التنسيق وفق اللغة المحلية`,n.jsx(r.a,{className:`header-link`,href:`#التنسيق-وفق-اللغة-المحلية`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`PlainDate`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`from`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'2026-11-17'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`toLocaleString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  dateStyle`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// 'November 17, 2026'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`تستخدم قيم التاريخ والوقت `,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`DateTimeFormat`}),`.
وتستخدم Duration المنسّق `,n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`DurationFormat`}),`. وإذا كان
المنسّق غير متاح، تُعيد `,n.jsx(r.code,{children:`toLocaleString()`}),` تمثيلًا بصيغة ISO.`]}),`
`,n.jsxs(r.p,{children:[`أنشئ المنسّقات بعد تثبيت Temporal على المستوى العام. ولاستخدام مساحة أسماء
معزولة مع منسّقات FormatJS، سجّلها باستخدام
`,n.jsx(r.code,{children:`DateTimeFormat.__addTemporalNamespace(Temporal)`}),` أو
`,n.jsx(r.code,{children:`DurationFormat.__addTemporalNamespace(Temporal)`}),` على صنف FormatJS المستخدم.`]}),`
`,n.jsxs(r.h2,{id:`hermes-وrust`,children:[`Hermes وRust`,n.jsx(r.a,{className:`header-link`,href:`#hermes-وrust`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`استخدم TypeScript على Hermes أو أعد بناء تطبيقك باستخدام
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`Hermes SDK الأصلية`}),` للحصول على Temporal مدعومة بـ Rust.
ولتطبيقات Rust الأصلية، راجع `,n.jsx(r.a,{href:`/docs/rust/temporal`,children:`Temporal لـ Rust`}),`.`]}),`
`,n.jsxs(r.h2,{id:`التوافق-والتحقق`,children:[`التوافق والتحقق`,n.jsx(r.a,{className:`header-link`,href:`#التوافق-والتحقق`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يغطي Test262 سلوك JavaScript على Node.js وHermes. وتغطي بيانات اختبار ICU
المستقلة الحساب التقويمي والإزاحات والتحولات والتقريب
والتنسيق. وتتحقق بيانات اختبار التقاويم من نطاقات مرجعية محدّدة.
ويتضمن `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/015-temporal.md`,children:`دليل التنفيذ`}),`
روابط إلى ملفات تعريف الاختبار، واستثناءات إصدارات البيانات الموثّقة، وحدود مزوّدي البيانات.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};