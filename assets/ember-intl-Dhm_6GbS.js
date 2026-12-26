import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` 可以帮助你为 Ember 应用和插件（addon）实现国际化。`]}),`
`,n.jsxs(r.h2,{id:`安装`,children:[`安装`,n.jsx(r.a,{className:`header-link`,href:`#安装`,children:`#`})]}),`
`,n.jsx(r.p,{children:`本页介绍“v2 应用”（使用 Vite 构建的 Ember 应用）的最小化配置。`}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-S`}),` ember-intl @ember-intl/vite
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` ember-intl @ember-intl/vite
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` ember-intl @ember-intl/vite
`]})})})})]}),`
`,n.jsxs(r.p,{children:[`要定义翻译，请在 `,n.jsx(r.code,{children:`translations`}),` 文件夹中创建一个 JSON 或 YAML 文件。`]}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`/* translations/en-us.json */`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"hello.message"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Hello, {name}!"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`然后，将 `,n.jsx(r.code,{children:`loadTranslations()`}),` 添加到所使用的 Vite 插件列表中。`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`/* vite.config.mts */`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`loadTranslations`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@ember-intl/vite'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defineConfig`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'vite'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`export`}),` `,n.jsx(r.span,{className:`token keyword`,children:`default`}),` `,n.jsx(r.span,{className:`token function`,children:`defineConfig`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  plugins`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token comment`,children:`// ...`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function`,children:`loadTranslations`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`应用启动时，`,n.jsx(r.code,{children:`@ember-intl/vite`}),` 会自动加载你的翻译，但不会将它们传递给 `,n.jsx(r.code,{children:`intl`}),` 服务（唯一可信数据源）。你需要自行导入所需的翻译，然后调用 `,n.jsx(r.code,{children:`addTranslations`}),` 将它们传递给 `,n.jsx(r.code,{children:`intl`}),` 服务。`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`/* app/routes/application.ts */`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` Route `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@ember/routing/route'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Registry`}),` `,n.jsx(r.span,{className:`token keyword`,children:`as`}),` Services`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` service`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@ember/service'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` translationsForEnUs `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'virtual:ember-intl/translations/en-us'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`export`}),` `,n.jsx(r.span,{className:`token keyword`,children:`default`}),` `,n.jsx(r.span,{className:`token keyword`,children:`class`}),` `,n.jsx(r.span,{className:`token class-name`,children:`ApplicationRoute`}),` `,n.jsx(r.span,{className:`token keyword`,children:`extends`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Route`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token decorator`,children:[n.jsx(r.span,{className:`token at operator`,children:`@`}),n.jsx(r.span,{className:`token function`,children:`service`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`declare`}),` intl`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Services`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`'intl'`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`beforeModel`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token keyword`,children:`void`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`this`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`setupIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`private`}),` `,n.jsx(r.span,{className:`token function`,children:`setupIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token keyword`,children:`void`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`this`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`addTranslations`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-us'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` translationsForEnUs`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`this`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`setLocale`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`'en-us'`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`以 `,n.jsx(r.code,{children:`virtual:`}),` 为前缀的文件路径在 Vite 中称为“虚拟模块”，它们并不实际存在于磁盘上。如果你使用 TypeScript：请将路径 `,n.jsx(r.code,{children:`@ember-intl/vite/virtual`}),` 添加到 `,n.jsx(r.code,{children:`tsconfig.json`}),` 的 `,n.jsx(r.code,{children:`compilerOptions.types`}),` 中，以便 TypeScript 能够识别 `,n.jsx(r.code,{children:`ember-intl`}),` 提供的虚拟模块。`]}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`/* tsconfig.json */`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"compilerOptions"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"types"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token comment`,children:`/* ... */`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token string`,children:`"@ember-intl/vite/virtual"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`更多信息请参阅`,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/quickstart`,children:`快速入门`}),`和`,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/advanced/lazy-loading-translations`,children:`懒加载翻译`}),`。`]}),`
`,n.jsxs(r.h2,{id:`用法`,children:[`用法`,n.jsx(r.a,{className:`header-link`,href:`#用法`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`服务`,children:[`服务`,n.jsx(r.a,{className:`header-link`,href:`#服务`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` 提供了一个感知区域设置的服务，名为 `,n.jsx(r.code,{children:`intl`}),`。借助该服务，你可以在任何类中使用 `,n.jsx(r.code,{children:`ember-intl`}),` 的 API：组件、路由，甚至是 `,n.jsx(r.em,{children:`原生`}),` 类！`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-gts code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`/* app/components/hello.gts */
`}),n.jsx(r.span,{className:`code-line`,children:`import {type Registry as Services, service} from '@ember/service'
`}),n.jsx(r.span,{className:`code-line`,children:`import Component from '@glimmer/component'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`interface HelloSignature {
`}),n.jsx(r.span,{className:`code-line`,children:`  Args: {
`}),n.jsx(r.span,{className:`code-line`,children:`    name: string
`}),n.jsx(r.span,{className:`code-line`,children:`  }
`}),n.jsx(r.span,{className:`code-line`,children:`}
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`export default class Hello extends Component<HelloSignature> {
`}),n.jsx(r.span,{className:`code-line`,children:`  @service declare intl: Services['intl']
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  get message(): string {
`}),n.jsx(r.span,{className:`code-line`,children:`    const { name } = this.args
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`    return this.intl.t('hello.message', { name })
`}),n.jsx(r.span,{className:`code-line`,children:`  }
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  <template>{{this.message}}</template>
`}),n.jsx(r.span,{className:`code-line`,children:`}
`})]})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-gts code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`/* app/templates/application.gts */
`}),n.jsx(r.span,{className:`code-line`,children:`import Hello from '#app/components/hello'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<template>
`}),n.jsx(r.span,{className:`code-line`,children:`  <Hello @name="Zoey" />
`}),n.jsx(r.span,{className:`code-line`,children:`</template>
`})]})}),`
`,n.jsxs(r.p,{children:[`更多信息请参阅`,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/services/introduction`,children:`服务`}),`。`]}),`
`,n.jsxs(r.h3,{id:`辅助函数`,children:[`辅助函数`,n.jsx(r.a,{className:`header-link`,href:`#辅助函数`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` 提供了多个感知区域设置的辅助函数（helper），用于显示翻译、数字、日期等内容。这些辅助函数只是在模板中调用 `,n.jsx(r.code,{children:`intl`}),` 服务方法的快捷方式。`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-gts code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`/* app/components/hello.gts */
`}),n.jsx(r.span,{className:`code-line`,children:`import type {TOC} from '@ember/component/template-only'
`}),n.jsx(r.span,{className:`code-line`,children:`import {t} from 'ember-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`interface HelloSignature {
`}),n.jsx(r.span,{className:`code-line`,children:`  Args: {
`}),n.jsx(r.span,{className:`code-line`,children:`    name: string
`}),n.jsx(r.span,{className:`code-line`,children:`  }
`}),n.jsx(r.span,{className:`code-line`,children:`}
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<template>
`}),n.jsx(r.span,{className:`code-line`,children:`  {{t "hello.message" name=@name}}
`}),n.jsx(r.span,{className:`code-line`,children:`</template> satisfies TOC<HelloSignature>
`})]})}),`
`,n.jsxs(r.p,{children:[`更多信息请参阅`,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/helpers/introduction`,children:`辅助函数`}),`。`]}),`
`,n.jsxs(r.h3,{id:`测试辅助函数`,children:[`测试辅助函数`,n.jsx(r.a,{className:`header-link`,href:`#测试辅助函数`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` 提供了测试辅助函数，方便你测试依赖区域设置的代码。`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`/* tests/integration/components/hello-test.gts */`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` Hello `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'#app/components/hello'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`render`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@ember/test-helpers'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`setupIntl`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'ember-intl/test-support'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`setupRenderingTest`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'ember-qunit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`module`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` test`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'qunit'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`module`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Integration | Component | hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`hooks`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`setupRenderingTest`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`hooks`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`setupIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`hooks`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en-us'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`test`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'it renders'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`assert`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token function`,children:`render`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token operator`,children:`<`}),`template`,n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token operator`,children:`<`}),`Hello `,n.jsxs(r.span,{className:`token decorator`,children:[n.jsx(r.span,{className:`token at operator`,children:`@`}),n.jsx(r.span,{className:`token function`,children:`name`})]}),n.jsx(r.span,{className:`token operator`,children:`=`}),n.jsx(r.span,{className:`token string`,children:`"Zoey"`}),` `,n.jsx(r.span,{className:`token operator`,children:`/`}),n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token operator`,children:`/`}),`template`,n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`    assert`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`dom`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`hasText`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello, Zoey!'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`更多信息请参阅`,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/testing/introduction`,children:`测试辅助函数`}),`。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};