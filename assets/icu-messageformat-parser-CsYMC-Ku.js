import{n as e,t}from"./index-BhHSN4Wq.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`يحلّل `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`نصوص رسائل ICU`}),` إلى شجرة AST باستخدام JavaScript.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.com/package/@formatjs/icu-messageformat-parser`,children:(0,n.jsx)(r.img,{src:`https://badgen.net/npm/v/@formatjs/icu-messageformat-parser`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.a,{href:`https://bundlephobia.com/result?p=@formatjs/icu-messageformat-parser`,children:(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/icu-messageformat-parser`,alt:`size`})})]}),`
`,(0,n.jsxs)(r.h2,{id:`نظرة-عامة`,children:[`نظرة عامة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#نظرة-عامة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`توفّر هذه الحزمة محلّلاً بلغة JavaScript يحلّل `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`نصوص رسائل ICU`}),` المعيارية في الصناعة — المستخدمة للتدويل — إلى شجرة AST. ويمكن بعد ذلك استخدام شجرة AST الناتجة بواسطة مصرّف، مثل `,(0,n.jsx)(r.a,{href:`/docs/intl-messageformat`,children:(0,n.jsx)(r.code,{children:`intl-messageformat`})}),`، لإنتاج سلاسل نصية منسّقة وموطّنة للعرض على المستخدمين.`]}),`
`,(0,n.jsx)(r.p,{children:`يكتشف المحلّل دعم تهريب خصائص Unicode عند بدء التشغيل ويعود كبديل احتياطي إلى
نطاقات الأحرف المولّدة عند عدم توفره. ولا يلزم وجود مكتبة تكميلية للتعبيرات النمطية (regex)
لتحليل المعرّفات.`}),`
`,(0,n.jsxs)(r.p,{children:[`تعمل وسوم النص المنسّق ومعاملات ICU على صفحات ASP.NET ScriptManager حيث
يقوم MicrosoftAjax بتجاوز `,(0,n.jsx)(r.code,{children:`String.prototype.startsWith`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` ast `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`this is {count, plural,
`})]})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token template-string`,children:(0,n.jsx)(r.span,{className:`token string`,children:`  one{# dog}
`})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token template-string`,children:(0,n.jsx)(r.span,{className:`token string`,children:`  other{# dogs}
`})})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token string`,children:`}`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`الحفاظ-على-أحرف-التهريب`,children:[`الحفاظ على أحرف التهريب`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الحفاظ-على-أحرف-التهريب`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`استخدم `,(0,n.jsx)(r.code,{children:`captureEscapes: true`}),` عند تحليل الرسائل التي سيتم طباعتها أو
تحويلها. تحتفظ العقد الحرفية بقيمتها المفكوكة `,(0,n.jsx)(r.code,{children:`value`}),` وتضيف سلسلة نصية `,(0,n.jsx)(r.code,{children:`rawValue`}),`
تحتوي على كتابتها الأصلية في ICU:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`parse`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`printAST`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/printer.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"a''''{name}"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` ast `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`captureEscapes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`printAST`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`ast`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "a''''{name}"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`تبقى `,(0,n.jsx)(r.code,{children:`rawValue`}),` محفوظة بعد التحويل التسلسلي إلى JSON. ويظل التنسيق يستخدم القيمة المفكوكة.
يتحقق الطابع (printer) من صحة `,(0,n.jsx)(r.code,{children:`rawValue`}),` مقابل القيمة الحالية والسياق قبل
إعادة استخدامها. ويُعاد تهريب الكتابة القديمة أو غير المناسبة. وقد يتطلب نقل النصوص الحرفية إلى سياق آخر
علامات اقتباس مختلفة؛ بينما يبقى ترتيب المحددات وتنسيق المعاملات قياسياً.
دون `,(0,n.jsx)(r.code,{children:`rawValue`}),`، يُخرج الطابع أحرف تهريب قياسية مكافئة بدلاً من
الحفاظ على الكتابة المصدرية.`]}),`
`,(0,n.jsxs)(r.p,{children:[`يكون الالتقاط معطّلاً افتراضياً للحفاظ على صغر حجم أشجار AST في وقت التشغيل. وتقوم إضافة Babel
ومحوّل TypeScript وunplugin وأداة Rust CLI بتفعيله عند تسطيح الرسائل.
ويستخدم مستدعو Rust الخيار `,(0,n.jsx)(r.code,{children:`ParserOptions { capture_escapes: true, ..Default::default() }`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`يحافظ رفع المحددات (Selector hoisting) على نطاق `,(0,n.jsx)(r.code,{children:`#`}),` في صيغ الجمع والإزاحات. وعندما يؤدي نقل
`,(0,n.jsx)(r.code,{children:`#`}),` المعدّل بإزاحة إلى تغيير معناه، يُبقي التسطيح ذلك الجزء من
الرسالة داخل نطاق الجمع الأصلي الخاص به.`]}),`
`,(0,n.jsxs)(r.h3,{id:`مثال`,children:[`مثال`,(0,n.jsx)(r.a,{className:`header-link`,href:`#مثال`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<pre>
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
`,(0,n.jsxs)(r.h2,{id:`هياكل-datetime-المدعومة`,children:[`هياكل DateTime المدعومة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#هياكل-datetime-المدعومة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`توفر ICU `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`مجموعة واسعة من الأنماط`}),` لتخصيص تنسيق التاريخ والوقت. ومع ذلك، ليست جميعها متاحة عبر واجهة برمجة Intl في ECMA402. لذلك، لا يدعم محلّلنا سوى الأنماط التالية`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`الرمز`}),(0,n.jsx)(r.th,{children:`المعنى`}),(0,n.jsx)(r.th,{children:`ملاحظات`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`G`}),(0,n.jsx)(r.td,{children:`محدّد الحقبة`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`y`}),(0,n.jsx)(r.td,{children:`السنة`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`M`}),(0,n.jsx)(r.td,{children:`الشهر في السنة`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`L`}),(0,n.jsx)(r.td,{children:`الشهر المستقل في السنة`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`d`}),(0,n.jsx)(r.td,{children:`اليوم في الشهر`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`E`}),(0,n.jsx)(r.td,{children:`يوم الأسبوع`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`e`}),(0,n.jsx)(r.td,{children:`يوم الأسبوع المحلي`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`e..eee`}),` غير مدعوم`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`c`}),(0,n.jsx)(r.td,{children:`يوم الأسبوع المحلي المستقل`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`c..ccc`}),` غير مدعوم`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`a`}),(0,n.jsx)(r.td,{children:`علامة صباحاً/مساءً (AM/PM)`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`h`}),(0,n.jsx)(r.td,{children:`الساعة [1-12]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`H`}),(0,n.jsx)(r.td,{children:`الساعة [0-23]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`K`}),(0,n.jsx)(r.td,{children:`الساعة [0-11]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`k`}),(0,n.jsx)(r.td,{children:`الساعة [1-24]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`m`}),(0,n.jsx)(r.td,{children:`الدقيقة`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`s`}),(0,n.jsx)(r.td,{children:`الثانية`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`z`}),(0,n.jsx)(r.td,{children:`المنطقة الزمنية`}),(0,n.jsx)(r.td,{})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`عند تمرير خيار التحليل `,(0,n.jsx)(r.code,{children:`locale`}),`، يستخدم الرمز `,(0,n.jsx)(r.code,{children:`j`}),` دورة الساعات المفضلة للغة المحلية. وتأخذ خيارات `,(0,n.jsx)(r.code,{children:`hourCycle`}),` الصريحة وامتدادات `,(0,n.jsx)(r.code,{children:`u-hc`}),` الأولوية. يدعم المحلّل كلاً من `,(0,n.jsx)(r.code,{children:`Intl.Locale.getHourCycles()`}),` والخاصية القديمة `,(0,n.jsx)(r.code,{children:`hourCycles`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`المقارنة-البنيوية`,children:[`المقارنة البنيوية`,(0,n.jsx)(r.a,{className:`header-link`,href:`#المقارنة-البنيوية`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تقبل الدالة `,(0,n.jsx)(r.code,{children:`isStructurallySame`}),` من `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser/manipulator.js`}),`
معاملات التاريخ/الوقت المشتركة مثل
`,(0,n.jsx)(r.code,{children:`Resets {resetDate, date, ::EEE} at {resetDate, time, short}.`}),`
يمكن للترجمات إعادة ترتيب هذه التنسيقات ولكن يجب أن تحتفظ بكلا الدورين.`]}),`
`,(0,n.jsxs)(r.h2,{id:`اختبارات-الأداء`,children:[`اختبارات الأداء`,(0,n.jsx)(r.a,{className:`header-link`,href:`#اختبارات-الأداء`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`complex_msg AST length 10861
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`normal_msg AST length 1665
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`simple_msg AST length 364
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`string_msg AST length 131
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex_msg x 29,940 ops/sec ±1.23% (89 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`normal_msg x 253,612 ops/sec ±1.01% (92 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`simple_msg x 1,805,642 ops/sec ±0.70% (94 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`string_msg x 2,694,133 ops/sec ±1.05% (95 runs sampled)
`})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};