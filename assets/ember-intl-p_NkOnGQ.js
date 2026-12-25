import{n as e,t}from"./index-VwdlCgs2.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` vous aide à internationaliser vos applications et addons Ember.`]}),`
`,n.jsxs(r.h2,{id:`installation`,children:[`Installation`,n.jsx(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Cette page présente la configuration minimale pour les « applications v2 » (applications Ember construites avec Vite).`}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-S`}),` ember-intl @ember-intl/vite
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` ember-intl @ember-intl/vite
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` ember-intl @ember-intl/vite
`]})})})})]}),`
`,n.jsxs(r.p,{children:[`Pour définir les traductions, créez un fichier JSON ou YAML dans le dossier `,n.jsx(r.code,{children:`translations`}),`.`]}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`/* translations/en-us.json */`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"hello.message"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Hello, {name}!"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Ajoutez ensuite `,n.jsx(r.code,{children:`loadTranslations()`}),` à la liste des plugins Vite utilisés.`]}),`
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
`,n.jsxs(r.p,{children:[`Au démarrage de l'application, `,n.jsx(r.code,{children:`@ember-intl/vite`}),` charge automatiquement vos traductions, mais ne les transmet pas au service `,n.jsx(r.code,{children:`intl`}),` (la source de vérité). C'est à vous d'importer les traductions dont vous avez besoin, puis d'appeler `,n.jsx(r.code,{children:`addTranslations`}),` pour les transmettre au service `,n.jsx(r.code,{children:`intl`}),`.`]}),`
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
`,n.jsxs(r.p,{children:[`Dans Vite, les chemins de fichiers préfixés par `,n.jsx(r.code,{children:`virtual:`}),` sont appelés « modules virtuels ». Ils n'existent pas physiquement sur le disque. Si vous utilisez TypeScript : ajoutez le chemin `,n.jsx(r.code,{children:`@ember-intl/vite/virtual`}),` à `,n.jsx(r.code,{children:`compilerOptions.types`}),` dans `,n.jsx(r.code,{children:`tsconfig.json`}),` afin que TypeScript comprenne les modules virtuels d'`,n.jsx(r.code,{children:`ember-intl`}),`.`]}),`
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
`,n.jsxs(r.p,{children:[`Pour plus d'informations, consultez `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/quickstart`,children:`Démarrage rapide`}),` et `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/advanced/lazy-loading-translations`,children:`Chargement différé des traductions`}),`.`]}),`
`,n.jsxs(r.h2,{id:`utilisation`,children:[`Utilisation`,n.jsx(r.a,{className:`header-link`,href:`#utilisation`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`services`,children:[`Services`,n.jsx(r.a,{className:`header-link`,href:`#services`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` fournit un service sensible à la locale appelé `,n.jsx(r.code,{children:`intl`}),`. Ce service vous permet d'utiliser l'API d'`,n.jsx(r.code,{children:`ember-intl`}),` dans n'importe quelle classe : composants, routes, et même classes `,n.jsx(r.em,{children:`natives`}),` !`]}),`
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
`,n.jsxs(r.p,{children:[`Pour plus d'informations, consultez `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/services/introduction`,children:`Services`}),`.`]}),`
`,n.jsxs(r.h3,{id:`helpers`,children:[`Helpers`,n.jsx(r.a,{className:`header-link`,href:`#helpers`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` fournit plusieurs helpers sensibles à la locale pour afficher des traductions, des nombres, des dates, etc. Les helpers sont simplement un raccourci pour appeler une méthode du service `,n.jsx(r.code,{children:`intl`}),` dans un template.`]}),`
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
`,n.jsxs(r.p,{children:[`Pour plus d'informations, consultez `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/helpers/introduction`,children:`Helpers`}),`.`]}),`
`,n.jsxs(r.h3,{id:`helpers-de-test`,children:[`Helpers de test`,n.jsx(r.a,{className:`header-link`,href:`#helpers-de-test`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` fournit des helpers de test pour tester du code qui dépend d'une locale.`]}),`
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
`,n.jsxs(r.p,{children:[`Pour plus d'informations, consultez `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/testing/introduction`,children:`Helpers de test`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};