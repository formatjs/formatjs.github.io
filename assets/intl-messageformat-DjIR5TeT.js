import{n as e,t}from"./index-DU-aKt0e.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||a(`Admonition`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`تُنسّق نصوص رسائل ICU مع العناصر النائبة للأرقام والتواريخ والجمع والاختيار لإنشاء رسائل موطّنة.`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/intl-messageformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/intl-messageformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/intl-messageformat`,alt:`intl-messageformat minzipped size`})]}),`
`,(0,n.jsxs)(r.h2,{id:`نظرة-عامة`,children:[`نظرة عامة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#نظرة-عامة`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`الأهداف`,children:[`الأهداف`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الأهداف`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`تهدف هذه الحزمة إلى توفير طريقة لإدارة رسائل النصوص في تطبيق JavaScript الخاص بك وتنسيقها إلى سلاسل نصية موطّنة للأشخاص الذين يستخدمون تطبيقك. يمكنك استخدام هذه الحزمة في المتصفح وعلى الخادم عبر Node.js.`}),`
`,(0,n.jsxs)(r.p,{children:[`يستند هذا التنفيذ إلى `,(0,n.jsx)(r.a,{href:`https://web.archive.org/web/20170121112743/http://wiki.ecmascript.org/doku.php?id=globalization:messageformatting`,children:`مقترح Strawman`}),`، ولكن هناك بضعة مواضع يختلف فيها هذا التنفيذ.`]}),`
`,(0,n.jsx)(i,{type:`info`,title:`التغييرات المستقبلية`,children:(0,n.jsxs)(r.p,{children:[`قد تتغير واجهة برمجة `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` هذه للبقاء متزامنة مع ECMA-402، ولكن
ستتبع هذه الحزمة معيار `,(0,n.jsx)(r.a,{href:`http://semver.org/`,children:`semver`}),`.`]})}),`
`,(0,n.jsxs)(r.h3,{id:`كيف-تعمل`,children:[`كيف تعمل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#كيف-تعمل`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تُمرّر الرسائل إلى الباني كرسالة `,(0,n.jsx)(r.code,{children:`String`}),`، أو ككائن `,(0,n.jsx)(r.a,{href:`/docs/icu-messageformat-parser`,children:`شجرة AST محلّلة مسبقاً`}),`.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` msg `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` locales`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`formats`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`يُحلّل النص `,(0,n.jsx)(r.code,{children:`message`}),`، ثم يُخزَّن داخلياً بصيغة مُصرَّفة محسّنة لدالة `,(0,n.jsx)(r.code,{children:`format()`}),` لإنتاج السلسلة النصية المنسّقة للعرض على المستخدم.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` output `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` msg`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`values`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`مثال-استخدام-شائع`,children:[`مثال استخدام شائع`,(0,n.jsx)(r.a,{className:`header-link`,href:`#مثال-استخدام-شائع`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`من الأمثلة الشائعة جداً تنسيق الرسائل التي تحتوي على أرقام مع تسميات جمع. وباستخدام هذه الحزمة يمكنك ضمان تنسيق السلسلة النصية بشكل صحيح للغة المحلية الخاصة بالمستخدم، مثل:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {You have no photos.}
      =1 {You have one photo.}
      other {You have # photos.}
    }\`,
  'en-US'
).format({numPhotos: 1000})
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {Usted no tiene fotos.}
      =1 {Usted tiene una foto.}
      other {Usted tiene # fotos.}
    }\`,
  'es-ES'
).format({numPhotos: 1000})
`})}),`
`,(0,n.jsxs)(r.h3,{id:`صيغة-الرسائل`,children:[`صيغة الرسائل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#صيغة-الرسائل`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`صيغة الرسائل التي تستخدمها هذه الحزمة ليست ملكية خاصة؛ بل هي في الواقع صيغة رسائل قياسية شائعة تعمل عبر لغات البرمجة ومألوفة لدى المترجمين المحترفين. تستخدم هذه الحزمة `,(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`صيغة رسائل ICU`})}),` وتعمل مع جميع `,(0,n.jsx)(r.a,{href:`http://cldr.unicode.org/`,children:`لغات CLDR`}),` التي تحتوي على قواعد جمع معرّفة.`]}),`
`,(0,n.jsxs)(r.h3,{id:`الميزات`,children:[`الميزات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الميزات`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`تستخدم المعايير الصناعية: `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`صيغة رسائل ICU`}),` و`,(0,n.jsx)(r.a,{href:`http://cldr.unicode.org/`,children:`بيانات اللغات المحلية في CLDR`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`تدعم معاملات الرسائل من نوع `,(0,n.jsx)(r.strong,{children:`plural`}),` و`,(0,n.jsx)(r.strong,{children:`select`}),` و`,(0,n.jsx)(r.strong,{children:`selectordinal`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`تُنسّق الأرقام والتواريخ/الأوقات في الرسائل باستخدام `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` و`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),` على التوالي.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`محسّنة للاستدعاءات المتكررة لدالة `,(0,n.jsx)(r.code,{children:`format()`}),` في نسخة `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:`تدعم تعريف أنماط/خيارات تنسيق مخصصة.`}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`تدعم تسلسلات التهريب لأحرف صيغة الرسائل، مثل: `,(0,n.jsx)(r.code,{children:`"'{foo}'"`}),` التي ستُخرج: `,(0,n.jsx)(r.code,{children:`"{foo}"`}),` في الناتج المنسّق بدلاً من تفسيرها كمعامل `,(0,n.jsx)(r.code,{children:`foo`}),`.`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`الاعتماد-على-intl-الحديث`,children:[`الاعتماد على `,(0,n.jsx)(r.code,{children:`Intl`}),` الحديث`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاعتماد-على-intl-الحديث`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تفترض هذه الحزمة وجود الكائن العام `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl`,children:(0,n.jsx)(r.code,{children:`Intl`})}),` في بيئة التشغيل. يوجد `,(0,n.jsx)(r.code,{children:`Intl`}),` في جميع المتصفحات الحديثة وفي Node (مع ICU الكامل). ودوال `,(0,n.jsx)(r.code,{children:`Intl`}),` التي نعتمد عليها هي:`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),` لتنسيق الأرقام (يمكن توفير مكتبة تكميلية لها باستخدام `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`@formatjs/intl-numberformat`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` لتنسيق التاريخ والوقت (يمكن توفير مكتبة تكميلية لها باستخدام `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`@formatjs/intl-datetimeformat`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.PluralRules`}),` لتنسيق صيغ الجمع والأعداد الترتيبية (يمكن توفير مكتبة تكميلية لها باستخدام `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`@formatjs/intl-pluralrules`}),`)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`تحميل-intl-messageformat-في-المتصفح`,children:[`تحميل Intl MessageFormat في المتصفح`,(0,n.jsx)(r.a,{className:`header-link`,href:`#تحميل-intl-messageformat-في-المتصفح`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsx)(r.code,{className:`language-html code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`intl-messageformat/intl-messageformat.iife.js`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`يعرّف السكربت متغيراً عاماً باسم `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` يحتوي على صادرات الحزمة، لذا يكون الباني هو `,(0,n.jsx)(r.code,{children:`IntlMessageFormat.IntlMessageFormat`}),`:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsx)(r.span,{className:`token language-javascript`,children:`
`})})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`IntlMessageFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`    `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`    `,(0,n.jsx)(r.span,{className:`token string`,children:`'en-US'`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token console class-name`,children:`console`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`log`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`name`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Ada'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsx)(r.span,{className:`token language-javascript`})}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`تحميل-intl-messageformat-في-nodejs`,children:[`تحميل Intl MessageFormat في Node.js`,(0,n.jsx)(r.a,{className:`header-link`,href:`#تحميل-intl-messageformat-في-nodejs`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]})})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsxs)(r.strong,{children:[`ملاحظة: يجب أن يتضمن Node لديك `,(0,n.jsx)(r.a,{href:`https://nodejs.org/api/intl.html`,children:`ICU الكامل`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`واجهة-البرمجة-العامة`,children:[`واجهة البرمجة العامة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#واجهة-البرمجة-العامة`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`باني-intlmessageformat`,children:[`باني `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#باني-intlmessageformat`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`لإنشاء رسالة لتنسيقها، استخدم باني `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),`. يأخذ الباني أربعة معاملات:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`message: string | AST`})}),` - رسالة نصية (أو شجرة AST محلّلة مسبقاً) تعمل كنمط للتنسيق.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`locales: string | string[]`})}),` - سلسلة نصية بوسم لغة BCP 47، أو مصفوفة من هذه السلاسل. إذا لم تزوّد لغة محلية، فستُستخدم اللغة المحلية الافتراضية. وعند تمرير مصفوفة من اللغات المحلية، يُفحص كل عنصر ولغاته المحلية الأصلية وتُرجع الأولى التي تملك بيانات لغة محلية مسجّلة. `,(0,n.jsxs)(r.strong,{children:[`راجع: `,(0,n.jsx)(r.a,{href:`#%D8%AD%D9%84-%D8%A7%D9%84%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D9%85%D8%AD%D9%84%D9%8A%D8%A9`,children:`حل اللغة المحلية`}),` لمزيد من التفاصيل.`]})]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formats?: object`})}),` - كائن اختياري يتضمن خيارات معرّفة من المستخدم لأنماط التنسيق.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`opts?: { formatters?: Formatters, ignoreTag?: boolean }`})}),` - خيارات اختيارية.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`formatters`}),`: خريطة تحتوي على منسّقات مخزّنة مؤقتاً (memoized) لتحسين الأداء.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ignoreTag`}),`: ما إذا كان ينبغي معاملة وسوم HTML/XML كسلسلة نصية حرفية بدلاً من تحليلها كرمز وسم. عندما تكون القيمة `,(0,n.jsx)(r.code,{children:`false`}),` لا نسمح إلا بوسوم بسيطة دون أي سمات`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` msg `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'My name is {name}.'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en-US'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`حل-اللغة-المحلية`,children:[`حل اللغة المحلية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#حل-اللغة-المحلية`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تستخدم `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` الدالة `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.supportedLocalesOf()`}),` لتحديد بيانات اللغة المحلية التي يجب استخدامها بناءً على قيمة `,(0,n.jsx)(r.code,{children:`locales`}),` المُمرَّرة إلى الباني. ويمكن معرفة نتيجة عملية الحل هذه باستدعاء دالة النموذج الأولي `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`دالة-resolvedoptions`,children:[`دالة `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#دالة-resolvedoptions`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تُرجع هذه الدالة كائناً يتضمن قيم الخيارات التي تم حلّها أثناء إنشاء النسخة. وتحتوي حالياً فقط على الخاصية `,(0,n.jsx)(r.code,{children:`locale`}),`؛ فيما يلي مثال:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('', 'en-us').resolvedOptions().locale
`})}),`
`,(0,n.jsxs)(r.p,{children:[`لاحظ كيف كانت اللغة المحلية المحددة بأحرف صغيرة بالكامل: `,(0,n.jsx)(r.code,{children:`"en-us"`}),`، ولكن تم حلّها وتوحيدها إلى: `,(0,n.jsx)(r.code,{children:`"en-US"`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`دالة-formatvalues`,children:[`دالة `,(0,n.jsx)(r.code,{children:`format(values)`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#دالة-formatvalues`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`بمجرد إنشاء الرسالة، يتم تنسيقها باستدعاء دالة `,(0,n.jsx)(r.code,{children:`format()`}),` على النسخة وتمرير مجموعة من `,(0,n.jsx)(r.code,{children:`values`}),`:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('My name is {name}.', 'en-US').format({name: 'Eric'})
`})}),`
`,(0,n.jsx)(i,{type:`danger`,title:`العناصر النائبة`,children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`يجب`}),` تزويد قيمة لكل معامل في نمط الرسالة الذي أُنشئت به النسخة.`]})}),`
`,(0,n.jsxs)(r.h4,{id:`دعم-النص-المنسّق`,children:[`دعم النص المنسّق`,(0,n.jsx)(r.a,{className:`header-link`,href:`#دعم-النص-المنسّق`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('hello <b>world</b>', 'en').format({
  b: chunks => <strong>{chunks}</strong>,
})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`ندعم وسوم XML المضمّنة في الرسالة، مثل `,(0,n.jsx)(r.code,{children:`this is a <b>strong</b> tag`}),`. لا يُقصد بهذا أن يكون وسيلة كاملة لتضمين HTML، بل لوسم جزء محدد من النص حتى تكون الترجمة أكثر ارتباطاً بالسياق. لذلك، تنطبق القيود التالية:`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`يتم تجاهل أي سمات على وسم HTML أيضاً.`}),`
`,(0,n.jsxs)(r.li,{children:[`تُعامل الوسوم ذاتية الإغلاق كسلسلة نصية حرفية ولا تُدعم؛ يرجى استخدام عنصر ICU نائب اعتيادي مثل `,(0,n.jsx)(r.code,{children:`{placeholder}`}),`.`]}),`
`,(0,n.jsx)(r.li,{children:`يجب أن تقابل جميع الوسوم المحددة قيمٌ مطابقة، وسيُطلق
خطأ في حال فقدانها، مثل:`}),`
`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`function () {
  try {
    return new IntlMessageFormat('a <foo>strong</foo>').format()
  } catch (e) {
    return String(e)
  }
}
`})}),`
`,(0,n.jsxs)(r.ol,{start:`4`,children:[`
`,(0,n.jsx)(r.li,{children:`تُهرَّب وسوم XML/HTML باستخدام الفاصلة العليا تماماً مثل بقية تراكيب ICU. وللتهريب يمكنك كتابة ما يلي:`}),`
`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("I '<'3 cats").format()
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>'").format()
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>' with '<a>'{placeholder}'</a>'").format(
  {placeholder: 'some word'}
)
`})}),`
`,(0,n.jsxs)(r.ol,{start:`5`,children:[`
`,(0,n.jsx)(r.li,{children:`لا يزال تضمين وسوم HTML صالحة منطقة رمادية في الوقت الحالي نظراً لأننا لا ندعم مواصفات HTML/XHTML/XML الكاملة.`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`دالة-getast`,children:[`دالة `,(0,n.jsx)(r.code,{children:`getAst`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#دالة-getast`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`تُرجع شجرة AST الأساسية للرسالة المُصرَّفة.`}),`
`,(0,n.jsxs)(r.h3,{id:`هياكل-التاريخالوقتالأرقام`,children:[`هياكل التاريخ/الوقت/الأرقام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#هياكل-التاريخالوقتالأرقام`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`ندعم هياكل أرقام ICU ومجموعة فرعية من هياكل التاريخ/الوقت لمزيد من تخصيص التنسيقات.`}),`
`,(0,n.jsxs)(r.h4,{id:`هيكل-الأرقام`,children:[`هيكل الأرقام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#هيكل-الأرقام`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`مثال:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  'The price is: {price, number, ::currency/EUR}',
  'en-GB'
).format({price: 100})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`يمكن العثور على المجموعة الكاملة من الخيارات والصيغة `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`هنا`})]}),`
`,(0,n.jsxs)(r.h4,{id:`هيكل-التاريخالوقت`,children:[`هيكل التاريخ/الوقت`,(0,n.jsx)(r.a,{className:`header-link`,href:`#هيكل-التاريخالوقت`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`توفر ICU `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`مجموعة واسعة من الأنماط`}),` لتخصيص تنسيق التاريخ والوقت. ومع ذلك، ليست جميعها متاحة عبر واجهة برمجة Intl في ECMA402. لذلك، لا يدعم محلّلنا سوى الأنماط التالية`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`الرمز`}),(0,n.jsx)(r.th,{children:`المعنى`}),(0,n.jsx)(r.th,{children:`ملاحظات`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`G`}),(0,n.jsx)(r.td,{children:`محدّد الحقبة`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`y`}),(0,n.jsx)(r.td,{children:`السنة`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`M`}),(0,n.jsx)(r.td,{children:`الشهر في السنة`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`L`}),(0,n.jsx)(r.td,{children:`الشهر المستقل في السنة`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`d`}),(0,n.jsx)(r.td,{children:`اليوم في الشهر`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`E`}),(0,n.jsx)(r.td,{children:`يوم الأسبوع`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`e`}),(0,n.jsx)(r.td,{children:`يوم الأسبوع المحلي`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`e..eee`}),` غير مدعوم`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`c`}),(0,n.jsx)(r.td,{children:`يوم الأسبوع المحلي المستقل`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`c..ccc`}),` غير مدعوم`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`a`}),(0,n.jsx)(r.td,{children:`علامة صباحاً/مساءً (AM/PM)`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`h`}),(0,n.jsx)(r.td,{children:`الساعة [1-12]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`H`}),(0,n.jsx)(r.td,{children:`الساعة [0-23]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`K`}),(0,n.jsx)(r.td,{children:`الساعة [0-11]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`k`}),(0,n.jsx)(r.td,{children:`الساعة [1-24]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`m`}),(0,n.jsx)(r.td,{children:`الدقيقة`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`s`}),(0,n.jsx)(r.td,{children:`الثانية`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`z`}),(0,n.jsx)(r.td,{children:`المنطقة الزمنية`}),(0,n.jsx)(r.td,{})]})]})]}),`
`,(0,n.jsx)(r.p,{children:`مثال:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('Today is: {now, date, ::yyyyMMdd}', 'en-GB').format({
  now: new Date(),
})
`})}),`
`,(0,n.jsxs)(r.h2,{id:`الاستخدام-المتقدم`,children:[`الاستخدام المتقدم`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستخدام-المتقدم`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`تمرير-شجرة-ast`,children:[`تمرير شجرة AST`,(0,n.jsx)(r.a,{className:`header-link`,href:`#تمرير-شجرة-ast`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`يمكنك تمرير شجرة AST محلّلة مسبقاً إلى IntlMessageFormat على النحو التالي:`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// is equivalent to`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`يساعد هذا على تحسين الأداء في حالات مثل SSR أو المنصات التي تدعم التحميل المسبق/التصريف المسبق نظراً لإمكانية تخزين `,(0,n.jsx)(r.code,{children:`AST`}),` مؤقتاً.`]}),`
`,(0,n.jsxs)(r.p,{children:[`إذا كانت جميع الرسائل بصيغة AST، فأنشئ اسماً مستعاراً لـ `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser`}),` يشير إلى `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),` لاستبعاد المحلّل. راجع `,(0,n.jsx)(r.a,{href:`/docs/guides/advanced-usage#%D8%A7%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85-react-intl-%D8%A8%D8%AF%D9%88%D9%86-%D8%A7%D9%84%D9%85%D8%AD%D9%84%D9%91%D9%84`,children:`إعدادات أداة التجميع`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`المنسّقات`,children:[`المنسّقات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#المنسّقات`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`بالنسبة للرسائل المعقدة، قد تكون تهيئة بواني `,(0,n.jsx)(r.code,{children:`Intl.*`}),` مكلفة. لذلك نتيح للمستخدم تمرير `,(0,n.jsx)(r.code,{children:`formatters`}),` لتزويد نسخ مخزّنة مؤقتاً (memoized) من كائنات `,(0,n.jsx)(r.code,{children:`Intl`}),` هذه. وعند دمج هذا الخيار مع `,(0,n.jsx)(r.a,{href:`#%D8%AA%D9%85%D8%B1%D9%8A%D8%B1-%D8%B4%D8%AC%D8%B1%D8%A9-ast`,children:`تمرير شجرة AST`}),` و`,(0,n.jsx)(r.code,{children:`fast-memoize`}),`، يمكن تسريع الأداء بمقدار 30 ضعفاً وفقاً لاختبار الأداء أدناه.`]}),`
`,(0,n.jsx)(r.p,{children:`على سبيل المثال:`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatters `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getNumberFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getDateTimeFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getPluralRules`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`PluralRules`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello {number, number}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`undefined`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  formatters`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:"// prints out `hello, 3`"}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`اختبار-الأداء`,children:[`اختبار الأداء`,(0,n.jsx)(r.a,{className:`header-link`,href:`#اختبار-الأداء`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`format_cached_complex_msg x 153,868 ops/sec ±1.13% (85 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`format_cached_string_msg x 21,661,621 ops/sec ±4.06% (84 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_complex_msg_preparsed x 719,056 ops/sec ±2.83% (78 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_complex_msg x 12,844 ops/sec ±1.97% (85 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_string_msg x 409,770 ops/sec ±2.57% (79 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex msg format x 12,065 ops/sec ±1.66% (81 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex msg w/ formatters format x 11,649 ops/sec ±2.05% (78 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex preparsed msg w/ formatters format x 597,153 ops/sec ±1.46% (90 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex preparsed msg w/ new formatters format x 684,263 ops/sec ±1.37% (89 runs sampled)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`عقود-المعاملات-ذات-الأنواع-المحدّدة`,children:[`عقود المعاملات ذات الأنواع المحدّدة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#عقود-المعاملات-ذات-الأنواع-المحدّدة`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`تتطلب واجهات البرمجة ذات الأنواع المحدّدة وجود TypeScript 5.4 أو أحدث.`}),`
`,(0,n.jsxs)(r.p,{children:[`مرّر عقد معاملات كمعامل معمّم (generic) للفئة للتحقق من `,(0,n.jsx)(r.code,{children:`format`}),`
و`,(0,n.jsx)(r.code,{children:`formatToParts`}),`. ويُبقي حذف المعامل المعمّم على واجهة البرمجة المتساهلة الحالية: إذ لا يستنتج TypeScript
المعاملات المطلوبة أو أنواعها من نص الرسالة الحرفي. وقد تظل القيم المفقودة
تسبب خطأ تنسيق في وقت التشغيل.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` bigint`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, plural, one {# item} other {# items}}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// OK`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'two'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// TypeScript error`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`formatToParts`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// TypeScript error: missing count`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`يعمل العقد مع كل من السلاسل النصية للرسائل وأشجار AST المحلّلة. وتقوم قاعدة
`,(0,n.jsx)(r.a,{href:`/docs/tooling/linter#enforce-message-types`,children:(0,n.jsx)(r.code,{children:`formatjs/enforce-message-types`})}),`
الاختيارية بتوليد المعامل المعمّم وتحديثه للسلاسل الساكنة باستخدام محلّل
ICU. ولا يتحقق TypeScript نفسه من تطابق العقد المكتوب يدوياً
مع الرسالة.`]}),`
`,(0,n.jsxs)(r.p,{children:[`يصف `,(0,n.jsx)(r.code,{children:`MessageValue`}),` معاملاً غير منسّق. ويصف `,(0,n.jsx)(r.code,{children:`MessageTag`}),` دالة
رد نداء للنص المنسّق. وللكائنات الغنية، زوّد نوع المخرجات إلى `,(0,n.jsx)(r.code,{children:`format<T>`}),` أو
`,(0,n.jsx)(r.code,{children:`formatToParts<T>`}),`:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageTag`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` rich `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`b`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` MessageTag`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'<b>Hello</b>'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` result `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` rich`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`unknown`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`b`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`تدعم هذه العقود أيضاً الواصفات ذات الأنواع المحدّدة في `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` وReact Intl.
وتزود تكاملات الأطر أنواع القيم الغنية الخاصة بها؛ ولا يحمل العقد المشترك
أي اعتمادية على React أو واصفات الرسائل.`]}),`
`,(0,n.jsxs)(r.p,{children:[`وعلى عكس دوال الأطر، تأخذ هذه الفئة `,(0,n.jsx)(r.code,{children:`Values`}),` على
`,(0,n.jsx)(r.code,{children:`IntlMessageFormat<Values>`}),` والمخرجات الغنية على `,(0,n.jsx)(r.code,{children:`format<RichOutput>`}),` أو
`,(0,n.jsx)(r.code,{children:`formatToParts<RichOutput>`}),`. راجع دليلَي
`,(0,n.jsx)(r.a,{href:`/docs/intl#%D9%85%D8%B9%D8%A7%D9%85%D9%84%D8%A7%D8%AA-%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D8%A6%D9%84-%D9%85%D8%AD%D8%AF%D9%91%D8%AF%D8%A9-%D8%A7%D9%84%D8%A3%D9%86%D9%88%D8%A7%D8%B9`,children:`Intl الأساسي`}),`
و`,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#%D9%88%D8%B3%D8%A7%D8%A6%D8%B7-%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D8%A6%D9%84-%D9%85%D8%AD%D8%AF%D8%AF%D8%A9-%D8%A7%D9%84%D8%A3%D9%86%D9%88%D8%A7%D8%B9`,children:`React Intl`}),` للاطلاع على
`,(0,n.jsx)(r.code,{children:`formatMessage<Values, RichOutput>`}),` و`,(0,n.jsx)(r.code,{children:`$t<Values, RichOutput>`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`يمكن أن تكون خصائص العقد اختيارية، مثل `,(0,n.jsx)(r.code,{children:`{count?: number}`}),` أو
`,(0,n.jsx)(r.code,{children:`{b?: MessageTag}`}),`. ويتم التحقق من أنواعها عند تزويدها. وإذا كانت جميع الخصائص
اختيارية، فيمكن حذف معامل القيم؛ مع استمرار انطباق متطلبات ICU في وقت التشغيل.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};