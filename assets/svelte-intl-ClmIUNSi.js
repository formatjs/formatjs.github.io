import{n as e,t}from"./index-BdsAH8Df.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`توفر هذه المكتبة روابط FormatJS الخاصة بالتدويل لإطار Svelte 5.`}),`
`,n.jsxs(r.h2,{id:`التثبيت`,children:[`التثبيت`,n.jsx(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-S`}),` @formatjs/svelte-intl
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`أنشئ نسخة intl ووفّرها لشجرة المكوّنات باستخدام `,n.jsx(r.a,{href:`https://svelte.dev/docs/svelte/context`,children:`واجهة Context البرمجية`}),` في Svelte.`]}),`
`,n.jsxs(r.h3,{id:`إعداد-المزوّد-provider`,children:[`إعداد المزوّد (Provider)`,n.jsx(r.a,{className:`header-link`,href:`#إعداد-المزوّد-provider`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`في المكوّن الجذري (مثل `,n.jsx(r.code,{children:`App.svelte`}),`):`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {createIntl, provideIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = createIntl({
`}),n.jsx(r.span,{className:`code-line`,children:`    locale: 'en',
`}),n.jsx(r.span,{className:`code-line`,children:`    defaultLocale: 'en',
`}),n.jsx(r.span,{className:`code-line`,children:`    messages: {
`}),n.jsx(r.span,{className:`code-line`,children:`      greeting: 'Hello, {name}!',
`}),n.jsx(r.span,{className:`code-line`,children:`    },
`}),n.jsx(r.span,{className:`code-line`,children:`  })
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  provideIntl(intl)
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<slot />
`})]})}),`
`,n.jsxs(r.h3,{id:`استهلاك-intl`,children:[`استهلاك intl`,n.jsx(r.a,{className:`header-link`,href:`#استهلاك-intl`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`في أي مكوّن متفرّع، استخدم `,n.jsx(r.code,{children:`useIntl()`}),` للوصول إلى الكائن intl:`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<p>
`}),n.jsx(r.span,{className:`code-line`,children:`  {intl.formatMessage({id: 'greeting'}, {name: 'World'})}
`}),n.jsx(r.span,{className:`code-line`,children:`</p>
`}),n.jsx(r.span,{className:`code-line`,children:`<p>
`}),n.jsx(r.span,{className:`code-line`,children:`  {intl.formatNumber(1000, {style: 'currency', currency: 'USD'})}
`}),n.jsx(r.span,{className:`code-line`,children:`</p>
`}),n.jsx(r.span,{className:`code-line`,children:`<p>
`}),n.jsx(r.span,{className:`code-line`,children:`  {intl.formatDate(new Date(), {dateStyle: 'full'})}
`}),n.jsx(r.span,{className:`code-line`,children:`</p>
`})]})}),`
`,n.jsxs(r.p,{children:[`راجع `,n.jsx(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` للاطلاع على القائمة الكاملة لدوال `,n.jsx(r.code,{children:`IntlShape`}),`.`]}),`
`,n.jsxs(r.h3,{id:`الاستخدام-المستقل-من-دون-سياق`,children:[`الاستخدام المستقل (من دون سياق)`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام-المستقل-من-دون-سياق`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يمكنك أيضًا استخدام `,n.jsx(r.code,{children:`createIntl`}),` مباشرةً دون سياق Svelte، وهو أمر مفيد لملفات الأدوات المساعدة أو الشيفرة العاملة من جهة الخادم:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`createIntl`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` createIntlCache`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` cache `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntlCache`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` intl `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    defaultLocale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`greeting`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello, {name}!'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`  cache
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'greeting'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`name`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'World'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`تنسيق-النص-المنسّق--html`,children:[`تنسيق النص المنسّق / HTML`,n.jsx(r.a,{className:`header-link`,href:`#تنسيق-النص-المنسّق--html`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`على عكس `,n.jsx(r.code,{children:`react-intl`}),` التي تستخدم عناصر React للنص المنسّق، لا يملك Svelte نوعًا مشابهًا لـ VNode. لذا يوجد نهجان:`]}),`
`,n.jsxs(r.h3,{id:`استخدام-html-بسيط`,children:[`استخدام `,n.jsx(r.code,{children:`{@html}`}),` (بسيط)`,n.jsx(r.a,{className:`header-link`,href:`#استخدام-html-بسيط`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`استخدم `,n.jsx(r.code,{children:`{@html}`}),` لعرض HTML الذي تُعيده `,n.jsx(r.code,{children:`formatMessage`}),`:`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),n.jsx(r.span,{className:`code-line`,children:`  // Message: "Welcome, <b>{name}</b>!"
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<p>
`}),n.jsx(r.span,{className:`code-line`,children:`  {@html intl.formatMessage(
`}),n.jsx(r.span,{className:`code-line`,children:`    {id: 'welcome', defaultMessage: 'Welcome, <b>{name}</b>!'},
`}),n.jsx(r.span,{className:`code-line`,children:`    {name: userName}
`}),n.jsx(r.span,{className:`code-line`,children:`  )}
`}),n.jsx(r.span,{className:`code-line`,children:`</p>
`})]})}),`
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[`يعرض `,n.jsx(r.code,{children:`{@html}`}),` شيفرة HTML دون تهريب (unescaped). تأكد من أن القيم المُدرجة موثوقة أو
مُعقَّمة لتجنّب ثغرات XSS.`]})}),`
`,n.jsxs(r.h3,{id:`استخدام-دوال-الاستدعاء-للنص-المنسّق-آمن`,children:[`استخدام دوال الاستدعاء للنص المنسّق (آمن)`,n.jsx(r.a,{className:`header-link`,href:`#استخدام-دوال-الاستدعاء-للنص-المنسّق-آمن`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`للحصول على نص منسّق آمن من XSS، استخدم دوال رد النداء الخاصة بالوسوم في `,n.jsx(r.code,{children:`formatMessage`}),` لتقسيم الرسالة إلى أجزاء، ثم اعرض كل جزء باستخدام ترميز Svelte:`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),n.jsx(r.span,{className:`code-line`,children:`  // Message: "Read the <link>docs</link> for more info."
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const parts = intl.formatMessage(
`}),n.jsx(r.span,{className:`code-line`,children:`    {
`}),n.jsx(r.span,{className:`code-line`,children:`      id: 'info',
`}),n.jsx(r.span,{className:`code-line`,children:`      defaultMessage: 'Read the <link>docs</link> for more info.',
`}),n.jsx(r.span,{className:`code-line`,children:`    },
`}),n.jsx(r.span,{className:`code-line`,children:`    {
`}),n.jsx(r.span,{className:`code-line`,children:'      link: (chunks) => `<a href="/docs">${chunks}</a>`,\n'}),n.jsx(r.span,{className:`code-line`,children:`    }
`}),n.jsx(r.span,{className:`code-line`,children:`  )
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<p>{@html parts}</p>
`})]})}),`
`,n.jsxs(r.p,{children:[`بما أن `,n.jsx(r.code,{children:`T = string`}),` في `,n.jsx(r.code,{children:`@formatjs/svelte-intl`}),`، فإن دوال رد النداء الخاصة بوسوم النص المنسّق تستقبل سلاسل نصية وتُعيد سلاسل نصية. وستظل بحاجة إلى `,n.jsx(r.code,{children:`{@html}`}),` لعرض النتيجة، لكن بنية الرسالة تبقى محفوظة للمترجمين.`]}),`
`,n.jsxs(r.h2,{id:`التصريح-عن-الرسائل`,children:[`التصريح عن الرسائل`,n.jsx(r.a,{className:`header-link`,href:`#التصريح-عن-الرسائل`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`استخدم `,n.jsx(r.code,{children:`defineMessages`}),` و`,n.jsx(r.code,{children:`defineMessage`}),` لأغراض التحليل الثابت والاستخراج:`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {defineMessages, useIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const messages = defineMessages({
`}),n.jsx(r.span,{className:`code-line`,children:`    greeting: {
`}),n.jsx(r.span,{className:`code-line`,children:`      id: 'app.greeting',
`}),n.jsx(r.span,{className:`code-line`,children:`      defaultMessage: 'Hello, {name}!',
`}),n.jsx(r.span,{className:`code-line`,children:`      description: 'Greeting shown on homepage',
`}),n.jsx(r.span,{className:`code-line`,children:`    },
`}),n.jsx(r.span,{className:`code-line`,children:`    farewell: {
`}),n.jsx(r.span,{className:`code-line`,children:`      id: 'app.farewell',
`}),n.jsx(r.span,{className:`code-line`,children:`      defaultMessage: 'Goodbye!',
`}),n.jsx(r.span,{className:`code-line`,children:`    },
`}),n.jsx(r.span,{className:`code-line`,children:`  })
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<h1>{intl.formatMessage(messages.greeting, {name: 'World'})}</h1>
`}),n.jsx(r.span,{className:`code-line`,children:`<p>{intl.formatMessage(messages.farewell)}</p>
`})]})}),`
`,n.jsxs(r.h2,{id:`مرجع-واجهة-البرمجة`,children:[`مرجع واجهة البرمجة`,n.jsx(r.a,{className:`header-link`,href:`#مرجع-واجهة-البرمجة`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`التصدير`}),n.jsx(r.th,{children:`الوصف`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`provideIntl`})}),n.jsxs(r.td,{children:[`يضبط سياق intl عبر `,n.jsx(r.code,{children:`setContext`}),` في Svelte. استدعِه في مكوّن أب.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`useIntl`})}),n.jsxs(r.td,{children:[`يجلب سياق intl عبر `,n.jsx(r.code,{children:`getContext`}),` في Svelte. استدعِه في مكوّن متفرّع.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`intlKey`})}),n.jsx(r.td,{children:`قيمة Symbol المستخدمة مفتاحًا للسياق.`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`createIntl`})}),n.jsxs(r.td,{children:[`ينشئ نسخة من `,n.jsx(r.code,{children:`IntlShape`}),`. مُعاد تصديره من `,n.jsx(r.code,{children:`@formatjs/intl`}),`.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`createIntlCache`})}),n.jsxs(r.td,{children:[`ينشئ ذاكرة تخزين مؤقت لـ `,n.jsx(r.code,{children:`createIntl`}),`. مُعاد تصديره من `,n.jsx(r.code,{children:`@formatjs/intl`}),`.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`defineMessages`})}),n.jsx(r.td,{children:`دالة هوية (identity) لأدوات استخراج الرسائل.`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`defineMessage`})}),n.jsx(r.td,{children:`دالة هوية لاستخراج رسالة واحدة.`})]})]})]}),`
`,n.jsxs(r.p,{children:[`يُعاد أيضًا تصدير جميع الأنواع وأصناف الأخطاء من `,n.jsx(r.code,{children:`@formatjs/intl`}),`.`]}),`
`,n.jsxs(r.h2,{id:`الأدوات`,children:[`الأدوات`,n.jsx(r.a,{className:`header-link`,href:`#الأدوات`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تدعم سلسلة أدوات `,n.jsx(r.code,{children:`formatjs`}),` ملفات `,n.jsx(r.code,{children:`.svelte`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`: تعمل مع ملفات `,n.jsx(r.code,{children:`.svelte`}),` عبر `,n.jsx(r.code,{children:`eslint-plugin-svelte`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`: تدعم استخراج الرسائل من ملفات SFC بامتداد `,n.jsx(r.code,{children:`.svelte`}),` (من كتل `,n.jsx(r.code,{children:`<script>`}),` ومن تعابير القوالب على حدٍّ سواء).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`: تصرّف الرسائل أثناء التجميع لـ `,n.jsx(r.code,{children:`babel`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`: تصرّف الرسائل أثناء التجميع لـ `,n.jsx(r.code,{children:`TypeScript`}),`.`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`استخراج-الرسائل`,children:[`استخراج الرسائل`,n.jsx(r.a,{className:`header-link`,href:`#استخراج-الرسائل`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,svelte}"`}),` --out-file lang.json
`]})})}),`
`,n.jsx(r.p,{children:`تستخرج CLI الرسائل من:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`كتل `,n.jsx(r.code,{children:`<script>`}),` و`,n.jsx(r.code,{children:`<script module>`})]}),`
`,n.jsxs(r.li,{children:[`تعابير القوالب: `,n.jsx(r.code,{children:`{intl.formatMessage(...)}`}),`، وربط السمات، و`,n.jsx(r.code,{children:`{#if}`}),`، و`,n.jsx(r.code,{children:`{#each}`}),`، و`,n.jsx(r.code,{children:`{@const}`}),`، وغيرها.`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`الرسائل-محدَّدة-الأنواع-والانتقال`,children:[`الرسائل محدَّدة الأنواع والانتقال`,n.jsx(r.a,{className:`header-link`,href:`#الرسائل-محدَّدة-الأنواع-والانتقال`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يتطلب الإصدار 2 استخدام TypeScript 5.4 أو أحدث. وتتشارك الدوال المساعدة للرسائل الآن
عقود `,n.jsx(r.code,{children:`@formatjs/intl`}),`. والواصفات المُعادة وعناصر الفهرس للقراءة فقط؛
لذا أنشئ واصفًا جديدًا بدلًا من تعديل واصف موجود.`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`defineMessage`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`readonly`}),` count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'items'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, number} items'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`typed`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`يُرفق `,n.jsx(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` عقد قيم منفصلًا
بكل عنصر من عناصر الفهرس. وتُعيد الدوال المساعدة الكائنات الأصلية في وقت التشغيل.
ويصرّح النوع المعمّم عن العقد فقط؛ ولا يحلّل القيم الحرفية لرسائل ICU.`]}),`
`,n.jsxs(r.p,{children:[`بالنسبة إلى `,n.jsx(r.code,{children:`formatMessage`}),` و`,n.jsx(r.code,{children:`$t`}),`، يكون النوع المعمّم الأول هو عقد القيم،
والثاني هو نوع الناتج المنسّق. انقل أي نوع معمّم موجود للناتج إلى الموضع
الثاني. ومن دون أنواع معمّمة، تحتفظ الواصفات محدَّدة الأنواع بفحوصها، بينما تبقى الواصفات
العادية غير المسجَّلة متساهلة. يستخدم Vue ناتج VNode المُعدّ لديه؛
أما Svelte فيستخدم السلاسل النصية.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};