import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`تُنسّق نصوص رسائل ICU مع العناصر النائبة للأرقام والتواريخ والجمع والاختيار لإنشاء رسائل موطّنة.`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/intl-messageformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/intl-messageformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/intl-messageformat`,alt:`intl-messageformat minzipped size`})]}),`
`,n.jsxs(r.h2,{id:`نظرة-عامة`,children:[`نظرة عامة`,n.jsx(r.a,{className:`header-link`,href:`#نظرة-عامة`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`الأهداف`,children:[`الأهداف`,n.jsx(r.a,{className:`header-link`,href:`#الأهداف`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تهدف هذه الحزمة إلى توفير طريقة لإدارة رسائل النصوص في تطبيق JavaScript الخاص بك وتنسيقها إلى سلاسل نصية موطّنة للأشخاص الذين يستخدمون تطبيقك. يمكنك استخدام هذه الحزمة في المتصفح وعلى الخادم عبر Node.js.`}),`
`,n.jsxs(r.p,{children:[`يستند هذا التنفيذ إلى `,n.jsx(r.a,{href:`https://web.archive.org/web/20170121112743/http://wiki.ecmascript.org/doku.php?id=globalization:messageformatting`,children:`مقترح Strawman`}),`، ولكن هناك بضعة مواضع يختلف فيها هذا التنفيذ.`]}),`
`,n.jsx(i,{type:`info`,title:`التغييرات المستقبلية`,children:n.jsxs(r.p,{children:[`قد تتغير واجهة برمجة `,n.jsx(r.code,{children:`IntlMessageFormat`}),` هذه للبقاء متزامنة مع ECMA-402، ولكن
ستتبع هذه الحزمة معيار `,n.jsx(r.a,{href:`http://semver.org/`,children:`semver`}),`.`]})}),`
`,n.jsxs(r.h3,{id:`كيف-تعمل`,children:[`كيف تعمل`,n.jsx(r.a,{className:`header-link`,href:`#كيف-تعمل`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تُمرّر الرسائل إلى الباني كرسالة `,n.jsx(r.code,{children:`String`}),`، أو ككائن `,n.jsx(r.a,{href:`/docs/icu-messageformat-parser`,children:`شجرة AST محلّلة مسبقاً`}),`.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` msg `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` locales`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`formats`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`opts`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`يُحلّل النص `,n.jsx(r.code,{children:`message`}),`، ثم يُخزَّن داخلياً بصيغة مُصرَّفة محسّنة لدالة `,n.jsx(r.code,{children:`format()`}),` لإنتاج السلسلة النصية المنسّقة للعرض على المستخدم.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` output `,n.jsx(r.span,{className:`token operator`,children:`=`}),` msg`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`values`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`مثال-استخدام-شائع`,children:[`مثال استخدام شائع`,n.jsx(r.a,{className:`header-link`,href:`#مثال-استخدام-شائع`,children:`#`})]}),`
`,n.jsx(r.p,{children:`من الأمثلة الشائعة جداً تنسيق الرسائل التي تحتوي على أرقام مع تسميات جمع. وباستخدام هذه الحزمة يمكنك ضمان تنسيق السلسلة النصية بشكل صحيح للغة المحلية الخاصة بالمستخدم، مثل:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {You have no photos.}
      =1 {You have one photo.}
      other {You have # photos.}
    }\`,
  'en-US'
).format({numPhotos: 1000})
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {Usted no tiene fotos.}
      =1 {Usted tiene una foto.}
      other {Usted tiene # fotos.}
    }\`,
  'es-ES'
).format({numPhotos: 1000})
`})}),`
`,n.jsxs(r.h3,{id:`صيغة-الرسائل`,children:[`صيغة الرسائل`,n.jsx(r.a,{className:`header-link`,href:`#صيغة-الرسائل`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`صيغة الرسائل التي تستخدمها هذه الحزمة ليست ملكية خاصة؛ بل هي في الواقع صيغة رسائل قياسية شائعة تعمل عبر لغات البرمجة ومألوفة لدى المترجمين المحترفين. تستخدم هذه الحزمة `,n.jsx(r.strong,{children:n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`صيغة رسائل ICU`})}),` وتعمل مع جميع `,n.jsx(r.a,{href:`http://cldr.unicode.org/`,children:`لغات CLDR`}),` التي تحتوي على قواعد جمع معرّفة.`]}),`
`,n.jsxs(r.h3,{id:`الميزات`,children:[`الميزات`,n.jsx(r.a,{className:`header-link`,href:`#الميزات`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`تستخدم المعايير الصناعية: `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`صيغة رسائل ICU`}),` و`,n.jsx(r.a,{href:`http://cldr.unicode.org/`,children:`بيانات اللغات المحلية في CLDR`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`تدعم معاملات الرسائل من نوع `,n.jsx(r.strong,{children:`plural`}),` و`,n.jsx(r.strong,{children:`select`}),` و`,n.jsx(r.strong,{children:`selectordinal`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`تُنسّق الأرقام والتواريخ/الأوقات في الرسائل باستخدام `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` و`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` على التوالي.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`محسّنة للاستدعاءات المتكررة لدالة `,n.jsx(r.code,{children:`format()`}),` في نسخة `,n.jsx(r.code,{children:`IntlMessageFormat`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:`تدعم تعريف أنماط/خيارات تنسيق مخصصة.`}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`تدعم تسلسلات التهريب لأحرف صيغة الرسائل، مثل: `,n.jsx(r.code,{children:`"'{foo}'"`}),` التي ستُخرج: `,n.jsx(r.code,{children:`"{foo}"`}),` في الناتج المنسّق بدلاً من تفسيرها كمعامل `,n.jsx(r.code,{children:`foo`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`الاعتماد-على-intl-الحديث`,children:[`الاعتماد على `,n.jsx(r.code,{children:`Intl`}),` الحديث`,n.jsx(r.a,{className:`header-link`,href:`#الاعتماد-على-intl-الحديث`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تفترض هذه الحزمة وجود الكائن العام `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl`,children:n.jsx(r.code,{children:`Intl`})}),` في بيئة التشغيل. يوجد `,n.jsx(r.code,{children:`Intl`}),` في جميع المتصفحات الحديثة وفي Node (مع ICU الكامل). ودوال `,n.jsx(r.code,{children:`Intl`}),` التي نعتمد عليها هي:`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`Intl.NumberFormat`}),` لتنسيق الأرقام (يمكن توفير مكتبة تكميلية لها باستخدام `,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`@formatjs/intl-numberformat`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` لتنسيق التاريخ والوقت (يمكن توفير مكتبة تكميلية لها باستخدام `,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`@formatjs/intl-datetimeformat`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`Intl.PluralRules`}),` لتنسيق صيغ الجمع والأعداد الترتيبية (يمكن توفير مكتبة تكميلية لها باستخدام `,n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`@formatjs/intl-pluralrules`}),`)`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`تحميل-intl-messageformat-في-المتصفح`,children:[`تحميل Intl MessageFormat في المتصفح`,n.jsx(r.a,{className:`header-link`,href:`#تحميل-intl-messageformat-في-المتصفح`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`intl-messageformat/intl-messageformat.iife.js`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`يعرّف السكربت متغيراً عاماً باسم `,n.jsx(r.code,{children:`IntlMessageFormat`}),` يحتوي على صادرات الحزمة، لذا يكون الباني هو `,n.jsx(r.code,{children:`IntlMessageFormat.IntlMessageFormat`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`,children:n.jsx(r.span,{className:`token language-javascript`,children:`
`})})]}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`IntlMessageFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`    `,n.jsx(r.span,{className:`token string`,children:`'Hello {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`    `,n.jsx(r.span,{className:`token string`,children:`'en-US'`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token console class-name`,children:`console`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`log`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`name`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Ada'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token script`,children:n.jsx(r.span,{className:`token language-javascript`})}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`تحميل-intl-messageformat-في-nodejs`,children:[`تحميل Intl MessageFormat في Node.js`,n.jsx(r.a,{className:`header-link`,href:`#تحميل-intl-messageformat-في-nodejs`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]})})}),`
`,n.jsx(r.p,{children:n.jsxs(r.strong,{children:[`ملاحظة: يجب أن يتضمن Node لديك `,n.jsx(r.a,{href:`https://nodejs.org/api/intl.html`,children:`ICU الكامل`})]})}),`
`,n.jsxs(r.h2,{id:`واجهة-البرمجة-العامة`,children:[`واجهة البرمجة العامة`,n.jsx(r.a,{className:`header-link`,href:`#واجهة-البرمجة-العامة`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`باني-intlmessageformat`,children:[`باني `,n.jsx(r.code,{children:`IntlMessageFormat`}),n.jsx(r.a,{className:`header-link`,href:`#باني-intlmessageformat`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`لإنشاء رسالة لتنسيقها، استخدم باني `,n.jsx(r.code,{children:`IntlMessageFormat`}),`. يأخذ الباني أربعة معاملات:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`message: string | AST`})}),` - رسالة نصية (أو شجرة AST محلّلة مسبقاً) تعمل كنمط للتنسيق.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`locales: string | string[]`})}),` - سلسلة نصية بوسم لغة BCP 47، أو مصفوفة من هذه السلاسل. إذا لم تزوّد لغة محلية، فستُستخدم اللغة المحلية الافتراضية. وعند تمرير مصفوفة من اللغات المحلية، يُفحص كل عنصر ولغاته المحلية الأصلية وتُرجع الأولى التي تملك بيانات لغة محلية مسجّلة. `,n.jsxs(r.strong,{children:[`راجع: `,n.jsx(r.a,{href:`#%D8%AD%D9%84-%D8%A7%D9%84%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D9%85%D8%AD%D9%84%D9%8A%D8%A9`,children:`حل اللغة المحلية`}),` لمزيد من التفاصيل.`]})]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formats?: object`})}),` - كائن اختياري يتضمن خيارات معرّفة من المستخدم لأنماط التنسيق.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`opts?: { formatters?: Formatters, ignoreTag?: boolean }`})}),` - خيارات اختيارية.`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`formatters`}),`: خريطة تحتوي على منسّقات مخزّنة مؤقتاً (memoized) لتحسين الأداء.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ignoreTag`}),`: ما إذا كان ينبغي معاملة وسوم HTML/XML كسلسلة نصية حرفية بدلاً من تحليلها كرمز وسم. عندما تكون القيمة `,n.jsx(r.code,{children:`false`}),` لا نسمح إلا بوسوم بسيطة دون أي سمات`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` msg `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'My name is {name}.'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`حل-اللغة-المحلية`,children:[`حل اللغة المحلية`,n.jsx(r.a,{className:`header-link`,href:`#حل-اللغة-المحلية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تستخدم `,n.jsx(r.code,{children:`IntlMessageFormat`}),` الدالة `,n.jsx(r.code,{children:`Intl.NumberFormat.supportedLocalesOf()`}),` لتحديد بيانات اللغة المحلية التي يجب استخدامها بناءً على قيمة `,n.jsx(r.code,{children:`locales`}),` المُمرَّرة إلى الباني. ويمكن معرفة نتيجة عملية الحل هذه باستدعاء دالة النموذج الأولي `,n.jsx(r.code,{children:`resolvedOptions()`}),`.`]}),`
`,n.jsxs(r.h3,{id:`دالة-resolvedoptions`,children:[`دالة `,n.jsx(r.code,{children:`resolvedOptions()`}),n.jsx(r.a,{className:`header-link`,href:`#دالة-resolvedoptions`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تُرجع هذه الدالة كائناً يتضمن قيم الخيارات التي تم حلّها أثناء إنشاء النسخة. وتحتوي حالياً فقط على الخاصية `,n.jsx(r.code,{children:`locale`}),`؛ فيما يلي مثال:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('', 'en-us').resolvedOptions().locale
`})}),`
`,n.jsxs(r.p,{children:[`لاحظ كيف كانت اللغة المحلية المحددة بأحرف صغيرة بالكامل: `,n.jsx(r.code,{children:`"en-us"`}),`، ولكن تم حلّها وتوحيدها إلى: `,n.jsx(r.code,{children:`"en-US"`}),`.`]}),`
`,n.jsxs(r.h3,{id:`دالة-formatvalues`,children:[`دالة `,n.jsx(r.code,{children:`format(values)`}),n.jsx(r.a,{className:`header-link`,href:`#دالة-formatvalues`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`بمجرد إنشاء الرسالة، يتم تنسيقها باستدعاء دالة `,n.jsx(r.code,{children:`format()`}),` على النسخة وتمرير مجموعة من `,n.jsx(r.code,{children:`values`}),`:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('My name is {name}.', 'en-US').format({name: 'Eric'})
`})}),`
`,n.jsx(i,{type:`danger`,title:`العناصر النائبة`,children:n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`يجب`}),` تزويد قيمة لكل معامل في نمط الرسالة الذي أُنشئت به النسخة.`]})}),`
`,n.jsxs(r.h4,{id:`دعم-النص-المنسّق`,children:[`دعم النص المنسّق`,n.jsx(r.a,{className:`header-link`,href:`#دعم-النص-المنسّق`,children:`#`})]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('hello <b>world</b>', 'en').format({
  b: chunks => <strong>{chunks}</strong>,
})
`})}),`
`,n.jsxs(r.p,{children:[`ندعم وسوم XML المضمّنة في الرسالة، مثل `,n.jsx(r.code,{children:`this is a <b>strong</b> tag`}),`. لا يُقصد بهذا أن يكون وسيلة كاملة لتضمين HTML، بل لوسم جزء محدد من النص حتى تكون الترجمة أكثر ارتباطاً بالسياق. لذلك، تنطبق القيود التالية:`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`يتم تجاهل أي سمات على وسم HTML أيضاً.`}),`
`,n.jsxs(r.li,{children:[`تُعامل الوسوم ذاتية الإغلاق كسلسلة نصية حرفية ولا تُدعم؛ يرجى استخدام عنصر ICU نائب اعتيادي مثل `,n.jsx(r.code,{children:`{placeholder}`}),`.`]}),`
`,n.jsx(r.li,{children:`يجب أن تقابل جميع الوسوم المحددة قيمٌ مطابقة، وسيُطلق
خطأ في حال فقدانها، مثل:`}),`
`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`function () {
  try {
    return new IntlMessageFormat('a <foo>strong</foo>').format()
  } catch (e) {
    return String(e)
  }
}
`})}),`
`,n.jsxs(r.ol,{start:`4`,children:[`
`,n.jsx(r.li,{children:`تُهرَّب وسوم XML/HTML باستخدام الفاصلة العليا تماماً مثل بقية تراكيب ICU. وللتهريب يمكنك كتابة ما يلي:`}),`
`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("I '<'3 cats").format()
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>'").format()
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>' with '<a>'{placeholder}'</a>'").format(
  {placeholder: 'some word'}
)
`})}),`
`,n.jsxs(r.ol,{start:`5`,children:[`
`,n.jsx(r.li,{children:`لا يزال تضمين وسوم HTML صالحة منطقة رمادية في الوقت الحالي نظراً لأننا لا ندعم مواصفات HTML/XHTML/XML الكاملة.`}),`
`]}),`
`,n.jsxs(r.h3,{id:`دالة-getast`,children:[`دالة `,n.jsx(r.code,{children:`getAst`}),n.jsx(r.a,{className:`header-link`,href:`#دالة-getast`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تُرجع شجرة AST الأساسية للرسالة المُصرَّفة.`}),`
`,n.jsxs(r.h3,{id:`هياكل-التاريخالوقتالأرقام`,children:[`هياكل التاريخ/الوقت/الأرقام`,n.jsx(r.a,{className:`header-link`,href:`#هياكل-التاريخالوقتالأرقام`,children:`#`})]}),`
`,n.jsx(r.p,{children:`ندعم هياكل أرقام ICU ومجموعة فرعية من هياكل التاريخ/الوقت لمزيد من تخصيص التنسيقات.`}),`
`,n.jsxs(r.h4,{id:`هيكل-الأرقام`,children:[`هيكل الأرقام`,n.jsx(r.a,{className:`header-link`,href:`#هيكل-الأرقام`,children:`#`})]}),`
`,n.jsx(r.p,{children:`مثال:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  'The price is: {price, number, ::currency/EUR}',
  'en-GB'
).format({price: 100})
`})}),`
`,n.jsxs(r.p,{children:[`يمكن العثور على المجموعة الكاملة من الخيارات والصيغة `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`هنا`})]}),`
`,n.jsxs(r.h4,{id:`هيكل-التاريخالوقت`,children:[`هيكل التاريخ/الوقت`,n.jsx(r.a,{className:`header-link`,href:`#هيكل-التاريخالوقت`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`توفر ICU `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`مجموعة واسعة من الأنماط`}),` لتخصيص تنسيق التاريخ والوقت. ومع ذلك، ليست جميعها متاحة عبر واجهة برمجة Intl في ECMA402. لذلك، لا يدعم محلّلنا سوى الأنماط التالية`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`الرمز`}),n.jsx(r.th,{children:`المعنى`}),n.jsx(r.th,{children:`ملاحظات`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`محدّد الحقبة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`السنة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`الشهر في السنة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`الشهر المستقل في السنة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`اليوم في الشهر`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`يوم الأسبوع`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`يوم الأسبوع المحلي`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`e..eee`}),` غير مدعوم`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`يوم الأسبوع المحلي المستقل`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`c..ccc`}),` غير مدعوم`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`علامة صباحاً/مساءً (AM/PM)`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`الساعة [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`الساعة [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`الساعة [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`الساعة [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`الدقيقة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`الثانية`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`المنطقة الزمنية`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsx(r.p,{children:`مثال:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('Today is: {now, date, ::yyyyMMdd}', 'en-GB').format({
  now: new Date(),
})
`})}),`
`,n.jsxs(r.h2,{id:`الاستخدام-المتقدم`,children:[`الاستخدام المتقدم`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام-المتقدم`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`تمرير-شجرة-ast`,children:[`تمرير شجرة AST`,n.jsx(r.a,{className:`header-link`,href:`#تمرير-شجرة-ast`,children:`#`})]}),`
`,n.jsx(r.p,{children:`يمكنك تمرير شجرة AST محلّلة مسبقاً إلى IntlMessageFormat على النحو التالي:`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// is equivalent to`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`يساعد هذا على تحسين الأداء في حالات مثل SSR أو المنصات التي تدعم التحميل المسبق/التصريف المسبق نظراً لإمكانية تخزين `,n.jsx(r.code,{children:`AST`}),` مؤقتاً.`]}),`
`,n.jsxs(r.p,{children:[`إذا كانت جميع الرسائل بصيغة AST، فأنشئ اسماً مستعاراً لـ `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser`}),` يشير إلى `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),` لاستبعاد المحلّل. راجع `,n.jsx(r.a,{href:`/docs/guides/advanced-usage#%D8%A7%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85-react-intl-%D8%A8%D8%AF%D9%88%D9%86-%D8%A7%D9%84%D9%85%D8%AD%D9%84%D9%91%D9%84`,children:`إعدادات أداة التجميع`}),`.`]}),`
`,n.jsxs(r.h3,{id:`المنسّقات`,children:[`المنسّقات`,n.jsx(r.a,{className:`header-link`,href:`#المنسّقات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`بالنسبة للرسائل المعقدة، قد تكون تهيئة بواني `,n.jsx(r.code,{children:`Intl.*`}),` مكلفة. لذلك نتيح للمستخدم تمرير `,n.jsx(r.code,{children:`formatters`}),` لتزويد نسخ مخزّنة مؤقتاً (memoized) من كائنات `,n.jsx(r.code,{children:`Intl`}),` هذه. وعند دمج هذا الخيار مع `,n.jsx(r.a,{href:`#%D8%AA%D9%85%D8%B1%D9%8A%D8%B1-%D8%B4%D8%AC%D8%B1%D8%A9-ast`,children:`تمرير شجرة AST`}),` و`,n.jsx(r.code,{children:`fast-memoize`}),`، يمكن تسريع الأداء بمقدار 30 ضعفاً وفقاً لاختبار الأداء أدناه.`]}),`
`,n.jsx(r.p,{children:`على سبيل المثال:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatters `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getNumberFormat`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`NumberFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getDateTimeFormat`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getPluralRules`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`PluralRules`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello {number, number}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token keyword`,children:`undefined`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  formatters`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:"// prints out `hello, 3`"}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`اختبار-الأداء`,children:[`اختبار الأداء`,n.jsx(r.a,{className:`header-link`,href:`#اختبار-الأداء`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`format_cached_complex_msg x 153,868 ops/sec ±1.13% (85 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`format_cached_string_msg x 21,661,621 ops/sec ±4.06% (84 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_complex_msg_preparsed x 719,056 ops/sec ±2.83% (78 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_complex_msg x 12,844 ops/sec ±1.97% (85 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_string_msg x 409,770 ops/sec ±2.57% (79 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex msg format x 12,065 ops/sec ±1.66% (81 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex msg w/ formatters format x 11,649 ops/sec ±2.05% (78 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex preparsed msg w/ formatters format x 597,153 ops/sec ±1.46% (90 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex preparsed msg w/ new formatters format x 684,263 ops/sec ±1.37% (89 runs sampled)
`})]})}),`
`,n.jsxs(r.h2,{id:`عقود-المعاملات-ذات-الأنواع-المحدّدة`,children:[`عقود المعاملات ذات الأنواع المحدّدة`,n.jsx(r.a,{className:`header-link`,href:`#عقود-المعاملات-ذات-الأنواع-المحدّدة`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تتطلب واجهات البرمجة ذات الأنواع المحدّدة وجود TypeScript 5.4 أو أحدث.`}),`
`,n.jsxs(r.p,{children:[`مرّر عقد معاملات كمعامل معمّم (generic) للفئة للتحقق من `,n.jsx(r.code,{children:`format`}),`
و`,n.jsx(r.code,{children:`formatToParts`}),`. ويُبقي حذف المعامل المعمّم على واجهة البرمجة المتساهلة الحالية: إذ لا يستنتج TypeScript
المعاملات المطلوبة أو أنواعها من نص الرسالة الحرفي. وقد تظل القيم المفقودة
تسبب خطأ تنسيق في وقت التشغيل.`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` bigint`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} other {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'en'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// OK`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'two'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// TypeScript error`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`formatToParts`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// TypeScript error: missing count`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`يعمل العقد مع كل من السلاسل النصية للرسائل وأشجار AST المحلّلة. وتقوم قاعدة
`,n.jsx(r.a,{href:`/docs/tooling/linter#enforce-message-types`,children:n.jsx(r.code,{children:`formatjs/enforce-message-types`})}),`
الاختيارية بتوليد المعامل المعمّم وتحديثه للسلاسل الساكنة باستخدام محلّل
ICU. ولا يتحقق TypeScript نفسه من تطابق العقد المكتوب يدوياً
مع الرسالة.`]}),`
`,n.jsxs(r.p,{children:[`يصف `,n.jsx(r.code,{children:`MessageValue`}),` معاملاً غير منسّق. ويصف `,n.jsx(r.code,{children:`MessageTag`}),` دالة
رد نداء للنص المنسّق. وللكائنات الغنية، زوّد نوع المخرجات إلى `,n.jsx(r.code,{children:`format<T>`}),` أو
`,n.jsx(r.code,{children:`formatToParts<T>`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageTag`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` rich `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`b`,n.jsx(r.span,{className:`token operator`,children:`:`}),` MessageTag`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'<b>Hello</b>'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` result `,n.jsx(r.span,{className:`token operator`,children:`=`}),` rich`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`format`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`unknown`}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function-variable function`,children:`b`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`تدعم هذه العقود أيضاً الواصفات ذات الأنواع المحدّدة في `,n.jsx(r.code,{children:`@formatjs/intl`}),` وReact Intl.
وتزود تكاملات الأطر أنواع القيم الغنية الخاصة بها؛ ولا يحمل العقد المشترك
أي اعتمادية على React أو واصفات الرسائل.`]}),`
`,n.jsxs(r.p,{children:[`وعلى عكس دوال الأطر، تأخذ هذه الفئة `,n.jsx(r.code,{children:`Values`}),` على
`,n.jsx(r.code,{children:`IntlMessageFormat<Values>`}),` والمخرجات الغنية على `,n.jsx(r.code,{children:`format<RichOutput>`}),` أو
`,n.jsx(r.code,{children:`formatToParts<RichOutput>`}),`. راجع دليلَي
`,n.jsx(r.a,{href:`/docs/intl#%D9%85%D8%B9%D8%A7%D9%85%D9%84%D8%A7%D8%AA-%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D8%A6%D9%84-%D9%85%D8%AD%D8%AF%D9%91%D8%AF%D8%A9-%D8%A7%D9%84%D8%A3%D9%86%D9%88%D8%A7%D8%B9`,children:`Intl الأساسي`}),`
و`,n.jsx(r.a,{href:`/docs/react-intl/api#%D9%88%D8%B3%D8%A7%D8%A6%D8%B7-%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D8%A6%D9%84-%D9%85%D8%AD%D8%AF%D8%AF%D8%A9-%D8%A7%D9%84%D8%A3%D9%86%D9%88%D8%A7%D8%B9`,children:`React Intl`}),` للاطلاع على
`,n.jsx(r.code,{children:`formatMessage<Values, RichOutput>`}),` و`,n.jsx(r.code,{children:`$t<Values, RichOutput>`}),`.`]}),`
`,n.jsxs(r.p,{children:[`يمكن أن تكون خصائص العقد اختيارية، مثل `,n.jsx(r.code,{children:`{count?: number}`}),` أو
`,n.jsx(r.code,{children:`{b?: MessageTag}`}),`. ويتم التحقق من أنواعها عند تزويدها. وإذا كانت جميع الخصائص
اختيارية، فيمكن حذف معامل القيم؛ مع استمرار انطباق متطلبات ICU في وقت التشغيل.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};