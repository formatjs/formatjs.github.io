import{n as e,t}from"./index-DQ_yvHrQ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,IcuEditor:o}=r;return i||a(`Admonition`,!0),o||a(`IcuEditor`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`إذا كنت تترجم نصوصًا، فستحتاج إلى طريقة تتيح لمترجميك التعبير عن الدقائق الإملائية والنحوية والصرفية الكامنة في كل لغة. ونحن نستخدم `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`صيغة ICU Message`}),`، المستخدمة أيضًا في Java وPHP.`]}),`
`,n.jsxs(r.p,{children:[`تأخذ المكتبة `,n.jsx(r.a,{href:`/docs/intl-messageformat`,children:n.jsx(r.code,{children:`intl-messageformat`})}),` الرسالة وبيانات الإدخال، وتنشئ سلسلة نصية منسّقة على النحو المناسب. وهذه الميزة مضمَّنة في جميع عمليات التكامل التي نوفّرها.`]}),`
`,n.jsx(r.p,{children:`تصف الأقسام التالية صيغة ICU Message، وتوضّح كيفية استخدام هذه الميزات التي توفّرها مكتبات FormatJS:`}),`
`,n.jsxs(r.h2,{id:`المبادئ-الأساسية`,children:[`المبادئ الأساسية`,n.jsx(r.a,{className:`header-link`,href:`#المبادئ-الأساسية`,children:`#`})]}),`
`,n.jsx(r.p,{children:`أبسط تحويل للرسالة هو سلسلة نصية حرفية.`}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`Hello everyone
`})})}),`
`,n.jsxs(r.p,{children:[`تُنفَّذ جميع التحويلات الأخرى باستخدام بدائل تُسمّى "الوسائط" (arguments). وتُحاط هذه الوسائط بأقواس معقوصة (`,n.jsx(r.code,{children:`{`}),` و`,n.jsx(r.code,{children:`}`}),`)، وتشير إلى قيمة في بيانات الإدخال.`]}),`
`,n.jsxs(r.h2,{id:`الوسيط-البسيط`,children:[`الوسيط البسيط`,n.jsx(r.a,{className:`header-link`,href:`#الوسيط-البسيط`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يمكنك استخدام الوسيط `,n.jsx(r.code,{children:`{key}`}),` لوضع قيمة داخل الرسالة. ويُبحث عن المفتاح في بيانات الإدخال، ثم تُدرَج قيمته في السلسلة النصية.`]}),`
`,n.jsx(o,{defaultMessage:`Hello {who}`,defaultValues:`{"who": "Minh"}`}),`
`,n.jsxs(r.h2,{id:`الوسيط-المنسَّق`,children:[`الوسيط المنسَّق`,n.jsx(r.a,{className:`header-link`,href:`#الوسيط-المنسَّق`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يمكن أيضًا تنسيق القيم بناءً على نوعها. ولذلك تستخدم الوسيط `,n.jsx(r.code,{children:`{key, type, format}`}),`.`]}),`
`,n.jsx(r.p,{children:`عناصر الوسيط هي:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`key`}),` هو الموضع الذي توجد فيه البيانات ضمن بيانات الإدخال`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`type`}),` اختياري، ويحدد كيفية تفسير القيمة (انظر أدناه)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`format`}),` اختياري، وهو تدقيق إضافي لطريقة عرض هذا النوع من البيانات`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,n.jsxs(r.h3,{id:`النوع-number`,children:[`النوع `,n.jsx(r.code,{children:`number`}),n.jsx(r.a,{className:`header-link`,href:`#النوع-number`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يُستخدم هذا النوع لتنسيق الأرقام بطريقة تراعي اللغة المحلية. ويفهم القيم التالية للعنصر الاختياري `,n.jsx(r.code,{children:`format`}),` في الوسيط:`]}),`
`,n.jsx(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,n.jsx(o,{defaultMessage:`Almost {pctBlack, number, ::percent} of them are black.`,defaultValues:`{"pctBlack": 0.33}`}),`
`,n.jsxs(r.p,{children:[`يستخدم داخليًا الواجهة البرمجية Intl.NumberFormat. ويمكنك تعريف قيم مخصّصة للعنصر `,n.jsx(r.code,{children:`format`}),`، تُمرَّر إلى المُنشئ Intl.NumberFormat.`]}),`
`,n.jsx(r.p,{children:`أحيانًا يوفّر تضمين طريقة تنسيق الرقم سياقًا مفيدًا جدًا للمترجمين. لذا ندعم أيضًا هياكل الأرقام في ICU (ICU Number Skeletons) باستخدام الصيغة نفسها:`}),`
`,n.jsxs(r.p,{children:[`بالنسبة إلى الوحدات، تحتفظ `,n.jsx(r.code,{children:`unit/fluid-ounce`}),` و`,n.jsx(r.code,{children:`unit/kilometer-per-hour`}),` بمعرّف الوحدة الكامل. أما الكتابة القديمة `,n.jsx(r.code,{children:`measure-unit/volume-fluid-ounce`}),` فتتضمن بدلًا من ذلك بادئة للنوع.`]}),`
`,n.jsx(o,{defaultMessage:`The price of this bagel is {num, number, ::sign-always compact-short currency/GBP}`,defaultValues:`{"num": 10}`}),`
`,n.jsxs(r.p,{children:[`يمكنك قراءة المزيد عن هذا `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`هنا`}),`.`]}),`
`,n.jsxs(r.p,{children:[`للتحكم الدقيق في دقة الكسور العشرية، يمكنك استخدام رمزي دقة الكسور (Fraction Precision) `,n.jsx(r.code,{children:`#`}),` و`,n.jsx(r.code,{children:`0`}),`، اللذين يحددان عدد المنازل العشرية المعروضة:`]}),`
`,n.jsx(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123.456789}`}),`
`,n.jsxs(r.p,{children:[`لاحظ أن الرمز `,n.jsx(r.code,{children:`#`}),` لا يعرض الأصفار اللاحقة، كما يظهر في هذا المثال:`]}),`
`,n.jsx(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123}`}),`
`,n.jsxs(r.p,{children:[`لعرض الأصفار اللاحقة، استخدم الرمز `,n.jsx(r.code,{children:`0`}),`:`]}),`
`,n.jsx(o,{defaultMessage:`The very precise number is {num, number, ::.00}`,defaultValues:`{"num": 123.4}`}),`
`,n.jsxs(r.p,{children:[`لمزيد من التفاصيل، راجع `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html#fraction-precision`,children:`دقة الكسور (Fraction Precision)`}),`.`]}),`
`,n.jsxs(r.h3,{id:`النوع-date`,children:[`النوع `,n.jsx(r.code,{children:`date`}),n.jsx(r.a,{className:`header-link`,href:`#النوع-date`,children:`#`})]}),`
`,n.jsx(r.p,{children:`يُستخدم هذا النوع لتنسيق التواريخ بطريقة تراعي اللغة المحلية. ويفهم القيم التالية لعنصر التنسيق الاختياري في الوسيط:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`short`}),` يُستخدم لتنسيق التواريخ بأقصر طريقة ممكنة`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`medium`}),` يُستخدم لتنسيق التواريخ مع تمثيل نصي قصير للشهر`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`long`}),` يُستخدم لتنسيق التواريخ مع تمثيل نصي طويل للشهر`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`full`}),` يُستخدم لتنسيق التواريخ بأكبر قدر من التفاصيل`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`Sale begins {start, date, medium}`,defaultValues:`{"start": 1705024329653}`}),`
`,n.jsxs(r.p,{children:[`يستخدم داخليًا الواجهة البرمجية `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`. ويمكنك تعريف قيم مخصّصة لعنصر التنسيق، تُمرَّر إلى المُنشئ `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`.`]}),`
`,n.jsxs(r.h3,{id:`النوع-time`,children:[`النوع `,n.jsx(r.code,{children:`time`}),n.jsx(r.a,{className:`header-link`,href:`#النوع-time`,children:`#`})]}),`
`,n.jsx(r.p,{children:`يُستخدم هذا النوع لتنسيق الأوقات بطريقة تراعي اللغة المحلية. ويفهم القيم التالية لعنصر التنسيق الاختياري في الوسيط:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`short`}),` يُستخدم لتنسيق الأوقات بالساعات والدقائق`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`medium`}),` يُستخدم لتنسيق الأوقات بالساعات والدقائق والثواني`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`long`}),` يُستخدم لتنسيق الأوقات بالساعات والدقائق والثواني والمنطقة الزمنية`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`full`}),` مماثل لـ long`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`Coupon expires at {expire, time, short}`,defaultValues:`{"expire": 1662684029921}`}),`
`,n.jsxs(r.p,{children:[`يستخدم داخليًا الواجهة البرمجية `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`. ويمكنك تعريف قيم مخصّصة لعنصر التنسيق، تُمرَّر إلى المُنشئ `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`.`]}),`
`,n.jsxs(r.h3,{id:`هياكل-التاريخ-والوقت-المدعومة`,children:[`هياكل التاريخ والوقت المدعومة`,n.jsx(r.a,{className:`header-link`,href:`#هياكل-التاريخ-والوقت-المدعومة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`على غرار النوع `,n.jsx(r.code,{children:`number`}),`، ندعم أيضًا هياكل التاريخ والوقت في ICU (ICU DateTime skeleton). وتوفّر ICU `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/datetime/#date-field-symbol-table`,children:`مجموعة واسعة من الأنماط`}),` لتخصيص تنسيق التاريخ والوقت. غير أنها ليست جميعها متاحة عبر واجهة Intl البرمجية في ECMA402. لذلك لا ندعم إلا الأنماط التالية`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`الرمز`}),n.jsx(r.th,{children:`المعنى`}),n.jsx(r.th,{children:`ملاحظات`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`مُحدِّد الحقبة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`السنة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`الشهر في السنة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`الشهر في السنة (صيغة مستقلة)`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`اليوم في الشهر`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`يوم الأسبوع`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`يوم الأسبوع المحلي`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`e..eee`}),` غير مدعوم`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`يوم الأسبوع المحلي (صيغة مستقلة)`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`c..ccc`}),` غير مدعوم`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`علامة AM/PM`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`الساعة [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`الساعة [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`الساعة [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`الساعة [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`الدقيقة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`الثانية`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`المنطقة الزمنية`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsxs(r.h3,{id:`التنسيق-select`,children:[`التنسيق `,n.jsx(r.code,{children:`{select}`}),n.jsx(r.a,{className:`header-link`,href:`#التنسيق-select`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يُستخدم `,n.jsx(r.code,{children:`{key, select, matches}`}),` لاختيار الناتج عبر مطابقة قيمة مع أحد خيارات متعددة. (وهو يشبه عبارة `,n.jsx(r.code,{children:`switch`}),` المتاحة في بعض لغات البرمجة.) ويُبحث عن `,n.jsx(r.code,{children:`key`}),` في بيانات الإدخال، ثم تُطابَق القيمة المقابلة مع إحدى `,n.jsx(r.code,{children:`matches`}),`، ويُعاد `,n.jsx(r.code,{children:`output`}),` المقابل. ويجب أن يتبع الوسيط `,n.jsx(r.code,{children:`key`}),` قواعد `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr31/#Pattern_Syntax`,children:`Unicode Pattern_Syntax`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`matches`}),` قائمة من حالات المطابقة المنفردة مفصولة بمسافات، ولكل حالة مطابقة الصيغة `,n.jsx(r.code,{children:`match {output}`}),`. (وحالة المطابقة تشبه عبارة `,n.jsx(r.code,{children:`case`}),` في switch الموجودة في بعض لغات البرمجة.) و`,n.jsx(r.code,{children:`match`}),` قيمة حرفية، فإذا كانت مساوية لقيمة `,n.jsx(r.code,{children:`key`}),` فسيُستخدم `,n.jsx(r.code,{children:`output`}),` المقابل.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`output`}),` نفسه رسالة، لذا يمكن أن يكون سلسلة نصية حرفية، أو أن يحتوي أيضًا على وسائط أخرى متداخلة داخله.`]}),`
`,n.jsxs(r.p,{children:[`حالة المطابقة `,n.jsx(r.code,{children:`other`}),` خاصة، وتُستخدم إذا لم يتطابق أي شيء آخر. (وهي تشبه الحالة `,n.jsx(r.code,{children:`default`}),` في switch الموجودة في بعض لغات البرمجة.) لاحظ أن `,n.jsx(r.code,{children:`other`}),` تُعامَل بوصفها كلمة مفتاحية محجوزة في نمط المطابقة، وليس بوصفها بحثًا عن متغير، لذا ستعمل دائمًا بوصفها الحالة الاحتياطية حتى لو احتوت بيانات الإدخال لديك على حقل باسم `,n.jsx(r.code,{children:`other`}),`.`]}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),` مطلوبة وفقًا لتطبيق `,n.jsx(r.code,{children:`icu4j`}),`. وسنُطلق خطأً إذا استُخدم `,n.jsx(r.code,{children:`select`}),` دون
`,n.jsx(r.code,{children:`other`}),`.`]})}),`
`,n.jsx(o,{defaultMessage:`{gender, select,
  male {He will respond shortly.}
  female {She will respond shortly.}
  other {They will respond shortly.}
}`,defaultValues:`{"gender": "male"}`}),`
`,n.jsx(r.p,{children:`إليك مثالًا على الوسائط المتداخلة.`}),`
`,n.jsx(o,{defaultMessage:`{isTaxed, select,
  yes {An additional {tax, number, percent} tax will be collected.}
  other {No taxes apply.}
}`,defaultValues:`{"isTaxed": "yes", "tax": 0.4}`}),`
`,n.jsxs(r.h3,{id:`التنسيق-plural`,children:[`التنسيق `,n.jsx(r.code,{children:`{plural}`}),n.jsx(r.a,{className:`header-link`,href:`#التنسيق-plural`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يُستخدم `,n.jsx(r.code,{children:`{key, plural, matches}`}),` لاختيار الناتج بناءً على قواعد الجمع في اللغة المحلية الحالية. وهو يشبه كثيرًا التنسيق `,n.jsx(r.code,{children:`{select}`}),` أعلاه، إلا أن القيمة يُتوقَّع أن تكون رقمًا، وتُربَط بفئة جمع.`]}),`
`,n.jsx(r.p,{children:`المطابقة قيمة حرفية، وتُطابَق مع إحدى فئات الجمع هذه. ولا تستخدم جميع اللغات جميع فئات الجمع.`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`zero`}),`: تُستخدم هذه الفئة للغات التي لها قواعد نحوية مخصّصة تحديدًا لعدد صفري من العناصر. (من أمثلتها العربية واللاتفية.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`one`}),`: تُستخدم هذه الفئة للغات التي لها قواعد نحوية مخصّصة تحديدًا لعنصر واحد (المفرد). وتستخدم لغات كثيرة، وليس جميعها، فئة الجمع هذه. (ولا تستخدم هذه الفئة كثيرٌ من اللغات الآسيوية الشائعة، مثل الصينية واليابانية.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`two`}),`: تُستخدم هذه الفئة للغات التي لها قواعد نحوية مخصّصة تحديدًا لعنصرين (المثنى). (من أمثلتها العربية والويلزية.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`few`}),`: تُستخدم هذه الفئة للغات التي لها قواعد نحوية مخصّصة تحديدًا لعدد قليل من العناصر (القِلّة). ففي بعض اللغات تُستخدم لـ 2-4 عناصر، وفي بعضها لـ 3-10 عناصر، ولدى لغات أخرى قواعد أكثر تعقيدًا.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`many`}),`: تُستخدم هذه الفئة للغات التي لها قواعد نحوية مخصّصة تحديدًا لعدد أكبر من العناصر. (من أمثلتها العربية والبولندية والروسية.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`other`}),`: تُستخدم هذه الفئة إذا لم تطابق القيمة أيًّا من فئات الجمع الأخرى. لاحظ أنها تُستخدم لـ "الجمع" في اللغات (مثل الإنجليزية) التي لديها ثنائية بسيطة من "المفرد" مقابل "الجمع".`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`=value`}),`: يُستخدم لمطابقة قيمة محددة بصرف النظر عن فئات الجمع في اللغة المحلية الحالية.`]}),`
`]}),`
`,n.jsx(i,{type:`info`,children:n.jsxs(r.p,{children:[`لا تستخدم `,n.jsx(r.code,{children:`=1`}),` بدلًا من `,n.jsx(r.code,{children:`one`}),`. فـ `,n.jsx(r.code,{children:`one`}),` لا تعني دائمًا `,n.jsx(r.code,{children:`1`}),`، بل تعني `,n.jsx(r.code,{children:`singular`}),`
(المفرد)، الذي قد يطابق أكثر من الرقم `,n.jsx(r.code,{children:`1`}),` في بعض اللغات المحلية. فبعض اللغات
المحلية تعدّ جميع الأرقام المنتهية بـ `,n.jsx(r.code,{children:`1`}),` (مثل 1 و11 و111) `,n.jsx(r.code,{children:`singular`}),`.`]})}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),` مطلوبة وفقًا لتطبيق `,n.jsx(r.code,{children:`icu4j`}),`. وسنُطلق خطأً إذا استُخدم `,n.jsx(r.code,{children:`plural`}),` دون
`,n.jsx(r.code,{children:`other`}),`.`]})}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  one {Cart: {itemCount, number} item}
  other {Cart: {itemCount, number} items}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have {itemCount, number} item.}
  other {You have {itemCount, number} items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsxs(r.p,{children:[`في `,n.jsx(r.code,{children:`output`}),` الخاص بالمطابقة، يمكنك استخدام الرمز الخاص `,n.jsx(r.code,{children:`#`}),` بوصفه عنصرًا نائبًا للقيمة الرقمية، وسيُنسَّق كما لو كان `,n.jsx(r.code,{children:`{key, number}`}),`. وهذا هو الأسلوب الذي نفضّل استخدامه.`]}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have # item.}
  other {You have # items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsxs(r.h3,{id:`التنسيق-selectordinal`,children:[`التنسيق `,n.jsx(r.code,{children:`{selectordinal}`}),n.jsx(r.a,{className:`header-link`,href:`#التنسيق-selectordinal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يُستخدم `,n.jsx(r.code,{children:`{key, selectordinal, matches}`}),` لاختيار الناتج بناءً على قواعد الجمع الترتيبية (الأول، والثاني، والثالث، وهكذا) في اللغة المحلية الحالية. وهو يشبه كثيرًا التنسيق {plural} أعلاه، إلا أن القيمة تُربَط بفئة جمع ترتيبية.`]}),`
`,n.jsx(r.p,{children:`المطابقة قيمة حرفية، وتُطابَق مع إحدى فئات الجمع هذه. ولا تستخدم جميع اللغات جميع فئات الجمع.`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`zero`}),`: تُستخدم هذه الفئة للغات التي لها قواعد نحوية مخصّصة تحديدًا لعدد صفري من العناصر. (من أمثلتها العربية واللاتفية.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`one`}),`: تُستخدم هذه الفئة للغات التي لها قواعد نحوية مخصّصة تحديدًا لعنصر واحد. وتستخدم لغات كثيرة، وليس جميعها، فئة الجمع هذه. (ولا تستخدم هذه الفئة كثيرٌ من اللغات الآسيوية الشائعة، مثل الصينية واليابانية.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`two`}),`: تُستخدم هذه الفئة للغات التي لها قواعد نحوية مخصّصة تحديدًا لعنصرين. (من أمثلتها العربية والويلزية.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`few`}),`: تُستخدم هذه الفئة للغات التي لها قواعد نحوية مخصّصة تحديدًا لعدد قليل من العناصر. ففي بعض اللغات تُستخدم لـ 2-4 عناصر، وفي بعضها لـ 3-10 عناصر، ولدى لغات أخرى قواعد أكثر تعقيدًا.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`many`}),`: تُستخدم هذه الفئة للغات التي لها قواعد نحوية مخصّصة تحديدًا لعدد أكبر من العناصر. (من أمثلتها العربية والبولندية والروسية.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`other`}),`: تُستخدم هذه الفئة إذا لم تطابق القيمة أيًّا من فئات الجمع الأخرى. لاحظ أنها تُستخدم لـ "الجمع" في اللغات (مثل الإنجليزية) التي لديها ثنائية بسيطة من "المفرد" مقابل "الجمع".`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`=value`}),`: يُستخدم لمطابقة قيمة محددة بصرف النظر عن فئات الجمع في اللغة المحلية الحالية.`]}),`
`]}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),` مطلوبة وفقًا لتطبيق `,n.jsx(r.code,{children:`icu4j`}),`. وسنُطلق خطأً إذا استُخدم `,n.jsx(r.code,{children:`selectordinal`}),` دون
`,n.jsx(r.code,{children:`other`}),`.`]})}),`
`,n.jsxs(r.p,{children:[`في `,n.jsx(r.code,{children:`output`}),` الخاص بالمطابقة، يمكن استخدام الرمز الخاص `,n.jsx(r.code,{children:`#`}),` بوصفه عنصرًا نائبًا للقيمة الرقمية، وسيُنسَّق كما لو كان `,n.jsx(r.code,{children:`{key, number}`}),`.`]}),`
`,n.jsx(o,{defaultMessage:`It's my cat's {year, selectordinal,
  one {#st}
  two {#nd}
  few {#rd}
  other {#th}
} birthday!`,defaultValues:`{"year": 2}`}),`
`,n.jsxs(r.h2,{id:`تنسيق-النص-المنسّق-rich-text`,children:[`تنسيق النص المنسّق (Rich Text)`,n.jsx(r.a,{className:`header-link`,href:`#تنسيق-النص-المنسّق-rich-text`,children:`#`})]}),`
`,n.jsx(r.p,{children:`ندعم أيضًا تنسيق النص المنسّق المضمَّن في رسائلنا باستخدام الوسوم. ويتيح هذا للمطورين تضمين أكبر قدر ممكن من النص، حتى لا تُضطر الجمل إلى التجزئة إلى أجزاء.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`ملاحظة: هذه ليست وسوم XML/HTML`})}),`
`,n.jsxs(r.h3,{id:`صيغة-الرسالة`,children:[`صيغة الرسالة`,n.jsx(r.a,{className:`header-link`,href:`#صيغة-الرسالة`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis>
`}),n.jsx(r.span,{className:`code-line`,children:`with <link>{pct, number, ::percent} discount</link>
`})]})}),`
`,n.jsxs(r.h3,{id:`الاستخدام-في-javascript`,children:[`الاستخدام في JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام-في-javascript`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تحتاج إلى توفير دوال معالجة لكل وسم لتحديد طريقة عرضه:`}),`
`,n.jsx(r.pre,{className:`language-javascript`,children:n.jsxs(r.code,{className:`language-javascript code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis> with <link>{pct, number, ::percent} discount</link>`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'en'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` output `,n.jsx(r.span,{className:`token operator`,children:`=`}),` message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`price`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`pct`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`0.2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Handler functions for rich text tags`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function-variable function`,children:`boldThis`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token parameter`,children:`chunks`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`<b>`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`join`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`''`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`</b>`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function-variable function`,children:`link`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token parameter`,children:`chunks`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`<a href="https://example.com">`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`join`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`''`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`</a>`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token console class-name`,children:`console`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`log`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`output`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "<b>$2</b> with <a href="https://example.com">20% discount</a>"`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`مثال-react`,children:[`مثال React`,n.jsx(r.a,{className:`header-link`,href:`#مثال-react`,children:`#`})]}),`
`,n.jsx(r.p,{children:`في تطبيقات React، يمكنك إعادة عناصر React من دوال المعالجة:`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`FormattedMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`PriceDisplay`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),`
`]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`id`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`price.message`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`defaultMessage`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis> with <link>{pct, number, ::percent} discount</link>`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`values`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]})]})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token tag`,children:n.jsxs(r.span,{className:`token script language-javascript`,children:[`        price`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token tag`,children:n.jsxs(r.span,{className:`token script language-javascript`,children:[`        pct`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`0.2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token tag`,children:n.jsxs(r.span,{className:`token script language-javascript`,children:[`        `,n.jsx(r.span,{className:`token function-variable function`,children:`boldThis`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`b`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`b`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token tag`,children:n.jsxs(r.span,{className:`token script language-javascript`,children:[`        `,n.jsx(r.span,{className:`token function-variable function`,children:`link`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`a`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`href`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://example.com`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`a`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token script language-javascript`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Renders: Our price is <b>$2</b> with <a href="https://example.com">20% discount</a>`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,title:`سلوك مخصّص`,children:[n.jsxs(r.p,{children:[`يتطلب تنسيق النص المنسّق دوال معالجة لمعالجة الوسوم. وأسماء
الوسوم (مثل `,n.jsx(r.code,{children:`boldThis`}),` و`,n.jsx(r.code,{children:`link`}),`) اعتباطية، إذ تعرّفها أنت في رسالتك
وتوفّر دوال المعالجة المقابلة في الكائن `,n.jsx(r.code,{children:`values`}),`.`]}),n.jsxs(r.p,{children:[`يمكنك أيضًا ضبط دوال معالجة افتراضية على المستوى العام باستخدام
الإعداد `,n.jsx(r.a,{href:`/docs/intl#defaultrichtextelements`,children:`defaultRichTextElements`}),`
في `,n.jsx(r.code,{children:`IntlProvider`}),`، حتى لا تضطر إلى تمريرها مع كل رسالة.`]})]}),`
`,n.jsxs(r.h2,{id:`الاقتباس--الهروب`,children:[`الاقتباس / الهروب`,n.jsx(r.a,{className:`header-link`,href:`#الاقتباس--الهروب`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يمكن استخدام الفاصلة العليا في ASCII `,n.jsx(r.code,{children:`'`}),` (U+0027) لتهريب محارف الصيغة في الجزء النصي من الرسالة، وهو ما يحاكي `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages/#quotingescaping`,children:`سلوك الاقتباس/الهروب في ICU`}),`.`]}),`
`,n.jsx(o,{defaultMessage:`This is not an interpolation: '{word}`}),`
`,n.jsx(o,{defaultMessage:`These are not interpolations: '{word1} {word2}'`}),`
`,n.jsx(o,{defaultMessage:`'<notATag>`}),`
`,n.jsx(o,{defaultMessage:`'<notATag>hello</notATag>'`}),`
`,n.jsxs(r.p,{children:[`تمثّل فاصلتان عُلويّتان متتاليتان في ASCII فاصلةً عليا واحدة في ASCII، على غرار تمثيل `,n.jsx(r.code,{children:`%%`}),` في `,n.jsx(r.code,{children:`printf`}),` لمحرف `,n.jsx(r.code,{children:`%`}),` واحد.
ومع ذلك، نوصي باستخدام الفاصلة العليا المنحنية `,n.jsx(r.code,{children:`’`}),` (U+2019) في السلاسل النصية المقروءة للبشر، وعدم استخدام الفاصلة العليا في ASCII `,n.jsx(r.code,{children:`'`}),`
(U+0027) إلا في صيغة ICU message.`]}),`
`,n.jsx(o,{defaultMessage:`This '{isn''t}' obvious.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};