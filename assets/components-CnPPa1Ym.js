import{n as e,t}from"./index-CB40ke2M.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`تضم React Intl مجموعة من مكوّنات React توفّر طريقة تصريحية لإعداد سياق التدويل (i18n) وتنسيق التواريخ والأرقام والسلاسل النصية لعرضها في واجهة ويب. وتعرض المكوّنات عناصر React بالاعتماد على `,n.jsx(r.a,{href:`api`,children:`الواجهة البرمجية`}),` الأمرية في React Intl.`]}),`
`,n.jsxs(r.h2,{id:`لماذا-المكوّنات`,children:[`لماذا المكوّنات؟`,n.jsx(r.a,{className:`header-link`,href:`#لماذا-المكوّنات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`إلى جانب توفير طريقة مألوفة في React لدمج التدويل في تطبيق React، تتمتع مكوّنات `,n.jsx(r.code,{children:`<Formatted*>`}),` بمزايا مقارنةً بالاستخدام المباشر الدائم للواجهة البرمجية الأمرية:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`تعرض عناصر React تتكامل بسلاسة مع مكوّنات React الأخرى.`}),`
`,n.jsxs(r.li,{children:[`تدعم تنسيق السلاسل النصية/الرسائل ذات النص المنسّق (rich text) في `,n.jsx(r.code,{children:`<FormattedMessage>`}),`.`]}),`
`,n.jsxs(r.li,{children:[`تطبّق ميزات متقدمة مثل التحديث بمرور الوقت في `,n.jsx(r.code,{children:`<FormattedRelativeTime>`}),`.`]}),`
`,n.jsx(r.li,{children:`توفّر تعريفات أنواع TypeScript.`}),`
`]}),`
`,n.jsxs(r.h2,{id:`intlprovider`,children:[`IntlProvider`,n.jsx(r.a,{className:`header-link`,href:`#intlprovider`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تستخدم React Intl نمط المزوّد (provider) لحصر سياق التدويل في شجرة من المكوّنات. ويتيح ذلك توفير الإعدادات، مثل اللغة المحلية الحالية ومجموعة السلاسل النصية/الرسائل المترجمة، في جذر شجرة المكوّنات وإتاحتها لمكوّنات `,n.jsx(r.code,{children:`<Formatted*>`}),`. وهذا هو المفهوم نفسه الذي تستخدمه أُطر Flux مثل `,n.jsx(r.a,{href:`http://redux.js.org/`,children:`Redux`}),` لتوفير الوصول إلى مخزن (store) داخل شجرة مكوّنات.`]}),`
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[`يجب أن تستخدم جميع التطبيقات التي تعتمد على React Intl المكوّن `,n.jsx(r.code,{children:`<IntlProvider>`}),` أو `,n.jsx(r.code,{children:`<RawIntlProvider>`}),`.`]})}),`
`,n.jsx(r.p,{children:`يُستخدم هذا المكوّن لإعداد سياق التدويل لشجرة ما. وعادةً يغلّف هذا المكوّن المكوّن الجذري للتطبيق، بحيث يكون التطبيق بأكمله ضمن سياق التدويل المُعَدّ. وفيما يلي خصائص إعداد التدويل التي يمكن ضبطها:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`interface`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlConfig`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  formats`,n.jsx(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` MessageFormatElement`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultLocale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultFormats`,n.jsx(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZone`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  textComponent`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` React`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`ComponentType `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token keyword`,children:`keyof`}),` React`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token constant`,children:`JSX`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),`IntrinsicElements
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  wrapRichTextChunksInFragment`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`boolean`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultRichTextElements`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` FormatXMLElementFn`,n.jsx(r.span,{className:`token operator`,children:`<`}),`React`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`ReactNode`,n.jsx(r.span,{className:`token operator`,children:`>>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`onError`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`err`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token keyword`,children:`void`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`locale-وformats-وmessages`,children:[`locale وformats وmessages`,n.jsx(r.a,{className:`header-link`,href:`#locale-وformats-وmessages`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`اللغة المحلية الحالية للمستخدم، وهي اللغة التي يجب عرض التطبيق بها. أما `,n.jsx(r.code,{children:`defaultLocale`}),` و`,n.jsx(r.code,{children:`defaultFormats`}),` فهما للقيم الاحتياطية أو لمرحلة التطوير، ويمثّلان القيم الافتراضية للتطبيق. لاحظ أنه لا توجد خاصية `,n.jsx(r.code,{children:`defaultMessages`}),`، وذلك لأن كل `,n.jsx(r.a,{href:`#%D9%88%D8%A7%D8%B5%D9%81-%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D9%84%D8%A9`,children:`واصف رسالة`}),` يوفّر `,n.jsx(r.code,{children:`defaultMessage`}),`.`]}),`
`,n.jsxs(r.h3,{id:`defaultlocale-وdefaultformats`,children:[`defaultLocale وdefaultFormats`,n.jsx(r.a,{className:`header-link`,href:`#defaultlocale-وdefaultformats`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`اللغة المحلية والتنسيقات الافتراضية عندما تكون الرسالة غير مترجمة (مفقودة من `,n.jsx(r.code,{children:`messages`}),`). ويجب أن تكون `,n.jsx(r.code,{children:`defaultLocale`}),` هي اللغة المحلية التي صُرِّح بقيم `,n.jsx(r.code,{children:`defaultMessage`}),` بها، حتى تكون الجملة متّسقة ضمن لغة محلية واحدة. ومن دون `,n.jsx(r.code,{children:`defaultLocale`}),`، أو إذا ضُبطت بشكل غير صحيح، فقد تواجه حالة تكون فيها الجملة بالإنجليزية بينما التاريخ/الوقت المضمَّن فيها بالإسبانية.`]}),`
`,n.jsxs(r.h3,{id:`textcomponent`,children:[`textComponent`,n.jsx(r.a,{className:`header-link`,href:`#textcomponent`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يوفّر طريقة لضبط المغلِّف الافتراضي لمكوّنات `,n.jsx(r.code,{children:`<Formatted*>`}),` في React Intl. وإذا لم يُحدَّد، يُستخدم `,n.jsx(r.a,{href:`https://reactjs.org/docs/fragments.html`,children:n.jsx(r.code,{children:`<React.Fragment>`})}),`. وقبل V3، كان يُستخدم `,n.jsx(r.code,{children:`span`}),` بدلًا من ذلك؛ راجع `,n.jsx(r.a,{href:`upgrade-guide-3.x`,children:`دليل الانتقال`}),` لمزيد من المعلومات.`]}),`
`,n.jsxs(r.h3,{id:`onerror`,children:[`onError`,n.jsx(r.a,{className:`header-link`,href:`#onerror`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يتيح للمستخدم توفير معالج أخطاء مخصّص. وافتراضيًا، تُسجَّل رسائل الأخطاء باستخدام `,n.jsx(r.code,{children:`console.error`}),` إذا لم تكن `,n.jsx(r.code,{children:`NODE_ENV`}),` مضبوطة على `,n.jsx(r.code,{children:`production`}),`.`]}),`
`,n.jsxs(r.h3,{id:`onwarn`,children:[`onWarn`,n.jsx(r.a,{className:`header-link`,href:`#onwarn`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يتيح للمستخدم توفير معالج تحذيرات مخصّص. وافتراضيًا، تُسجَّل رسائل التحذير باستخدام `,n.jsx(r.code,{children:`console.warn`}),` إذا لم تكن `,n.jsx(r.code,{children:`NODE_ENV`}),` مضبوطة على `,n.jsx(r.code,{children:`production`}),`.`]}),`
`,n.jsxs(r.h3,{id:`wraprichtextchunksinfragment`,children:[`wrapRichTextChunksInFragment`,n.jsx(r.a,{className:`header-link`,href:`#wraprichtextchunksinfragment`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`عند تنسيق رسالة ذات نص منسّق، يكون الناتج الذي ننتجه من النوع `,n.jsx(r.code,{children:`Array<string | React.ReactElement>`}),`، مما سيؤدي إلى خطأ المفاتيح (key). ويغلّف هذا الخيار الناتج في `,n.jsx(r.code,{children:`React.Fragment`}),` واحد لمنع ذلك.`]}),`
`,n.jsxs(r.h3,{id:`defaultrichtextelements`,children:[`defaultRichTextElements`,n.jsx(r.a,{className:`header-link`,href:`#defaultrichtextelements`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`خريطة من الوسوم إلى دوال تنسيق النص المنسّق. والغرض منها توفير طريقة مركزية لتنسيق الوسوم الشائعة مثل `,n.jsx(r.code,{children:`<b>`}),` و`,n.jsx(r.code,{children:`<p>`}),`... أو فرض نظام تصميم (Design System) معيّن في قاعدة الشيفرة (مثل `,n.jsx(r.code,{children:`<a>`}),` أو `,n.jsx(r.code,{children:`<button>`}),` موحّدَين...). راجع `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/1752`,children:`https://github.com/formatjs/formatjs/issues/1752`}),` لمزيد من السياق.`]}),`
`,n.jsxs(r.p,{children:[`تُدمَج خصائص الإعداد هذه مع الخصائص الخاصة بالمكوّن `,n.jsx(r.code,{children:`<IntlProvider>`}),`:`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlConfig`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactNode`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`أخيرًا، `,n.jsx(r.em,{children:`يجب`}),` توفير عناصر فرعية لـ `,n.jsx(r.code,{children:`<IntlProvider>`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`createRoot`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'react-dom/client'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token function-variable function`,children:`App`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDate`})]}),`
`]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`year`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`numeric`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`month`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`long`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`day`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`numeric`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`weekday`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`long`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`createRoot`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token dom variable`,children:`document`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getElementById`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'container'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token operator`,children:`!`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`render`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`IntlProvider`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`locale`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token dom variable`,children:`navigator`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`language`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`App`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`importantDate`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`1459913574887`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`IntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`بافتراض أن `,n.jsx(r.code,{children:`navigator.language`}),` هي `,n.jsx(r.code,{children:`"fr"`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`mardi 5 avril 2016`,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,n.jsxs(r.h2,{id:`rawintlprovider`,children:[`RawIntlProvider`,n.jsx(r.a,{className:`header-link`,href:`#rawintlprovider`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`هذا هو الكائن `,n.jsx(r.code,{children:`React.Context.Provider`}),` الأساسي الذي يستخدمه `,n.jsx(r.code,{children:`IntlProvider`}),`. ويمكن استخدامه بالاقتران مع `,n.jsx(r.code,{children:`createIntl`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// This is optional but highly recommended`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// since it prevents memory leak`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` cache `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntlCache`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` intl `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'fr-FR'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` cache`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Pass it to IntlProvider`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`intl`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`foo`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`formatteddate`,children:[`FormattedDate`,n.jsx(r.a,{className:`header-link`,href:`#formatteddate`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تقبل مكوّنات التاريخ/الوقت والأجزاء والنطاقات `,n.jsx(r.a,{href:`./api#%D9%85%D9%8F%D8%AF%D8%AE%D9%84%D8%A7%D8%AA-temporal`,children:`مُدخلات Temporal`}),`
عندما يدعمها المنسّق في بيئة التشغيل.`]}),`
`,n.jsxs(r.p,{children:[`يستخدم هذا المكوّن الواجهتين البرمجيتين `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdate`,children:n.jsx(r.code,{children:`formatDate`})}),` و`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),`، وله `,n.jsx(r.code,{children:`props`}),` تقابل `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` المحددة أعلاه.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`افتراضيًا، سيعرض `,n.jsx(r.code,{children:`<FormattedDate>`}),` التاريخ المنسّق داخل `,n.jsx(r.code,{children:`<React.Fragment>`}),`. وإذا احتجت إلى تخصيص العرض، فيمكنك إما تغليفه بعنصر React آخر (موصى به)، أو تمرير دالة بوصفها العنصر الفرعي.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDate value={new Date(1459832991883)} />
`})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال مع الخيارات:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDate
  value={new Date(1459832991883)}
  year="numeric"
  month="long"
  day="2-digit"
/>
`})}),`
`,n.jsxs(r.h2,{id:`formatteddateparts`,children:[`FormattedDateParts`,n.jsx(r.a,{className:`header-link`,href:`#formatteddateparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`دعم المتصفحات`,children:n.jsxs(r.p,{children:[`يتطلب هذا
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`
غير المتاحة في المتصفحات الأقدم. يُرجى استخدام `,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`المكتبة
التكميلية`}),` الخاصة بنا إذا كنت تخطط
لدعمها.`]})}),`
`,n.jsxs(r.p,{children:[`يوفّر هذا المكوّن مزيدًا من التخصيص لـ `,n.jsx(r.code,{children:`FormattedDate`}),` عبر السماح للدالة الفرعية بالوصول إلى الأجزاء الأساسية للتاريخ المنسّق. والأجزاء المتاحة مُدرجة `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`هنا`})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`parts`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDateParts
  value={new Date(1459832991883)}
  year="numeric"
  month="long"
  day="2-digit"
>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedDateParts>
`})}),`
`,n.jsxs(r.h2,{id:`formattedtime`,children:[`FormattedTime`,n.jsx(r.a,{className:`header-link`,href:`#formattedtime`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يستخدم هذا المكوّن الواجهتين البرمجيتين `,n.jsx(r.a,{href:`/docs/react-intl/api#formattime`,children:n.jsx(r.code,{children:`formatTime`})}),` و`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),`، وله `,n.jsx(r.code,{children:`props`}),` تقابل `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` المحددة أعلاه، مع القيم الافتراضية التالية:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    hour`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    minute`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`افتراضيًا، سيعرض `,n.jsx(r.code,{children:`<FormattedTime>`}),` الوقت المنسّق داخل `,n.jsx(r.code,{children:`React.Fragment`}),`. وإذا احتجت إلى تخصيص العرض، فيمكنك إما تغليفه بعنصر React آخر (موصى به)، أو تمرير دالة بوصفها العنصر الفرعي.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedTime value={new Date(1459832991883)} />
`})}),`
`,n.jsxs(r.h2,{id:`formattedtimeparts`,children:[`FormattedTimeParts`,n.jsx(r.a,{className:`header-link`,href:`#formattedtimeparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`دعم المتصفحات`,children:n.jsxs(r.p,{children:[`يتطلب هذا
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`
غير المتاحة في المتصفحات الأقدم. يُرجى استخدام `,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`المكتبة
التكميلية`}),` الخاصة بنا إذا كنت تخطط
لدعمها.`]})}),`
`,n.jsxs(r.p,{children:[`يوفّر هذا المكوّن مزيدًا من التخصيص لـ `,n.jsx(r.code,{children:`FormattedTime`}),` عبر السماح للدالة الفرعية بالوصول إلى الأجزاء الأساسية للتاريخ المنسّق. والأجزاء المتاحة مُدرجة `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`هنا`})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`parts`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedTimeParts value={new Date(1459832991883)}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedTimeParts>
`})}),`
`,n.jsxs(r.h2,{id:`formatteddatetimerange`,children:[`FormattedDateTimeRange`,n.jsx(r.a,{className:`header-link`,href:`#formatteddatetimerange`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`دعم المتصفحات`,children:n.jsxs(r.p,{children:[`يتطلب هذا الواجهة البرمجية في المرحلة 3
`,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`Intl.DateTimeFormat.prototype.formatRange`}),`
ذات الدعم المحدود في المتصفحات. يُرجى استخدام `,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`المكتبة
التكميلية`}),` الخاصة بنا إذا كنت تخطط
لدعمها.`]})}),`
`,n.jsxs(r.p,{children:[`يستخدم هذا المكوّن الواجهتين البرمجيتين `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdatetimerange`,children:n.jsx(r.code,{children:`formatDateTimeRange`})}),` و`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),`، وله `,n.jsx(r.code,{children:`props`}),` تقابل `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` المحددة أعلاه`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    from`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    to`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`افتراضيًا، سيعرض `,n.jsx(r.code,{children:`<FormattedDateTimeRange>`}),` الوقت المنسّق داخل `,n.jsx(r.code,{children:`React.Fragment`}),`. وإذا احتجت إلى تخصيص العرض، فيمكنك إما تغليفه بعنصر React آخر (موصى به)، أو تمرير دالة بوصفها العنصر الفرعي.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDateTimeRange
  from={new Date('2020-1-1')}
  to={new Date('2020-1-15')}
/>
`})}),`
`,n.jsxs(r.h2,{id:`formattedrelativetime`,children:[`FormattedRelativeTime`,n.jsx(r.a,{className:`header-link`,href:`#formattedrelativetime`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`دعم المتصفحات`,children:n.jsxs(r.p,{children:[`يتطلب هذا
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`
ذات الدعم المحدود في المتصفحات. يُرجى استخدام `,n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`المكتبة
التكميلية`}),` الخاصة بنا إذا كنت تخطط
لدعمها.`]})}),`
`,n.jsxs(r.p,{children:[`يستخدم هذا المكوّن الواجهة البرمجية `,n.jsx(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:n.jsx(r.code,{children:`formatRelativeTime`})}),`، وله `,n.jsx(r.code,{children:`props`}),` تقابل خيارات التنسيق النسبي التالية:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`RelativeTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  numeric`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'always'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'auto'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  style`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'short'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'narrow'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`أنواع الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` RelativeTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    unit`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Unit`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    updateIntervalInSeconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`افتراضيًا، سيعرض `,n.jsx(r.code,{children:`<FormattedRelativeTime>`}),` الوقت النسبي المنسّق داخل `,n.jsx(r.code,{children:`React.Fragment`}),`. وإذا احتجت إلى تخصيص العرض، فيمكنك إما تغليفه بعنصر React آخر (موصى به)، أو تمرير دالة بوصفها العنصر الفرعي.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={0} numeric="auto" updateIntervalInSeconds={1} />
`})}),`
`,n.jsx(i,{type:`info`,title:`الحد الأقصى للفاصل الزمني`,children:n.jsxs(r.p,{children:[`يمكنك تعديل الحد الأقصى للفاصل الزمني الذي سيُعيد فيه المكوّن العرض عبر ضبط
`,n.jsx(r.code,{children:`updateIntervalInSeconds`}),`. وستؤدي القيمة الزائفة (falsy) إلى إيقاف التحديث
التلقائي. والتحديث ذكي، إذ سيُجدول التحديث التالي في `,n.jsx(r.em,{children:`اللحظة المهمة`}),` التالية.`]})}),`
`,n.jsxs(r.p,{children:[`تُعرَّف `,n.jsx(r.em,{children:`اللحظة المهمة`}),` بأنها القيمة `,n.jsx(r.code,{children:`value`}),` التالية غير الكسرية لتلك الوحدة `,n.jsx(r.code,{children:`unit`}),`. على سبيل المثال:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={-59} updateIntervalInSeconds={1} />
`})}),`
`,n.jsxs(r.p,{children:[`سيعرض هذا في البداية `,n.jsx(r.code,{children:`59 seconds ago`}),`، وبعد ثانية واحدة سيعرض `,n.jsx(r.code,{children:`1 minute ago`}),`، ولن يُعيد العرض حتى تمرّ دقيقة كاملة، فيعرض `,n.jsx(r.code,{children:`2 minutes ago`}),`. ولن يحاول عرض `,n.jsx(r.code,{children:`1.2 minutes ago`}),`.`]}),`
`,n.jsx(i,{type:`caution`,title:`قيد`,children:n.jsxs(r.p,{children:[`لا يمكن تفعيل `,n.jsx(r.code,{children:`updateIntervalInSeconds`}),` لوحدة `,n.jsx(r.code,{children:`unit`}),` أطول من `,n.jsx(r.code,{children:`hour`}),` (أي ليس لـ
`,n.jsx(r.code,{children:`day`}),` و`,n.jsx(r.code,{children:`week`}),` و`,n.jsx(r.code,{children:`quarter`}),` و`,n.jsx(r.code,{children:`year`}),`). ويعود ذلك أساسًا إلى أنه لا معنى لجدولة مهلة
بوحدة `,n.jsx(r.code,{children:`day`}),`، كما أن عدد `,n.jsx(r.code,{children:`ms`}),` في اليوم أكبر من الحد الأقصى للمهلة الذي يقبله
`,n.jsx(r.code,{children:`setTimeout`}),`.`]})}),`
`,n.jsxs(r.h2,{id:`formattednumber`,children:[`FormattedNumber`,n.jsx(r.a,{className:`header-link`,href:`#formattednumber`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يستخدم هذا المكوّن الواجهتين البرمجيتين `,n.jsx(r.a,{href:`/docs/react-intl/api#formatnumber`,children:n.jsx(r.code,{children:`formatNumber`})}),` و`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),`، وله `,n.jsx(r.code,{children:`props`}),` تقابل `,n.jsx(r.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedNumber`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`افتراضيًا، سيعرض `,n.jsx(r.code,{children:`<FormattedNumber>`}),` الرقم المنسّق داخل `,n.jsx(r.code,{children:`React.Fragment`}),`. وإذا احتجت إلى تخصيص العرض، فيمكنك إما تغليفه بعنصر React آخر (موصى به)، أو تمرير دالة بوصفها العنصر الفرعي.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} />
`})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال على تنسيق قيم العملات`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} style="currency" currency="USD" />
`})}),`
`,n.jsx(r.p,{children:n.jsxs(r.strong,{children:[`تنسيق الأرقام باستخدام `,n.jsx(r.code,{children:`unit`})]})}),`
`,n.jsxs(r.p,{children:[`هذا حاليًا جزء من `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:`NumberFormat`}),` في ES2020.
وقد وفّرنا مكتبة تكميلية `,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`هنا`}),`، وتتيح أنواع `,n.jsx(r.code,{children:`react-intl`}),` للمستخدمين تمرير
`,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat#%D8%A7%D9%84%D9%88%D8%AD%D8%AF%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%AF%D8%B9%D9%88%D9%85%D8%A9`,children:`وحدة معتمدة`}),`. على سبيل المثال:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  style="unit"
  unit="kilobyte"
  unitDisplay="narrow"
/>
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  unit="fahrenheit"
  unitDisplay="long"
  style="unit"
/>
`})}),`
`,n.jsxs(r.h2,{id:`formattednumberparts`,children:[`FormattedNumberParts`,n.jsx(r.a,{className:`header-link`,href:`#formattednumberparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`دعم المتصفحات`,children:n.jsxs(r.p,{children:[`يتطلب هذا
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatToParts`,children:`Intl.NumberFormat.prototype.formatToParts`}),`
غير المتاحة في المتصفحات الأقدم. يُرجى استخدام `,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`المكتبة
التكميلية`}),` الخاصة بنا إذا كنت تخطط لدعمها.`]})}),`
`,n.jsxs(r.p,{children:[`يوفّر هذا المكوّن مزيدًا من التخصيص لـ `,n.jsx(r.code,{children:`FormattedNumber`}),` عبر السماح للدالة الفرعية بالوصول إلى الأجزاء الأساسية للرقم المنسّق. والأجزاء المتاحة مُدرجة `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat/formatToParts`,children:`هنا`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`parts`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormatPart`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumberParts value={1000}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedNumberParts>
`})}),`
`,n.jsxs(r.h2,{id:`formattedplural`,children:[`FormattedPlural`,n.jsx(r.a,{className:`header-link`,href:`#formattedplural`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يستخدم هذا المكوّن الواجهة البرمجية `,n.jsx(r.a,{href:`/docs/react-intl/api#formatplural`,children:n.jsx(r.code,{children:`formatPlural`})}),` و`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:n.jsx(r.code,{children:`Intl.PluralRules`})}),`، وله `,n.jsx(r.code,{children:`props`}),` تقابل `,n.jsx(r.code,{children:`Intl.PluralRulesOptions`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` PluralFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`    other`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    zero`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    one`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    two`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    few`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    many`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedPlural`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`افتراضيًا، سيختار `,n.jsx(r.code,{children:`<FormattedPlural>`}),` `,n.jsx(r.a,{href:`http://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html`,children:`فئة جمع`}),` (`,n.jsx(r.code,{children:`zero`}),` أو `,n.jsx(r.code,{children:`one`}),` أو `,n.jsx(r.code,{children:`two`}),` أو `,n.jsx(r.code,{children:`few`}),` أو `,n.jsx(r.code,{children:`many`}),` أو `,n.jsx(r.code,{children:`other`}),`)، ويعرض عنصر React المقابل داخل `,n.jsx(r.code,{children:`React.Fragment`}),`. وإذا احتجت إلى تخصيص العرض، فيمكنك إما تغليفه بعنصر React آخر (موصى به)، أو تمرير دالة بوصفها العنصر الفرعي.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedPlural value={10} one="message" other="messages" />
`})}),`
`,n.jsxs(r.h2,{id:`formattedlist`,children:[`FormattedList`,n.jsx(r.a,{className:`header-link`,href:`#formattedlist`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`دعم المتصفحات`,children:n.jsxs(r.p,{children:[`يتطلب هذا
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`
ذات الدعم المحدود في المتصفحات. يُرجى استخدام `,n.jsx(r.a,{href:`/docs/polyfills/intl-listformat`,children:`المكتبة
التكميلية`}),` الخاصة بنا إذا كنت تخطط لدعمها.`]})}),`
`,n.jsxs(r.p,{children:[`يستخدم هذا المكوّن الواجهة البرمجية `,n.jsx(r.a,{href:`/docs/react-intl/api#formatlist`,children:n.jsx(r.code,{children:`formatList`})}),` و`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`. وتقابل خصائصه `,n.jsx(r.code,{children:`Intl.ListFormatOptions`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunksOrString`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`React`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsxs(r.p,{children:[`عندما تكون اللغة المحلية `,n.jsx(r.code,{children:`en`}),`:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', 'myself', 'I']} />
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', <b>myself</b>, 'I']} />
`})}),`
`,n.jsxs(r.h2,{id:`formattedlistparts`,children:[`FormattedListParts`,n.jsx(r.a,{className:`header-link`,href:`#formattedlistparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`دعم المتصفحات`,children:n.jsxs(r.p,{children:[`يتطلب هذا
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`
ذات الدعم المحدود في المتصفحات. يُرجى استخدام `,n.jsx(r.a,{href:`/docs/polyfills/intl-listformat`,children:`المكتبة
التكميلية`}),` الخاصة بنا إذا كنت تخطط لدعمها.`]})}),`
`,n.jsxs(r.p,{children:[`يستخدم هذا المكوّن الواجهة البرمجية `,n.jsx(r.a,{href:`/docs/react-intl/api#intlshape`,children:n.jsx(r.code,{children:`formatListToParts`})}),` و`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`. وتقابل خصائصه `,n.jsx(r.code,{children:`Intl.ListFormatOptions`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunks`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Array`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`React`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsxs(r.p,{children:[`عندما تكون اللغة المحلية `,n.jsx(r.code,{children:`en`}),`:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedListParts type="conjunction" value={['Me', 'myself', 'I']}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
      {parts[3].value}
      <small>{parts[4].value}</small>
    </>
  )}
</FormattedListParts>
`})}),`
`,n.jsxs(r.h2,{id:`formatteddisplayname`,children:[`FormattedDisplayName`,n.jsx(r.a,{className:`header-link`,href:`#formatteddisplayname`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`دعم المتصفحات`,children:n.jsxs(r.p,{children:[`يتطلب هذا
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:`Intl.DisplayNames`}),`
ذات الدعم المحدود في المتصفحات. يُرجى استخدام `,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`المكتبة
التكميلية`}),` الخاصة بنا إذا كنت تخطط لدعمها.`]})}),`
`,n.jsxs(r.p,{children:[`يستخدم هذا المكوّن `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:n.jsx(r.code,{children:`formatDisplayName`})}),` و`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:n.jsx(r.code,{children:`Intl.DisplayNames`})}),`،
وله `,n.jsx(r.code,{children:`props`}),` تقابل `,n.jsx(r.code,{children:`DisplayNameOptions`}),`. وقد تحتاج إلى `,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`مكتبة تكميلية`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` FormatDisplayNameOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token builtin`,children:`unknown`}),n.jsx(r.span,{className:`token operator`,children:`>`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsxs(r.p,{children:[`عندما تكون اللغة المحلية `,n.jsx(r.code,{children:`en`}),`:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="language" value="zh-Hans-SG" />
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="currency" value="JPY" />
`})}),`
`,n.jsxs(r.h2,{id:`formattedmessage`,children:[`FormattedMessage`,n.jsx(r.a,{className:`header-link`,href:`#formattedmessage`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يستخدم هذا المكوّن الواجهة البرمجية `,n.jsx(r.a,{href:`/docs/react-intl/api#formatmessage`,children:n.jsx(r.code,{children:`formatMessage`})}),`، وله `,n.jsx(r.code,{children:`props`}),` تقابل `,n.jsx(r.a,{href:`#%D9%88%D8%A7%D8%B5%D9%81-%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D9%84%D8%A9`,children:`واصف رسالة`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`الخصائص:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    values`,n.jsx(r.span,{className:`token operator`,children:`:`}),` object`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    tagName`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunks`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`صيغة-الرسائل`,children:[`صيغة الرسائل`,n.jsx(r.a,{className:`header-link`,href:`#صيغة-الرسائل`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تنسيق السلاسل النصية/الرسائل ميزة أساسية في React Intl، وهو مبني على `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU Message Formatting`}),` باستخدام `,n.jsx(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`صيغة ICU`}),`. وتتيح صيغة الرسائل هذه تعريف الرسائل، من البسيطة إلى المعقّدة، وترجمتها، ثم تنسيقها في وقت التشغيل.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`رسالة بسيطة:`})}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`Hello, {name}
`})})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`رسالة معقّدة:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`Hello, {name}, you have {itemCount, plural,
`}),n.jsx(r.span,{className:`code-line`,children:`    =0 {no items}
`}),n.jsx(r.span,{className:`code-line`,children:`    one {# item}
`}),n.jsx(r.span,{className:`code-line`,children:`    other {# items}
`}),n.jsx(r.span,{className:`code-line`,children:`}.
`})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`راجع:`}),` `,n.jsx(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`دليل صيغة الرسائل`}),`.`]}),`
`,n.jsxs(r.h3,{id:`واصف-الرسالة`,children:[`واصف الرسالة`,n.jsx(r.a,{className:`header-link`,href:`#واصف-الرسالة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`لدى React Intl مفهوم واصف الرسالة الذي يُستخدم لتعريف الرسائل/السلاسل النصية الافتراضية لتطبيقك. ولـ `,n.jsx(r.code,{children:`<FormattedMessage>`}),` خصائص تقابل واصف الرسالة. وتعمل واصفات الرسائل جيدًا لتوفير البيانات اللازمة لترجمة السلاسل النصية/الرسائل، وهي تحتوي على الخصائص التالية:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`id`}),`:`]}),` معرّف فريد وثابت للرسالة`]}),`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`description`}),`:`]}),` سياق للمترجم حول كيفية استخدام الرسالة في واجهة المستخدم`]}),`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`defaultMessage`}),`:`]}),` الرسالة الافتراضية (بالإنجليزية على الأرجح)`]}),`
`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  id`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  description`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(i,{type:`info`,title:`تصريف واصفات الرسائل`,children:n.jsxs(r.p,{children:[`يمكن استخدام الحزمتين `,n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`
و`,n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),` لتصريف واصفات
الرسائل المعرَّفة في ملفات JavaScript المصدرية إلى شجرة AST من أجل الأداء.`]})}),`
`,n.jsxs(r.h3,{id:`البدائل-الاحتياطية-لتنسيق-الرسائل`,children:[`البدائل الاحتياطية لتنسيق الرسائل`,n.jsx(r.a,{className:`header-link`,href:`#البدائل-الاحتياطية-لتنسيق-الرسائل`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تبذل الواجهات البرمجية لتنسيق الرسائل جهدًا إضافيًا لتوفير بدائل احتياطية في الحالات الشائعة التي يفشل فيها التنسيق؛ وفي أسوأ الأحوال يجب أن تُعاد دائمًا سلسلة نصية غير فارغة. وإليك خوارزمية الرجوع الاحتياطي لتنسيق الرسائل:`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`البحث عن الرسالة المترجمة عند `,n.jsx(r.code,{children:`id`}),`، الممرَّرة إلى `,n.jsx(r.a,{href:`#intlprovider`,children:n.jsx(r.code,{children:`<IntlProvider>`})}),`، وتنسيقها.`]}),`
`,n.jsxs(r.li,{children:[`الرجوع إلى تنسيق `,n.jsx(r.code,{children:`defaultMessage`}),`.`]}),`
`,n.jsxs(r.li,{children:[`الرجوع إلى المصدر الخام للرسالة المترجمة عند `,n.jsx(r.code,{children:`id`}),`.`]}),`
`,n.jsxs(r.li,{children:[`الرجوع إلى المصدر الخام لـ `,n.jsx(r.code,{children:`defaultMessage`}),`.`]}),`
`,n.jsxs(r.li,{children:[`الرجوع إلى `,n.jsx(r.code,{children:`id`}),` الحرفي للرسالة.`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`الاستخدام`,children:[`الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`افتراضيًا، سيعرض `,n.jsx(r.code,{children:`<FormattedMessage>`}),` السلسلة النصية المنسّقة داخل `,n.jsx(r.code,{children:`<React.Fragment>`}),`. وإذا احتجت إلى تخصيص العرض، فيمكنك إما تغليفه بعنصر React آخر (موصى به)، أو تحديد `,n.jsx(r.code,{children:`tagName`}),` مختلف (مثل `,n.jsx(r.code,{children:`'div'`}),`)، أو تمرير دالة بوصفها العنصر الفرعي.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, {name}!"
  values={{
    name: 'Eric',
  }}
/>
`})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`مثال:`}),` دالة بوصفها العنصر الفرعي`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage id="title">{txt => <h1>{txt}</h1>}</FormattedMessage>
`})}),`
`,n.jsx(i,{type:`info`,title:`رسالة بسيطة`,children:n.jsxs(r.p,{children:[`يمكن أن تكون الرسائل سلاسل نصية بسيطة `,n.jsx(r.em,{children:`من دون`}),` عناصر نائبة، وهذا هو النوع
الأكثر شيوعًا من الرسائل. وهذه الحالة محسَّنة إلى حد كبير، لكنها لا تزال تستفيد
من `,n.jsx(r.a,{href:`#%D8%A7%D9%84%D8%A8%D8%AF%D8%A7%D8%A6%D9%84-%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%8A%D8%A7%D8%B7%D9%8A%D8%A9-%D9%84%D8%AA%D9%86%D8%B3%D9%8A%D9%82-%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D8%A6%D9%84`,children:`إجراء الرجوع الاحتياطي`}),`.`]})}),`
`,n.jsxs(r.h3,{id:`تنسيق-النص-المنسّق-rich-text`,children:[`تنسيق النص المنسّق (Rich Text)`,n.jsx(r.a,{className:`header-link`,href:`#تنسيق-النص-المنسّق-rich-text`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`بالنسبة إلى الواصفات محددة الأنواع، يستنتج عقد `,n.jsx(r.code,{children:`MessageTag`}),` نوع معامل دالة رد النداء بأنه
`,n.jsx(r.code,{children:`React.ReactNode[]`}),`؛ فلا حاجة إلى تعليق توضيحي لنوع دالة رد النداء:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`FormattedMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageTag`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` greeting `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`defineMessage`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`b`,n.jsx(r.span,{className:`token operator`,children:`:`}),` MessageTag`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'greeting'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello <b>world</b>'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`typed`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`Greeting`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),`
`]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsxs(r.span,{className:`token spread`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`greeting`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`values`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token function-variable function`,children:`b`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`يدعم `,n.jsx(r.code,{children:`<FormattedMessage>`}),` أيضًا تنسيق النص المنسّق عبر تحديد وسم XML في الرسالة، ثم معالجة ذلك الوسم في الخاصية `,n.jsx(r.code,{children:`values`}),`. وإليك مثالًا:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, <b>Eric</b> {icon}"
  values={{
    b: chunks => <b>{chunks}</b>,
    icon: <svg />,
  }}
/>
`})}),`
`,n.jsx(r.p,{children:`من خلال السماح بتضمين وسوم XML، نريد التأكد من عدم فقدان المعلومات السياقية عندما تحتاج إلى تنسيق جزء من السلسلة النصية. وفي مثال أكثر تعقيدًا مثل:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        className="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong className="important">{chunks}</strong>,
  }}
/>
`})}),`
`,n.jsxs(r.h3,{id:`دالة-بوصفها-العنصر-الفرعي`,children:[`دالة بوصفها العنصر الفرعي`,n.jsx(r.a,{className:`header-link`,href:`#دالة-بوصفها-العنصر-الفرعي`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`بما أن تنسيق النص المنسّق يتيح تضمين `,n.jsx(r.code,{children:`ReactElement`}),`، ففي حالة الدالة بوصفها العنصر الفرعي ستستقبل الدالة أجزاء الرسالة المنسّقة بوصفها معاملًا واحدًا.`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        className="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong className="important">{chunks}</strong>,
  }}
>
  {chunks => <h2>{chunks}</h2>}
</FormattedMessage>
`})}),`
`,n.jsxs(r.p,{children:[`يُترجَم النص المنسّق كله معًا، مما ينتج ناتجًا أعلى جودة. كما يحقق هذا تكافؤًا في الميزات مع مكتبات الترجمة الأخرى، مثل `,n.jsx(r.a,{href:`https://projectfluent.org/`,children:`fluent`}),` من Mozilla (باستخدام مفهوم `,n.jsx(r.code,{children:`overlays`}),`).`]}),`
`,n.jsxs(r.p,{children:[`ويتيح توسيع هذا أيضًا للمستخدمين إمكانية استخدام صيغ أخرى للنص المنسّق، مثل `,n.jsx(r.a,{href:`https://daringfireball.net/projects/markdown/`,children:`Markdown`}),`.`]}),`
`,n.jsxs(r.h2,{id:`formattedduration`,children:[`FormattedDuration`,n.jsx(r.a,{className:`header-link`,href:`#formattedduration`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يعرض مدة زمنية باستخدام `,n.jsx(r.a,{href:`./api#formatduration`,children:n.jsx(r.code,{children:`formatDuration`})}),`. وقيمة `,n.jsx(r.code,{children:`value`}),` الخاصة به
كائن يحتوي على وحدات المدة. ويمكن توفير خيارات التنسيق بوصفها
خصائص، أو اختيارها عبر `,n.jsx(r.code,{children:`format`}),` من `,n.jsx(r.code,{children:`formats.duration`}),` الخاصة بالمزوّد.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlProvider`}),` locale`,n.jsx(r.span,{className:`token operator`,children:`=`}),n.jsx(r.span,{className:`token string`,children:`"en"`}),` formats`,n.jsx(r.span,{className:`token operator`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`clock`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`style`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`hours`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`format`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`clock`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` seconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`42`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsxs(r.span,{className:`token special-attr`,children:[n.jsx(r.span,{className:`token attr-name`,children:`style`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),n.jsx(r.span,{className:`token value css language-css`,children:`long`}),n.jsx(r.span,{className:`token punctuation`,children:`"`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`IntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`من دون دالة عرض، يستخدم المكوّن `,n.jsx(r.code,{children:`textComponent`}),` الخاص بالمزوّد
(أو جزء React fragment). ويتحدّث عند تغيّر اللغة المحلية أو التنسيقات.
ويلزم توفّر دعم أصلي لـ `,n.jsx(r.code,{children:`Intl.DurationFormat`}),` أو
`,n.jsxs(r.a,{href:`/docs/polyfills/intl-durationformat`,children:[`المكتبة التكميلية `,n.jsx(r.code,{children:`@formatjs/intl-durationformat`})]}),`.`]}),`
`,n.jsxs(r.h2,{id:`formatteddurationparts`,children:[`FormattedDurationParts`,n.jsx(r.a,{className:`header-link`,href:`#formatteddurationparts`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يستدعي `,n.jsx(r.a,{href:`./api#formatdurationtoparts`,children:n.jsx(r.code,{children:`formatDurationToParts`})}),` بالخصائص نفسها
التي يستخدمها `,n.jsx(r.code,{children:`FormattedDuration`}),`. ويلزم توفير دالة بوصفها عنصرًا فرعيًا، وتستقبل الأجزاء
المترجَمة وفق اللغة المحلية، بما في ذلك البيانات الوصفية لوحدات المدة في الأجزاء الرقمية.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` seconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`42`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsxs(r.span,{className:`token special-attr`,children:[n.jsx(r.span,{className:`token attr-name`,children:`style`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),n.jsx(r.span,{className:`token value css language-css`,children:`long`}),n.jsx(r.span,{className:`token punctuation`,children:`"`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parts `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`span`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`      `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parts`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`map`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`part`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` index`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        part`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`type`}),` `,n.jsx(r.span,{className:`token operator`,children:`===`}),` `,n.jsx(r.span,{className:`token string`,children:`'integer'`}),` `,n.jsx(r.span,{className:`token operator`,children:`?`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`b`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`key`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`index`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`part`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`value`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`b`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),` `,n.jsx(r.span,{className:`token operator`,children:`:`}),` part`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`value`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`span`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};