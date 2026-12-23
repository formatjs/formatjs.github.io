import{n as e,t}from"./index-DVDqETjG.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` hilft Ihnen bei der Internationalisierung von Ember-Anwendungen und -Addons.`]}),`
`,n.jsxs(r.h2,{id:`installation`,children:[`Installation`,n.jsx(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Diese Seite zeigt die minimale Einrichtung für „v2-Apps“ (Ember-Anwendungen, die mit Vite gebaut werden).`}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-S`}),` ember-intl @ember-intl/vite
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` ember-intl @ember-intl/vite
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` ember-intl @ember-intl/vite
`]})})})})]}),`
`,n.jsxs(r.p,{children:[`Um Übersetzungen zu definieren, erstellen Sie eine JSON- oder YAML-Datei im Ordner `,n.jsx(r.code,{children:`translations`}),`.`]}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`/* translations/en-us.json */`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"hello.message"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Hello, {name}!"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Übergeben Sie anschließend `,n.jsx(r.code,{children:`loadTranslations()`}),` an die Liste der verwendeten Vite-Plugins.`]}),`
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
`,n.jsxs(r.p,{children:[`Beim Start der Anwendung lädt `,n.jsx(r.code,{children:`@ember-intl/vite`}),` Ihre Übersetzungen automatisch, übergibt sie jedoch nicht an den `,n.jsx(r.code,{children:`intl`}),`-Service (die zentrale Datenquelle). Sie sind dafür verantwortlich, die benötigten Übersetzungen zu importieren und sie anschließend durch Aufruf von `,n.jsx(r.code,{children:`addTranslations`}),` an den `,n.jsx(r.code,{children:`intl`}),`-Service zu übergeben.`]}),`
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
`,n.jsxs(r.p,{children:[`Dateipfade mit dem Präfix `,n.jsx(r.code,{children:`virtual:`}),` werden in Vite als „virtuelle Module“ bezeichnet. Sie existieren physisch nicht auf der Festplatte. Wenn Sie TypeScript verwenden, fügen Sie den Pfad `,n.jsx(r.code,{children:`@ember-intl/vite/virtual`}),` zu `,n.jsx(r.code,{children:`compilerOptions.types`}),` in der `,n.jsx(r.code,{children:`tsconfig.json`}),` hinzu, damit TypeScript die virtuellen Module von `,n.jsx(r.code,{children:`ember-intl`}),` versteht.`]}),`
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
`,n.jsxs(r.p,{children:[`Weitere Informationen finden Sie unter `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/quickstart`,children:`Schnellstart`}),` und `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/advanced/lazy-loading-translations`,children:`Übersetzungen per Lazy Loading laden`}),`.`]}),`
`,n.jsxs(r.h2,{id:`verwendung`,children:[`Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`services`,children:[`Services`,n.jsx(r.a,{className:`header-link`,href:`#services`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` stellt einen gebietsschemaabhängigen Service namens `,n.jsx(r.code,{children:`intl`}),` bereit. Mit diesem Service können Sie die API von `,n.jsx(r.code,{children:`ember-intl`}),` in jeder Klasse nutzen: in Komponenten, Routen und sogar in `,n.jsx(r.em,{children:`nativen`}),` Klassen!`]}),`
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
`,n.jsxs(r.p,{children:[`Weitere Informationen finden Sie unter `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/services/introduction`,children:`Services`}),`.`]}),`
`,n.jsxs(r.h3,{id:`helper`,children:[`Helper`,n.jsx(r.a,{className:`header-link`,href:`#helper`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` stellt mehrere gebietsschemaabhängige Helper bereit, mit denen Sie Übersetzungen, Zahlen, Datumsangaben usw. anzeigen können. Die Helper sind lediglich eine Kurzform für den Aufruf einer Methode des `,n.jsx(r.code,{children:`intl`}),`-Services in einem Template.`]}),`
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
`,n.jsxs(r.p,{children:[`Weitere Informationen finden Sie unter `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/helpers/introduction`,children:`Helper`}),`.`]}),`
`,n.jsxs(r.h3,{id:`test-helper`,children:[`Test-Helper`,n.jsx(r.a,{className:`header-link`,href:`#test-helper`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` stellt Test-Helper bereit, mit denen Sie Code testen können, der von einem Gebietsschema abhängt.`]}),`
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
`,n.jsxs(r.p,{children:[`Weitere Informationen finden Sie unter `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/testing/introduction`,children:`Test-Helper`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};