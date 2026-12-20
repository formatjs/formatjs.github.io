import{n as e,t}from"./index-BYhftKF9.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`ember-intl`}),` は Ember アプリやアドオンの国際化を支援します。`]}),`
`,(0,n.jsxs)(r.h2,{id:`インストール`,children:[`インストール`,(0,n.jsx)(r.a,{className:`header-link`,href:`#インストール`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`このページでは「v2 アプリ」（Vite でビルドする Ember アプリ）の最小限の設定を紹介します。`}),`
`,(0,n.jsxs)(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(i,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-S`}),` ember-intl @ember-intl/vite
`]})})})}),(0,n.jsx)(i,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` ember-intl @ember-intl/vite
`]})})})}),(0,n.jsx)(i,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` ember-intl @ember-intl/vite
`]})})})})]}),`
`,(0,n.jsxs)(r.p,{children:[`翻訳を定義するには、`,(0,n.jsx)(r.code,{children:`translations`}),` フォルダーに JSON または YAML ファイルを作成します。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-json`,children:(0,n.jsxs)(r.code,{className:`language-json code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`/* translations/en-us.json */`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token property`,children:`"hello.message"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"Hello, {name}!"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`次に、使用する Vite プラグインのリストに `,(0,n.jsx)(r.code,{children:`loadTranslations()`}),` を追加します。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`/* vite.config.mts */`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`loadTranslations`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@ember-intl/vite'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`defineConfig`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'vite'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`export`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`default`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`defineConfig`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  plugins`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token comment`,children:`// ...`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function`,children:`loadTranslations`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`アプリの起動時に `,(0,n.jsx)(r.code,{children:`@ember-intl/vite`}),` が翻訳を自動的に読み込みますが、翻訳の管理元である `,(0,n.jsx)(r.code,{children:`intl`}),` サービスには渡しません。必要な翻訳を自分でインポートし、`,(0,n.jsx)(r.code,{children:`addTranslations`}),` を呼び出して `,(0,n.jsx)(r.code,{children:`intl`}),` サービスに渡してください。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`/* app/routes/application.ts */`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` Route `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@ember/routing/route'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Registry`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`as`}),` Services`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` service`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@ember/service'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` translationsForEnUs `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'virtual:ember-intl/translations/en-us'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`export`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`default`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`class`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`ApplicationRoute`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`extends`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Route`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token decorator`,children:[(0,n.jsx)(r.span,{className:`token at operator`,children:`@`}),(0,n.jsx)(r.span,{className:`token function`,children:`service`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`declare`}),` intl`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Services`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token string`,children:`'intl'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`beforeModel`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`void`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`this`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`setupIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`private`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`setupIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`void`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`this`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`addTranslations`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en-us'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` translationsForEnUs`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`this`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`setLocale`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en-us'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`virtual:`}),` で始まるファイルパスを Vite では「仮想モジュール」と呼びます。ディスク上には実在しません。TypeScript を使う場合は、パス `,(0,n.jsx)(r.code,{children:`@ember-intl/vite/virtual`}),` を `,(0,n.jsx)(r.code,{children:`compilerOptions.types`}),`（`,(0,n.jsx)(r.code,{children:`tsconfig.json`}),` 内）に追加して、TypeScript が `,(0,n.jsx)(r.code,{children:`ember-intl`}),` の仮想モジュールを認識できるようにしてください。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-json`,children:(0,n.jsxs)(r.code,{className:`language-json code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`/* tsconfig.json */`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token property`,children:`"compilerOptions"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token property`,children:`"types"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token comment`,children:`/* ... */`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token string`,children:`"@ember-intl/vite/virtual"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`詳しくは`,(0,n.jsx)(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/quickstart`,children:`クイックスタート`}),`と`,(0,n.jsx)(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/advanced/lazy-loading-translations`,children:`翻訳の遅延読み込み`}),`を参照してください。`]}),`
`,(0,n.jsxs)(r.h2,{id:`使い方`,children:[`使い方`,(0,n.jsx)(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`サービス`,children:[`サービス`,(0,n.jsx)(r.a,{className:`header-link`,href:`#サービス`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`ember-intl`}),` はロケールに対応した `,(0,n.jsx)(r.code,{children:`intl`}),` というサービスを提供します。このサービスを使うと、コンポーネントやルートはもちろん、`,(0,n.jsx)(r.em,{children:`ネイティブ`}),` クラスでも、あらゆるクラスで `,(0,n.jsx)(r.code,{children:`ember-intl`}),` の API を使えます。`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-gts code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`/* app/components/hello.gts */
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`import {type Registry as Services, service} from '@ember/service'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`import Component from '@glimmer/component'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`interface HelloSignature {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  Args: {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name: string
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  }
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`export default class Hello extends Component<HelloSignature> {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  @service declare intl: Services['intl']
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  get message(): string {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    const { name } = this.args
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    return this.intl.t('hello.message', { name })
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  }
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  <template>{{this.message}}</template>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`}
`})]})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-gts code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`/* app/templates/application.gts */
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`import Hello from '#app/components/hello'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<template>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  <Hello @name="Zoey" />
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</template>
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`詳しくは`,(0,n.jsx)(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/services/introduction`,children:`サービス`}),`を参照してください。`]}),`
`,(0,n.jsxs)(r.h3,{id:`ヘルパー`,children:[`ヘルパー`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ヘルパー`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`ember-intl`}),` には翻訳や数値、日付などを表示できる、ロケールに対応したヘルパーがいくつかあります。ヘルパーは、テンプレート内で `,(0,n.jsx)(r.code,{children:`intl`}),` サービスのメソッドを呼び出すためのショートカットにすぎません。`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-gts code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`/* app/components/hello.gts */
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`import type {TOC} from '@ember/component/template-only'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`import {t} from 'ember-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`interface HelloSignature {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  Args: {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name: string
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  }
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<template>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  {{t "hello.message" name=@name}}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</template> satisfies TOC<HelloSignature>
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`詳しくは`,(0,n.jsx)(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/helpers/introduction`,children:`ヘルパー`}),`を参照してください。`]}),`
`,(0,n.jsxs)(r.h3,{id:`テストヘルパー`,children:[`テストヘルパー`,(0,n.jsx)(r.a,{className:`header-link`,href:`#テストヘルパー`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`ember-intl`}),` には、ロケールに依存するコードをテストするためのテストヘルパーがあります。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`/* tests/integration/components/hello-test.gts */`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` Hello `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'#app/components/hello'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`render`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@ember/test-helpers'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`setupIntl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'ember-intl/test-support'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`setupRenderingTest`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'ember-qunit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`module`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` test`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'qunit'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`module`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'Integration | Component | hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`hooks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`setupRenderingTest`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`hooks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`setupIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`hooks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en-us'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`test`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'it renders'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`assert`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`render`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),`template`,(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        `,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),`Hello `,(0,n.jsxs)(r.span,{className:`token decorator`,children:[(0,n.jsx)(r.span,{className:`token at operator`,children:`@`}),(0,n.jsx)(r.span,{className:`token function`,children:`name`})]}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),(0,n.jsx)(r.span,{className:`token string`,children:`"Zoey"`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`/`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token operator`,children:`/`}),`template`,(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    assert`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`dom`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`hasText`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'Hello, Zoey!'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`詳しくは`,(0,n.jsx)(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/testing/introduction`,children:`テストヘルパー`}),`を参照してください。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};