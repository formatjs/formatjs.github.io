import{n as e,t}from"./index-BoEWNEmj.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`يحلّل `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`نصوص رسائل ICU`}),` إلى شجرة AST باستخدام JavaScript.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.com/package/@formatjs/icu-messageformat-parser`,children:n.jsx(r.img,{src:`https://badgen.net/npm/v/@formatjs/icu-messageformat-parser`,alt:`npm Version`})}),`
`,n.jsx(r.a,{href:`https://bundlephobia.com/result?p=@formatjs/icu-messageformat-parser`,children:n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/icu-messageformat-parser`,alt:`size`})})]}),`
`,n.jsxs(r.h2,{id:`نظرة-عامة`,children:[`نظرة عامة`,n.jsx(r.a,{className:`header-link`,href:`#نظرة-عامة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`توفّر هذه الحزمة محلّلاً بلغة JavaScript يحلّل `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`نصوص رسائل ICU`}),` المعيارية في الصناعة — المستخدمة للتدويل — إلى شجرة AST. ويمكن بعد ذلك استخدام شجرة AST الناتجة بواسطة مصرّف، مثل `,n.jsx(r.a,{href:`/docs/intl-messageformat`,children:n.jsx(r.code,{children:`intl-messageformat`})}),`، لإنتاج سلاسل نصية منسّقة وموطّنة للعرض على المستخدمين.`]}),`
`,n.jsx(r.p,{children:`يكتشف المحلّل دعم تهريب خصائص Unicode عند بدء التشغيل ويعود كبديل احتياطي إلى
نطاقات الأحرف المولّدة عند عدم توفره. ولا يلزم وجود مكتبة تكميلية للتعبيرات النمطية (regex)
لتحليل المعرّفات.`}),`
`,n.jsxs(r.p,{children:[`تعمل وسوم النص المنسّق ومعاملات ICU على صفحات ASP.NET ScriptManager حيث
يقوم MicrosoftAjax بتجاوز `,n.jsx(r.code,{children:`String.prototype.startsWith`}),`.`]}),`
`,n.jsxs(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` ast `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`this is {count, plural,
`})]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token template-string`,children:n.jsx(r.span,{className:`token string`,children:`  one{# dog}
`})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token template-string`,children:n.jsx(r.span,{className:`token string`,children:`  other{# dogs}
`})})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token string`,children:`}`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`الحفاظ-على-أحرف-التهريب`,children:[`الحفاظ على أحرف التهريب`,n.jsx(r.a,{className:`header-link`,href:`#الحفاظ-على-أحرف-التهريب`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`استخدم `,n.jsx(r.code,{children:`captureEscapes: true`}),` عند تحليل الرسائل التي سيتم طباعتها أو
تحويلها. تحتفظ العقد الحرفية بقيمتها المفكوكة `,n.jsx(r.code,{children:`value`}),` وتضيف سلسلة نصية `,n.jsx(r.code,{children:`rawValue`}),`
تحتوي على كتابتها الأصلية في ICU:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parse`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`printAST`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/printer.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token string`,children:`"a''''{name}"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` ast `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`captureEscapes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`printAST`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`ast`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "a''''{name}"`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`تبقى `,n.jsx(r.code,{children:`rawValue`}),` محفوظة بعد التحويل التسلسلي إلى JSON. ويظل التنسيق يستخدم القيمة المفكوكة.
يتحقق الطابع (printer) من صحة `,n.jsx(r.code,{children:`rawValue`}),` مقابل القيمة الحالية والسياق قبل
إعادة استخدامها. ويُعاد تهريب الكتابة القديمة أو غير المناسبة. وقد يتطلب نقل النصوص الحرفية إلى سياق آخر
علامات اقتباس مختلفة؛ بينما يبقى ترتيب المحددات وتنسيق المعاملات قياسياً.
دون `,n.jsx(r.code,{children:`rawValue`}),`، يُخرج الطابع أحرف تهريب قياسية مكافئة بدلاً من
الحفاظ على الكتابة المصدرية.`]}),`
`,n.jsxs(r.p,{children:[`يكون الالتقاط معطّلاً افتراضياً للحفاظ على صغر حجم أشجار AST في وقت التشغيل. وتقوم إضافة Babel
ومحوّل TypeScript وunplugin وأداة Rust CLI بتفعيله عند تسطيح الرسائل.
ويستخدم مستدعو Rust الخيار `,n.jsx(r.code,{children:`ParserOptions { capture_escapes: true, ..Default::default() }`}),`.`]}),`
`,n.jsxs(r.p,{children:[`يحافظ رفع المحددات (Selector hoisting) على نطاق `,n.jsx(r.code,{children:`#`}),` في صيغ الجمع والإزاحات. وعندما يؤدي نقل
`,n.jsx(r.code,{children:`#`}),` المعدّل بإزاحة إلى تغيير معناه، يُبقي التسطيح ذلك الجزء من
الرسالة داخل نطاق الجمع الأصلي الخاص به.`]}),`
`,n.jsxs(r.h3,{id:`مثال`,children:[`مثال`,n.jsx(r.a,{className:`header-link`,href:`#مثال`,children:`#`})]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<pre>
  {JSON.stringify(
    IcuMessageFormatParser.parse(
      \`On {takenDate, date, short} <bold>{name}</bold> took {numPhotos, plural,
          =0 {no photos.}
          =1 {one photo.}
          other {# photos.}
        }\`
    ),
    undefined,
    2
  )}
</pre>
`})}),`
`,n.jsxs(r.h2,{id:`هياكل-datetime-المدعومة`,children:[`هياكل DateTime المدعومة`,n.jsx(r.a,{className:`header-link`,href:`#هياكل-datetime-المدعومة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`توفر ICU `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`مجموعة واسعة من الأنماط`}),` لتخصيص تنسيق التاريخ والوقت. ومع ذلك، ليست جميعها متاحة عبر واجهة برمجة Intl في ECMA402. لذلك، لا يدعم محلّلنا سوى الأنماط التالية`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`الرمز`}),n.jsx(r.th,{children:`المعنى`}),n.jsx(r.th,{children:`ملاحظات`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`محدّد الحقبة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`السنة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`الشهر في السنة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`الشهر المستقل في السنة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`اليوم في الشهر`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`يوم الأسبوع`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`يوم الأسبوع المحلي`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`e..eee`}),` غير مدعوم`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`يوم الأسبوع المحلي المستقل`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`c..ccc`}),` غير مدعوم`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`علامة صباحاً/مساءً (AM/PM)`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`الساعة [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`الساعة [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`الساعة [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`الساعة [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`الدقيقة`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`الثانية`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`المنطقة الزمنية`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsxs(r.p,{children:[`عند تمرير خيار التحليل `,n.jsx(r.code,{children:`locale`}),`، يستخدم الرمز `,n.jsx(r.code,{children:`j`}),` دورة الساعات المفضلة للغة المحلية. وتأخذ خيارات `,n.jsx(r.code,{children:`hourCycle`}),` الصريحة وامتدادات `,n.jsx(r.code,{children:`u-hc`}),` الأولوية. يدعم المحلّل كلاً من `,n.jsx(r.code,{children:`Intl.Locale.getHourCycles()`}),` والخاصية القديمة `,n.jsx(r.code,{children:`hourCycles`}),`.`]}),`
`,n.jsxs(r.h2,{id:`المقارنة-البنيوية`,children:[`المقارنة البنيوية`,n.jsx(r.a,{className:`header-link`,href:`#المقارنة-البنيوية`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تقبل الدالة `,n.jsx(r.code,{children:`isStructurallySame`}),` من `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/manipulator.js`}),`
معاملات التاريخ/الوقت المشتركة مثل
`,n.jsx(r.code,{children:`Resets {resetDate, date, ::EEE} at {resetDate, time, short}.`}),`
يمكن للترجمات إعادة ترتيب هذه التنسيقات ولكن يجب أن تحتفظ بكلا الدورين.`]}),`
`,n.jsxs(r.h2,{id:`اختبارات-الأداء`,children:[`اختبارات الأداء`,n.jsx(r.a,{className:`header-link`,href:`#اختبارات-الأداء`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`complex_msg AST length 10861
`}),n.jsx(r.span,{className:`code-line`,children:`normal_msg AST length 1665
`}),n.jsx(r.span,{className:`code-line`,children:`simple_msg AST length 364
`}),n.jsx(r.span,{className:`code-line`,children:`string_msg AST length 131
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`complex_msg x 29,940 ops/sec ±1.23% (89 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`normal_msg x 253,612 ops/sec ±1.01% (92 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`simple_msg x 1,805,642 ops/sec ±0.70% (94 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`string_msg x 2,694,133 ops/sec ±1.05% (95 runs sampled)
`})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};