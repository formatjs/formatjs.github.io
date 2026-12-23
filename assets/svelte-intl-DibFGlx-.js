import{n as e,t}from"./index-DowCoH6o.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`توفر هذه المكتبة روابط FormatJS الخاصة بالتدويل لإطار Svelte 5.`}),`
`,(0,n.jsxs)(r.h2,{id:`التثبيت`,children:[`التثبيت`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-S`}),` @formatjs/svelte-intl
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`أنشئ نسخة intl ووفّرها لشجرة المكوّنات باستخدام `,(0,n.jsx)(r.a,{href:`https://svelte.dev/docs/svelte/context`,children:`واجهة Context البرمجية`}),` في Svelte.`]}),`
`,(0,n.jsxs)(r.h3,{id:`إعداد-المزوّد-provider`,children:[`إعداد المزوّد (Provider)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#إعداد-المزوّد-provider`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`في المكوّن الجذري (مثل `,(0,n.jsx)(r.code,{children:`App.svelte`}),`):`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {createIntl, provideIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = createIntl({
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    locale: 'en',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    defaultLocale: 'en',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    messages: {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      greeting: 'Hello, {name}!',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    },
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  })
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  provideIntl(intl)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<slot />
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`استهلاك-intl`,children:[`استهلاك intl`,(0,n.jsx)(r.a,{className:`header-link`,href:`#استهلاك-intl`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`في أي مكوّن متفرّع، استخدم `,(0,n.jsx)(r.code,{children:`useIntl()`}),` للوصول إلى الكائن intl:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  {intl.formatMessage({id: 'greeting'}, {name: 'World'})}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  {intl.formatNumber(1000, {style: 'currency', currency: 'USD'})}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  {intl.formatDate(new Date(), {dateStyle: 'full'})}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</p>
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`راجع `,(0,n.jsx)(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` للاطلاع على القائمة الكاملة لدوال `,(0,n.jsx)(r.code,{children:`IntlShape`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`الاستخدام-المستقل-من-دون-سياق`,children:[`الاستخدام المستقل (من دون سياق)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستخدام-المستقل-من-دون-سياق`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يمكنك أيضًا استخدام `,(0,n.jsx)(r.code,{children:`createIntl`}),` مباشرةً دون سياق Svelte، وهو أمر مفيد لملفات الأدوات المساعدة أو الشيفرة العاملة من جهة الخادم:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`createIntl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` createIntlCache`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` cache `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntlCache`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` intl `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    defaultLocale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    messages`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`greeting`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello, {name}!'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`  cache
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'greeting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`name`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'World'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`تنسيق-النص-المنسّق--html`,children:[`تنسيق النص المنسّق / HTML`,(0,n.jsx)(r.a,{className:`header-link`,href:`#تنسيق-النص-المنسّق--html`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`على عكس `,(0,n.jsx)(r.code,{children:`react-intl`}),` التي تستخدم عناصر React للنص المنسّق، لا يملك Svelte نوعًا مشابهًا لـ VNode. لذا يوجد نهجان:`]}),`
`,(0,n.jsxs)(r.h3,{id:`استخدام-html-بسيط`,children:[`استخدام `,(0,n.jsx)(r.code,{children:`{@html}`}),` (بسيط)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#استخدام-html-بسيط`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`استخدم `,(0,n.jsx)(r.code,{children:`{@html}`}),` لعرض HTML الذي تُعيده `,(0,n.jsx)(r.code,{children:`formatMessage`}),`:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  // Message: "Welcome, <b>{name}</b>!"
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  {@html intl.formatMessage(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {id: 'welcome', defaultMessage: 'Welcome, <b>{name}</b>!'},
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {name: userName}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  )}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</p>
`})]})}),`
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsxs)(r.p,{children:[`يعرض `,(0,n.jsx)(r.code,{children:`{@html}`}),` شيفرة HTML دون تهريب (unescaped). تأكد من أن القيم المُدرجة موثوقة أو
مُعقَّمة لتجنّب ثغرات XSS.`]})}),`
`,(0,n.jsxs)(r.h3,{id:`استخدام-دوال-الاستدعاء-للنص-المنسّق-آمن`,children:[`استخدام دوال الاستدعاء للنص المنسّق (آمن)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#استخدام-دوال-الاستدعاء-للنص-المنسّق-آمن`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`للحصول على نص منسّق آمن من XSS، استخدم دوال رد النداء الخاصة بالوسوم في `,(0,n.jsx)(r.code,{children:`formatMessage`}),` لتقسيم الرسالة إلى أجزاء، ثم اعرض كل جزء باستخدام ترميز Svelte:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  // Message: "Read the <link>docs</link> for more info."
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const parts = intl.formatMessage(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      id: 'info',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      defaultMessage: 'Read the <link>docs</link> for more info.',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    },
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:'      link: (chunks) => `<a href="/docs">${chunks}</a>`,\n'}),(0,n.jsx)(r.span,{className:`code-line`,children:`    }
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  )
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>{@html parts}</p>
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`بما أن `,(0,n.jsx)(r.code,{children:`T = string`}),` في `,(0,n.jsx)(r.code,{children:`@formatjs/svelte-intl`}),`، فإن دوال رد النداء الخاصة بوسوم النص المنسّق تستقبل سلاسل نصية وتُعيد سلاسل نصية. وستظل بحاجة إلى `,(0,n.jsx)(r.code,{children:`{@html}`}),` لعرض النتيجة، لكن بنية الرسالة تبقى محفوظة للمترجمين.`]}),`
`,(0,n.jsxs)(r.h2,{id:`التصريح-عن-الرسائل`,children:[`التصريح عن الرسائل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التصريح-عن-الرسائل`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`استخدم `,(0,n.jsx)(r.code,{children:`defineMessages`}),` و`,(0,n.jsx)(r.code,{children:`defineMessage`}),` لأغراض التحليل الثابت والاستخراج:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {defineMessages, useIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const messages = defineMessages({
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    greeting: {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      id: 'app.greeting',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      defaultMessage: 'Hello, {name}!',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      description: 'Greeting shown on homepage',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    },
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    farewell: {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      id: 'app.farewell',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      defaultMessage: 'Goodbye!',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    },
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  })
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<h1>{intl.formatMessage(messages.greeting, {name: 'World'})}</h1>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>{intl.formatMessage(messages.farewell)}</p>
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`مرجع-واجهة-البرمجة`,children:[`مرجع واجهة البرمجة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#مرجع-واجهة-البرمجة`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`التصدير`}),(0,n.jsx)(r.th,{children:`الوصف`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`provideIntl`})}),(0,n.jsxs)(r.td,{children:[`يضبط سياق intl عبر `,(0,n.jsx)(r.code,{children:`setContext`}),` في Svelte. استدعِه في مكوّن أب.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`useIntl`})}),(0,n.jsxs)(r.td,{children:[`يجلب سياق intl عبر `,(0,n.jsx)(r.code,{children:`getContext`}),` في Svelte. استدعِه في مكوّن متفرّع.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`intlKey`})}),(0,n.jsx)(r.td,{children:`قيمة Symbol المستخدمة مفتاحًا للسياق.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`createIntl`})}),(0,n.jsxs)(r.td,{children:[`ينشئ نسخة من `,(0,n.jsx)(r.code,{children:`IntlShape`}),`. مُعاد تصديره من `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),`.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`createIntlCache`})}),(0,n.jsxs)(r.td,{children:[`ينشئ ذاكرة تخزين مؤقت لـ `,(0,n.jsx)(r.code,{children:`createIntl`}),`. مُعاد تصديره من `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),`.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`defineMessages`})}),(0,n.jsx)(r.td,{children:`دالة هوية (identity) لأدوات استخراج الرسائل.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`defineMessage`})}),(0,n.jsx)(r.td,{children:`دالة هوية لاستخراج رسالة واحدة.`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`يُعاد أيضًا تصدير جميع الأنواع وأصناف الأخطاء من `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`الأدوات`,children:[`الأدوات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الأدوات`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تدعم سلسلة أدوات `,(0,n.jsx)(r.code,{children:`formatjs`}),` ملفات `,(0,n.jsx)(r.code,{children:`.svelte`}),`:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`: تعمل مع ملفات `,(0,n.jsx)(r.code,{children:`.svelte`}),` عبر `,(0,n.jsx)(r.code,{children:`eslint-plugin-svelte`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`: تدعم استخراج الرسائل من ملفات SFC بامتداد `,(0,n.jsx)(r.code,{children:`.svelte`}),` (من كتل `,(0,n.jsx)(r.code,{children:`<script>`}),` ومن تعابير القوالب على حدٍّ سواء).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`: تصرّف الرسائل أثناء التجميع لـ `,(0,n.jsx)(r.code,{children:`babel`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`: تصرّف الرسائل أثناء التجميع لـ `,(0,n.jsx)(r.code,{children:`TypeScript`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`استخراج-الرسائل`,children:[`استخراج الرسائل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#استخراج-الرسائل`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatjs extract `,(0,n.jsx)(r.span,{className:`token string`,children:`"src/**/*.{ts,svelte}"`}),` --out-file lang.json
`]})})}),`
`,(0,n.jsx)(r.p,{children:`تستخرج CLI الرسائل من:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`كتل `,(0,n.jsx)(r.code,{children:`<script>`}),` و`,(0,n.jsx)(r.code,{children:`<script module>`})]}),`
`,(0,n.jsxs)(r.li,{children:[`تعابير القوالب: `,(0,n.jsx)(r.code,{children:`{intl.formatMessage(...)}`}),`، وربط السمات، و`,(0,n.jsx)(r.code,{children:`{#if}`}),`، و`,(0,n.jsx)(r.code,{children:`{#each}`}),`، و`,(0,n.jsx)(r.code,{children:`{@const}`}),`، وغيرها.`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`الرسائل-محدَّدة-الأنواع-والانتقال`,children:[`الرسائل محدَّدة الأنواع والانتقال`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الرسائل-محدَّدة-الأنواع-والانتقال`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يتطلب الإصدار 2 استخدام TypeScript 5.4 أو أحدث. وتتشارك الدوال المساعدة للرسائل الآن
عقود `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),`. والواصفات المُعادة وعناصر الفهرس للقراءة فقط؛
لذا أنشئ واصفًا جديدًا بدلًا من تعديل واصف موجود.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`defineMessage`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`readonly`}),` count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, number} items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`typed`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`يُرفق `,(0,n.jsx)(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` عقد قيم منفصلًا
بكل عنصر من عناصر الفهرس. وتُعيد الدوال المساعدة الكائنات الأصلية في وقت التشغيل.
ويصرّح النوع المعمّم عن العقد فقط؛ ولا يحلّل القيم الحرفية لرسائل ICU.`]}),`
`,(0,n.jsxs)(r.p,{children:[`بالنسبة إلى `,(0,n.jsx)(r.code,{children:`formatMessage`}),` و`,(0,n.jsx)(r.code,{children:`$t`}),`، يكون النوع المعمّم الأول هو عقد القيم،
والثاني هو نوع الناتج المنسّق. انقل أي نوع معمّم موجود للناتج إلى الموضع
الثاني. ومن دون أنواع معمّمة، تحتفظ الواصفات محدَّدة الأنواع بفحوصها، بينما تبقى الواصفات
العادية غير المسجَّلة متساهلة. يستخدم Vue ناتج VNode المُعدّ لديه؛
أما Svelte فيستخدم السلاسل النصية.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};