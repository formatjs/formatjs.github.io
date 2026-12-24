import{n as e,t}from"./index-Y_J4vS23.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` te ayuda a internacionalizar aplicaciones y complementos de Ember.`]}),`
`,n.jsxs(r.h2,{id:`instalación`,children:[`Instalación`,n.jsx(r.a,{className:`header-link`,href:`#instalación`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Esta página muestra la configuración mínima para las «aplicaciones v2» (aplicaciones de Ember compiladas con Vite).`}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-S`}),` ember-intl @ember-intl/vite
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` ember-intl @ember-intl/vite
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` ember-intl @ember-intl/vite
`]})})})})]}),`
`,n.jsxs(r.p,{children:[`Para definir las traducciones, crea un archivo JSON o YAML en la carpeta `,n.jsx(r.code,{children:`translations`}),`.`]}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`/* translations/en-us.json */`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"hello.message"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Hello, {name}!"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Luego agrega `,n.jsx(r.code,{children:`loadTranslations()`}),` a la lista de plugins de Vite que usas.`]}),`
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
`,n.jsxs(r.p,{children:[`Cuando se inicia la aplicación, `,n.jsx(r.code,{children:`@ember-intl/vite`}),` carga automáticamente las traducciones, pero no las pasa al servicio `,n.jsx(r.code,{children:`intl`}),` (la fuente de verdad). Tú debes importar las traducciones que necesites y luego llamar a `,n.jsx(r.code,{children:`addTranslations`}),` para pasarlas al servicio `,n.jsx(r.code,{children:`intl`}),`.`]}),`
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
`,n.jsxs(r.p,{children:[`En Vite, las rutas de archivo con el prefijo `,n.jsx(r.code,{children:`virtual:`}),` se denominan «módulos virtuales». No existen físicamente en el disco. Si usas TypeScript, agrega la ruta `,n.jsx(r.code,{children:`@ember-intl/vite/virtual`}),` a `,n.jsx(r.code,{children:`compilerOptions.types`}),` en `,n.jsx(r.code,{children:`tsconfig.json`}),` para que TypeScript pueda interpretar los módulos virtuales de `,n.jsx(r.code,{children:`ember-intl`}),`.`]}),`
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
`,n.jsxs(r.p,{children:[`Para obtener más información, consulta `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/quickstart`,children:`Inicio rápido`}),` y `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/advanced/lazy-loading-translations`,children:`Carga diferida de traducciones`}),`.`]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`servicios`,children:[`Servicios`,n.jsx(r.a,{className:`header-link`,href:`#servicios`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` ofrece un servicio llamado `,n.jsx(r.code,{children:`intl`}),` que tiene en cuenta la configuración regional. Este servicio te permite usar la API de `,n.jsx(r.code,{children:`ember-intl`}),` en cualquier clase: componentes, rutas e incluso clases `,n.jsx(r.em,{children:`nativas`}),`.`]}),`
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
`,n.jsxs(r.p,{children:[`Para obtener más información, consulta `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/services/introduction`,children:`Servicios`}),`.`]}),`
`,n.jsxs(r.h3,{id:`funciones-auxiliares`,children:[`Funciones auxiliares`,n.jsx(r.a,{className:`header-link`,href:`#funciones-auxiliares`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` ofrece varias funciones auxiliares que tienen en cuenta la configuración regional para que puedas mostrar traducciones, números, fechas, etc. Son simplemente un atajo para llamar a un método del servicio `,n.jsx(r.code,{children:`intl`}),` en una plantilla.`]}),`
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
`,n.jsxs(r.p,{children:[`Para obtener más información, consulta `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/helpers/introduction`,children:`Funciones auxiliares`}),`.`]}),`
`,n.jsxs(r.h3,{id:`funciones-auxiliares-para-pruebas`,children:[`Funciones auxiliares para pruebas`,n.jsx(r.a,{className:`header-link`,href:`#funciones-auxiliares-para-pruebas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`ember-intl`}),` ofrece funciones auxiliares para probar código que depende de una configuración regional.`]}),`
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
`,n.jsxs(r.p,{children:[`Para obtener más información, consulta `,n.jsx(r.a,{href:`https://ember-intl.github.io/ember-intl/docs/testing/introduction`,children:`Funciones auxiliares para pruebas`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};