import{n as e,t}from"./index-awfBsjAX.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`이 라이브러리는 Svelte 5용 FormatJS 국제화 바인딩을 제공합니다.`}),`
`,(0,n.jsxs)(r.h2,{id:`설치`,children:[`설치`,(0,n.jsx)(r.a,{className:`header-link`,href:`#설치`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-S`}),` @formatjs/svelte-intl
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`사용법`,children:[`사용법`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용법`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`intl 인스턴스를 만들고 Svelte의 `,(0,n.jsx)(r.a,{href:`https://svelte.dev/docs/svelte/context`,children:`컨텍스트 API`}),`를 사용해 컴포넌트 트리에 제공합니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`프로바이더-설정`,children:[`프로바이더 설정`,(0,n.jsx)(r.a,{className:`header-link`,href:`#프로바이더-설정`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`루트 컴포넌트(예: `,(0,n.jsx)(r.code,{children:`App.svelte`}),`)에서 다음과 같이 설정합니다.`]}),`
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
`,(0,n.jsxs)(r.h3,{id:`intl-사용`,children:[`intl 사용`,(0,n.jsx)(r.a,{className:`header-link`,href:`#intl-사용`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`하위 컴포넌트 어디서든 `,(0,n.jsx)(r.code,{children:`useIntl()`}),`을 사용해 intl 객체에 접근할 수 있습니다.`]}),`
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
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`IntlShape`}),`의 전체 메서드 목록은 `,(0,n.jsx)(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),`을 참고하세요.`]}),`
`,(0,n.jsxs)(r.h3,{id:`독립-실행-방식컨텍스트-없이-사용`,children:[`독립 실행 방식(컨텍스트 없이 사용)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#독립-실행-방식컨텍스트-없이-사용`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Svelte 컨텍스트 없이 `,(0,n.jsx)(r.code,{children:`createIntl`}),`을 직접 사용할 수도 있습니다. 유틸리티 파일이나 서버 측 코드에서 유용합니다.`]}),`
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
`,(0,n.jsxs)(r.h2,{id:`리치-텍스트-및-html-포맷팅`,children:[`리치 텍스트 및 HTML 포맷팅`,(0,n.jsx)(r.a,{className:`header-link`,href:`#리치-텍스트-및-html-포맷팅`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`리치 텍스트에 React 요소를 사용하는 `,(0,n.jsx)(r.code,{children:`react-intl`}),`과 달리 Svelte에는 VNode에 해당하는 타입이 없습니다. 다음 두 가지 방법을 사용할 수 있습니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`html-사용간단한-방법`,children:[(0,n.jsx)(r.code,{children:`{@html}`}),` 사용(간단한 방법)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#html-사용간단한-방법`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{@html}`}),`을 사용해 `,(0,n.jsx)(r.code,{children:`formatMessage`}),`가 반환한 HTML을 렌더링합니다.`]}),`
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
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{@html}`}),`은 HTML을 이스케이프하지 않고 렌더링합니다. XSS 취약점을 방지하려면
신뢰할 수 있는 값만 삽입하거나 삽입 전에 위험한 내용을 제거하세요.`]})}),`
`,(0,n.jsxs)(r.h3,{id:`리치-텍스트-콜백-사용안전한-방법`,children:[`리치 텍스트 콜백 사용(안전한 방법)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#리치-텍스트-콜백-사용안전한-방법`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`XSS로부터 안전하게 리치 텍스트를 처리하려면 `,(0,n.jsx)(r.code,{children:`formatMessage`}),`의 태그 콜백을 사용해 메시지를 여러 부분으로 나눈 다음 Svelte 마크업으로 각 부분을 렌더링합니다.`]}),`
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
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`@formatjs/svelte-intl`}),`에서는 `,(0,n.jsx)(r.code,{children:`T = string`}),`이므로 리치 텍스트 태그 콜백은 문자열을 받아 문자열을 반환합니다. 결과를 렌더링하려면 여전히 `,(0,n.jsx)(r.code,{children:`{@html}`}),`이 필요하지만 번역가가 볼 수 있도록 메시지 구조가 유지됩니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`메시지-선언`,children:[`메시지 선언`,(0,n.jsx)(r.a,{className:`header-link`,href:`#메시지-선언`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`정적 분석과 메시지 추출에는 `,(0,n.jsx)(r.code,{children:`defineMessages`}),`와 `,(0,n.jsx)(r.code,{children:`defineMessage`}),`를 사용합니다.`]}),`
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
`,(0,n.jsxs)(r.h2,{id:`api-레퍼런스`,children:[`API 레퍼런스`,(0,n.jsx)(r.a,{className:`header-link`,href:`#api-레퍼런스`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`내보내는 항목`}),(0,n.jsx)(r.th,{children:`설명`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`provideIntl`})}),(0,n.jsxs)(r.td,{children:[`Svelte의 `,(0,n.jsx)(r.code,{children:`setContext`}),`로 intl 컨텍스트를 설정합니다. 상위 컴포넌트에서 호출합니다.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`useIntl`})}),(0,n.jsxs)(r.td,{children:[`Svelte의 `,(0,n.jsx)(r.code,{children:`getContext`}),`로 intl 컨텍스트를 가져옵니다. 하위 컴포넌트에서 호출합니다.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`intlKey`})}),(0,n.jsx)(r.td,{children:`컨텍스트 키로 사용하는 Symbol입니다.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`createIntl`})}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`IntlShape`}),` 인스턴스를 생성합니다. `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),`에서 가져와 다시 내보냅니다.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`createIntlCache`})}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`createIntl`}),`용 캐시를 생성합니다. `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),`에서 가져와 다시 내보냅니다.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`defineMessages`})}),(0,n.jsx)(r.td,{children:`메시지 추출 도구용 항등 함수입니다.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`defineMessage`})}),(0,n.jsx)(r.td,{children:`단일 메시지 추출용 항등 함수입니다.`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl`}),`의 모든 타입과 오류 클래스도 다시 내보냅니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`도구`,children:[`도구`,(0,n.jsx)(r.a,{className:`header-link`,href:`#도구`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatjs`}),` 도구 모음은 `,(0,n.jsx)(r.code,{children:`.svelte`}),` 파일을 지원합니다.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`: `,(0,n.jsx)(r.code,{children:`eslint-plugin-svelte`}),`를 통해 `,(0,n.jsx)(r.code,{children:`.svelte`}),` 파일을 지원합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`: `,(0,n.jsx)(r.code,{children:`.svelte`}),` 단일 파일 컴포넌트(SFC)의 `,(0,n.jsx)(r.code,{children:`<script>`}),` 블록과 템플릿 표현식 모두에서 메시지를 추출할 수 있습니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`: `,(0,n.jsx)(r.code,{children:`babel`}),`로 번들링할 때 메시지를 컴파일합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`: `,(0,n.jsx)(r.code,{children:`TypeScript`}),`로 번들링할 때 메시지를 컴파일합니다.`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`메시지-추출`,children:[`메시지 추출`,(0,n.jsx)(r.a,{className:`header-link`,href:`#메시지-추출`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatjs extract `,(0,n.jsx)(r.span,{className:`token string`,children:`"src/**/*.{ts,svelte}"`}),` --out-file lang.json
`]})})}),`
`,(0,n.jsx)(r.p,{children:`CLI는 다음 위치에서 메시지를 추출합니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`<script>`}),` 및 `,(0,n.jsx)(r.code,{children:`<script module>`}),` 블록`]}),`
`,(0,n.jsxs)(r.li,{children:[`템플릿 표현식: `,(0,n.jsx)(r.code,{children:`{intl.formatMessage(...)}`}),`, 속성 바인딩, `,(0,n.jsx)(r.code,{children:`{#if}`}),`, `,(0,n.jsx)(r.code,{children:`{#each}`}),`, `,(0,n.jsx)(r.code,{children:`{@const}`}),` 등`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`타입이-지정된-메시지-및-마이그레이션`,children:[`타입이 지정된 메시지 및 마이그레이션`,(0,n.jsx)(r.a,{className:`header-link`,href:`#타입이-지정된-메시지-및-마이그레이션`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`버전 2에는 TypeScript 5.4 이상이 필요합니다. 이제 메시지 헬퍼는
`,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),`과 동일한 타입 규약을 따릅니다. 반환된 설명자와 카탈로그 항목은 읽기 전용이므로
기존 설명자를 수정하지 말고 새로 만드세요.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`defineMessage`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`readonly`}),` count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, number} items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`typed`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),`는 카탈로그의 각 항목에
별도의 값 타입 규약을 적용합니다. 런타임에 헬퍼는 원래 객체를 그대로 반환합니다.
제네릭은 타입 규약을 선언할 뿐 ICU 리터럴을 파싱하지 않습니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatMessage`}),`와 `,(0,n.jsx)(r.code,{children:`$t`}),`에서 첫 번째 제네릭은 값 타입 규약이고
두 번째는 리치 텍스트 출력 타입입니다. 기존에 출력 타입을 제네릭으로 지정했다면 두 번째 자리로
옮기세요. 제네릭을 생략해도 타입이 지정된 설명자에는 검사가 유지되며,
등록되지 않은 일반 설명자에는 여전히 엄격한 검사가 적용되지 않습니다. Vue는 설정된 VNode 출력 타입을 사용하고
Svelte는 문자열을 사용합니다.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};