import{n as e,t}from"./index-CAuk5t2z.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||a(`Admonition`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`React Intl ofrece un conjunto de componentes de React que permiten configurar un contexto de i18n de forma declarativa y dar formato a fechas, números y cadenas para mostrarlos en una interfaz web. Los componentes renderizan elementos de React mediante la `,(0,n.jsx)(r.a,{href:`api`,children:`API`}),` imperativa de React Intl.`]}),`
`,(0,n.jsxs)(r.h2,{id:`por-qué-usar-componentes`,children:[`¿Por qué usar componentes?`,(0,n.jsx)(r.a,{className:`header-link`,href:`#por-qué-usar-componentes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Además de integrar la internacionalización en una aplicación de React siguiendo las convenciones de React, los componentes `,(0,n.jsx)(r.code,{children:`<Formatted*>`}),` ofrecen varias ventajas frente al uso directo de la API imperativa en todos los casos:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Renderizan elementos de React que se combinan de forma natural con otros componentes de React.`}),`
`,(0,n.jsxs)(r.li,{children:[`Admiten el formato de texto enriquecido en cadenas y mensajes con `,(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Implementan funciones avanzadas como la actualización de `,(0,n.jsx)(r.code,{children:`<FormattedRelativeTime>`}),` con el paso del tiempo.`]}),`
`,(0,n.jsx)(r.li,{children:`Proporcionan definiciones de tipos de TypeScript.`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`intlprovider`,children:[`IntlProvider`,(0,n.jsx)(r.a,{className:`header-link`,href:`#intlprovider`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`React Intl usa el patrón de proveedor para limitar el alcance de un contexto de i18n a un árbol de componentes. Así puedes proporcionar la configuración, como la configuración regional actual y el conjunto de cadenas o mensajes traducidos, en la raíz del árbol y ponerla a disposición de los componentes `,(0,n.jsx)(r.code,{children:`<Formatted*>`}),`. Es el mismo concepto que usan los frameworks Flux como `,(0,n.jsx)(r.a,{href:`http://redux.js.org/`,children:`Redux`}),` para dar acceso a un almacén dentro de un árbol de componentes.`]}),`
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsxs)(r.p,{children:[`Todas las aplicaciones que usan React Intl deben usar el componente `,(0,n.jsx)(r.code,{children:`<IntlProvider>`}),` o `,(0,n.jsx)(r.code,{children:`<RawIntlProvider>`}),`.`]})}),`
`,(0,n.jsx)(r.p,{children:`Este componente configura el contexto de i18n de un árbol. Por lo general, envuelve el componente raíz de la aplicación para que toda la aplicación esté dentro del contexto de i18n configurado. Estas son las props de configuración de i18n que puedes establecer:`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`interface`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlConfig`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  formats`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  messages`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Record`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` Record`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` MessageFormatElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultLocale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultFormats`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZone`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  textComponent`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` React`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`ComponentType `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`keyof`}),` React`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token constant`,children:`JSX`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`IntrinsicElements
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  wrapRichTextChunksInFragment`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`boolean`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultRichTextElements`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Record`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` FormatXMLElementFn`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),`React`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`ReactNode`,(0,n.jsx)(r.span,{className:`token operator`,children:`>>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`onError`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`err`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`void`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`locale-formats-y-messages`,children:[`locale, formats y messages`,(0,n.jsx)(r.a,{className:`header-link`,href:`#locale-formats-y-messages`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`La configuración regional actual del usuario y los valores con los que debe renderizarse la aplicación. En cambio, `,(0,n.jsx)(r.code,{children:`defaultLocale`}),` y `,(0,n.jsx)(r.code,{children:`defaultFormats`}),` representan los valores predeterminados de la aplicación y se usan como alternativas o durante el desarrollo. Observa que no existe `,(0,n.jsx)(r.code,{children:`defaultMessages`}),`: cada `,(0,n.jsx)(r.a,{href:`#descriptor-de-mensaje`,children:`descriptor de mensaje`}),` proporciona un `,(0,n.jsx)(r.code,{children:`defaultMessage`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`defaultlocale-y-defaultformats`,children:[`defaultLocale y defaultFormats`,(0,n.jsx)(r.a,{className:`header-link`,href:`#defaultlocale-y-defaultformats`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`La configuración regional y los formatos predeterminados para los mensajes sin traducir (ausentes de `,(0,n.jsx)(r.code,{children:`messages`}),`). El valor de `,(0,n.jsx)(r.code,{children:`defaultLocale`}),` debe ser la configuración regional en la que se declaran los valores de `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` para que toda la oración sea coherente en una sola configuración regional. Si omites `,(0,n.jsx)(r.code,{children:`defaultLocale`}),` o lo configuras de forma incorrecta, podrías obtener una oración en inglés con una fecha u hora en español.`]}),`
`,(0,n.jsxs)(r.h3,{id:`textcomponent`,children:[`textComponent`,(0,n.jsx)(r.a,{className:`header-link`,href:`#textcomponent`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Permite configurar el componente envolvente predeterminado de los componentes `,(0,n.jsx)(r.code,{children:`<Formatted*>`}),` de React Intl. Si no se especifica, se usa `,(0,n.jsx)(r.a,{href:`https://reactjs.org/docs/fragments.html`,children:(0,n.jsx)(r.code,{children:`<React.Fragment>`})}),`. Antes de la versión V3 se usaba `,(0,n.jsx)(r.code,{children:`span`}),`; consulta la `,(0,n.jsx)(r.a,{href:`upgrade-guide-3.x`,children:`guía de actualización`}),` para obtener más información.`]}),`
`,(0,n.jsxs)(r.h3,{id:`onerror`,children:[`onError`,(0,n.jsx)(r.a,{className:`header-link`,href:`#onerror`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Permite proporcionar un controlador de errores personalizado. De forma predeterminada, los mensajes de error se registran mediante `,(0,n.jsx)(r.code,{children:`console.error`}),` si `,(0,n.jsx)(r.code,{children:`NODE_ENV`}),` no está establecido en `,(0,n.jsx)(r.code,{children:`production`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`onwarn`,children:[`onWarn`,(0,n.jsx)(r.a,{className:`header-link`,href:`#onwarn`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Permite proporcionar un controlador de advertencias personalizado. De forma predeterminada, los mensajes de advertencia se registran mediante `,(0,n.jsx)(r.code,{children:`console.warn`}),` si `,(0,n.jsx)(r.code,{children:`NODE_ENV`}),` no está establecido en `,(0,n.jsx)(r.code,{children:`production`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`wraprichtextchunksinfragment`,children:[`wrapRichTextChunksInFragment`,(0,n.jsx)(r.a,{className:`header-link`,href:`#wraprichtextchunksinfragment`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Al dar formato a un mensaje de texto enriquecido, el resultado es de tipo `,(0,n.jsx)(r.code,{children:`Array<string | React.ReactElement>`}),`, lo que provoca un error de claves. Esta opción envuelve el resultado en un único `,(0,n.jsx)(r.code,{children:`React.Fragment`}),` para evitarlo.`]}),`
`,(0,n.jsxs)(r.h3,{id:`defaultrichtextelements`,children:[`defaultRichTextElements`,(0,n.jsx)(r.a,{className:`header-link`,href:`#defaultrichtextelements`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Un mapa que asocia cada etiqueta con una función de formato de texto enriquecido. Permite centralizar el formato de etiquetas comunes como `,(0,n.jsx)(r.code,{children:`<b>`}),`, `,(0,n.jsx)(r.code,{children:`<p>`}),`, etc., o exigir el uso de un sistema de diseño en el código (por ejemplo, componentes `,(0,n.jsx)(r.code,{children:`<a>`}),` o `,(0,n.jsx)(r.code,{children:`<button>`}),` estandarizados). Consulta `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/issues/1752`,children:`https://github.com/formatjs/formatjs/issues/1752`}),` para obtener más contexto.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Estas props de configuración se combinan con las props específicas del componente `,(0,n.jsx)(r.code,{children:`<IntlProvider>`}),`:`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlConfig`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactNode`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Por último, `,(0,n.jsx)(r.em,{children:`debes`}),` proporcionar elementos secundarios a `,(0,n.jsx)(r.code,{children:`<IntlProvider>`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`App`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`    `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDate`})]}),`
`]})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`year`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`numeric`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`month`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`long`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`day`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`numeric`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`weekday`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`long`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`  `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactDOM`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`render`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlProvider`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`locale`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token dom variable`,children:`navigator`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`language`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`    `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`App`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`importantDate`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`1459913574887`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`  `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlProvider`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token dom variable`,children:`document`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`getElementById`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'container'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Supongamos que `,(0,n.jsx)(r.code,{children:`navigator.language`}),` es `,(0,n.jsx)(r.code,{children:`"fr"`}),`:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsx)(r.code,{className:`language-html code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`mardi 5 avril 2016`,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,(0,n.jsxs)(r.h2,{id:`rawintlprovider`,children:[`RawIntlProvider`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rawintlprovider`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Es el objeto `,(0,n.jsx)(r.code,{children:`React.Context.Provider`}),` subyacente que usa `,(0,n.jsx)(r.code,{children:`IntlProvider`}),`. Puedes usarlo junto con `,(0,n.jsx)(r.code,{children:`createIntl`}),`:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// This is optional but highly recommended`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// since it prevents memory leak`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` cache `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntlCache`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` intl `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'fr-FR'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  messages`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` cache`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Pass it to IntlProvider`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`foo`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddate`,children:[`FormattedDate`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddate`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Los componentes de fecha y hora, partes e intervalos aceptan `,(0,n.jsx)(r.a,{href:`./api#entradas-de-temporal`,children:`entradas de Temporal`}),`
cuando el formateador del entorno de ejecución las admite.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Este componente usa las API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdate`,children:(0,n.jsx)(r.code,{children:`formatDate`})}),` e `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),` y tiene `,(0,n.jsx)(r.code,{children:`props`}),` que corresponden a las opciones `,(0,n.jsx)(r.code,{children:`DateTimeFormatOptions`}),` especificadas anteriormente.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`De forma predeterminada, `,(0,n.jsx)(r.code,{children:`<FormattedDate>`}),` renderiza la fecha con formato dentro de un `,(0,n.jsx)(r.code,{children:`<React.Fragment>`}),`. Si necesitas personalizar el renderizado, puedes envolverlo en otro elemento de React (recomendado) o pasar una función como hijo.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDate value={new Date(1459832991883)} />
`})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo con opciones:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDate
  value={new Date(1459832991883)}
  year="numeric"
  month="long"
  day="2-digit"
/>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddateparts`,children:[`FormattedDateParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddateparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Compatibilidad con navegadores`,children:(0,n.jsxs)(r.p,{children:[`Se requiere
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`,
que no está disponible en navegadores antiguos. Usa nuestro
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`polyfill`}),` si necesitas compatibilidad
con ellos.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Este componente ofrece más opciones de personalización que `,(0,n.jsx)(r.code,{children:`FormattedDate`}),` al permitir que la función que se pasa como hijo acceda a las partes de la fecha con formato. Puedes consultar las partes disponibles `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`aquí`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`parts`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDateParts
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
`,(0,n.jsxs)(r.h2,{id:`formattedtime`,children:[`FormattedTime`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedtime`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Este componente usa las API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formattime`,children:(0,n.jsx)(r.code,{children:`formatTime`})}),` e `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),` y tiene `,(0,n.jsx)(r.code,{children:`props`}),` que corresponden a las opciones `,(0,n.jsx)(r.code,{children:`DateTimeFormatOptions`}),` especificadas anteriormente, con los siguientes valores predeterminados:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    minute`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`De forma predeterminada, `,(0,n.jsx)(r.code,{children:`<FormattedTime>`}),` renderiza la hora con formato dentro de un `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Si necesitas personalizar el renderizado, puedes envolverlo en otro elemento de React (recomendado) o pasar una función como hijo.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedTime value={new Date(1459832991883)} />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedtimeparts`,children:[`FormattedTimeParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedtimeparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Compatibilidad con navegadores`,children:(0,n.jsxs)(r.p,{children:[`Se requiere
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`,
que no está disponible en navegadores antiguos. Usa nuestro
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`polyfill`}),` si necesitas compatibilidad
con ellos.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Este componente ofrece más opciones de personalización que `,(0,n.jsx)(r.code,{children:`FormattedTime`}),` al permitir que la función que se pasa como hijo acceda a las partes de la fecha con formato. Puedes consultar las partes disponibles `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`aquí`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`parts`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedTimeParts value={new Date(1459832991883)}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedTimeParts>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddatetimerange`,children:[`FormattedDateTimeRange`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddatetimerange`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Compatibilidad con navegadores`,children:(0,n.jsxs)(r.p,{children:[`Se requiere la API de etapa 3
`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`Intl.DateTimeFormat.prototype.formatRange`}),`,
que solo algunos navegadores admiten. Usa nuestro
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`polyfill`}),` si necesitas compatibilidad
con los demás navegadores.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Este componente usa las API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdatetimerange`,children:(0,n.jsx)(r.code,{children:`formatDateTimeRange`})}),` e `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),` y tiene `,(0,n.jsx)(r.code,{children:`props`}),` que corresponden a las opciones `,(0,n.jsx)(r.code,{children:`DateTimeFormatOptions`}),` especificadas anteriormente.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    from`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    to`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`De forma predeterminada, `,(0,n.jsx)(r.code,{children:`<FormattedDateTimeRange>`}),` renderiza el intervalo de tiempo con formato dentro de un `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Si necesitas personalizar el renderizado, puedes envolverlo en otro elemento de React (recomendado) o pasar una función como hijo.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDateTimeRange
  from={new Date('2020-1-1')}
  to={new Date('2020-1-15')}
/>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedrelativetime`,children:[`FormattedRelativeTime`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedrelativetime`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Compatibilidad con navegadores`,children:(0,n.jsxs)(r.p,{children:[`Se requiere
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`,
que solo algunos navegadores admiten. Usa nuestro
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`polyfill`}),` si necesitas
compatibilidad con los demás navegadores.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Este componente usa la API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:(0,n.jsx)(r.code,{children:`formatRelativeTime`})}),` y tiene `,(0,n.jsx)(r.code,{children:`props`}),` que corresponden a las siguientes opciones de formato de tiempo relativo:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`RelativeTimeFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  numeric`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'always'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'auto'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  style`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'narrow'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Tipos de props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` RelativeTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    unit`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Unit`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    updateIntervalInSeconds`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`De forma predeterminada, `,(0,n.jsx)(r.code,{children:`<FormattedRelativeTime>`}),` renderiza el tiempo relativo con formato dentro de un `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Si necesitas personalizar el renderizado, puedes envolverlo en otro elemento de React (recomendado) o pasar una función como hijo.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={0} numeric="auto" updateIntervalInSeconds={1} />
`})}),`
`,(0,n.jsx)(i,{type:`info`,title:`Intervalo máximo`,children:(0,n.jsxs)(r.p,{children:[`Puedes ajustar el intervalo máximo entre renderizados del componente mediante
`,(0,n.jsx)(r.code,{children:`updateIntervalInSeconds`}),`. Un valor que se evalúe como falso desactiva la
actualización automática. El mecanismo de actualización es inteligente y
programa la próxima actualización para el siguiente `,(0,n.jsx)(r.em,{children:`momento de interés`}),`.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Un `,(0,n.jsx)(r.em,{children:`momento de interés`}),` se define como el siguiente `,(0,n.jsx)(r.code,{children:`value`}),` entero para esa `,(0,n.jsx)(r.code,{children:`unit`}),`. Por ejemplo:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={-59} updateIntervalInSeconds={1} />
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Al principio se renderiza `,(0,n.jsx)(r.code,{children:`59 seconds ago`}),`. Al cabo de 1 segundo se renderiza `,(0,n.jsx)(r.code,{children:`1 minute ago`}),` y no se vuelve a renderizar hasta que pasa un minuto completo, cuando se muestra `,(0,n.jsx)(r.code,{children:`2 minutes ago`}),`. No se intenta renderizar `,(0,n.jsx)(r.code,{children:`1.2 minutes ago`}),`.`]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Limitación`,children:(0,n.jsxs)(r.p,{children:[`No se puede habilitar `,(0,n.jsx)(r.code,{children:`updateIntervalInSeconds`}),` para una `,(0,n.jsx)(r.code,{children:`unit`}),` mayor que
`,(0,n.jsx)(r.code,{children:`hour`}),` (por tanto, tampoco para `,(0,n.jsx)(r.code,{children:`day`}),`, `,(0,n.jsx)(r.code,{children:`week`}),`, `,(0,n.jsx)(r.code,{children:`quarter`}),` ni `,(0,n.jsx)(r.code,{children:`year`}),`). Esto se
debe principalmente a que no tiene sentido programar un tiempo de espera en
días (`,(0,n.jsx)(r.code,{children:`day`}),`) y la cantidad de `,(0,n.jsx)(r.code,{children:`ms`}),` de un día supera el tiempo de espera máximo
que acepta `,(0,n.jsx)(r.code,{children:`setTimeout`}),`.`]})}),`
`,(0,n.jsxs)(r.h2,{id:`formattednumber`,children:[`FormattedNumber`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattednumber`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Este componente usa las API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatnumber`,children:(0,n.jsx)(r.code,{children:`formatNumber`})}),` e `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` y tiene `,(0,n.jsx)(r.code,{children:`props`}),` que corresponden a las opciones `,(0,n.jsx)(r.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedNumber`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`De forma predeterminada, `,(0,n.jsx)(r.code,{children:`<FormattedNumber>`}),` renderiza el número con formato dentro de un `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Si necesitas personalizar el renderizado, puedes envolverlo en otro elemento de React (recomendado) o pasar una función como hijo.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} />
`})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo de formato de valores monetarios`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} style="currency" currency="USD" />
`})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsxs)(r.strong,{children:[`Formato de números con `,(0,n.jsx)(r.code,{children:`unit`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Actualmente, esta función forma parte de `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:`NumberFormat`}),` de ES2020.
Ofrecemos un polyfill `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`aquí`}),` y los tipos de `,(0,n.jsx)(r.code,{children:`react-intl`}),` permiten pasar
una `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat#unidades-admitidas`,children:`unidad admitida`}),`. Por ejemplo:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  style="unit"
  unit="kilobyte"
  unitDisplay="narrow"
/>
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  unit="fahrenheit"
  unitDisplay="long"
  style="unit"
/>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattednumberparts`,children:[`FormattedNumberParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattednumberparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Compatibilidad con navegadores`,children:(0,n.jsxs)(r.p,{children:[`Se requiere
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatToParts`,children:`Intl.NumberFormat.prototype.formatToParts`}),`,
que no está disponible en navegadores antiguos. Usa nuestro
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`polyfill`}),` si necesitas compatibilidad con
ellos.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Este componente ofrece más opciones de personalización que `,(0,n.jsx)(r.code,{children:`FormattedNumber`}),` al permitir que la función que se pasa como hijo acceda a las partes del número con formato. Puedes consultar las partes disponibles `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat/formatToParts`,children:`aquí`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`parts`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormatPart`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumberParts value={1000}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedNumberParts>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedplural`,children:[`FormattedPlural`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedplural`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Este componente usa las API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatplural`,children:(0,n.jsx)(r.code,{children:`formatPlural`})}),` e `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:(0,n.jsx)(r.code,{children:`Intl.PluralRules`})}),` y tiene `,(0,n.jsx)(r.code,{children:`props`}),` que corresponden a las opciones `,(0,n.jsx)(r.code,{children:`Intl.PluralRulesOptions`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` PluralFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    other`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    zero`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    one`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    two`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    few`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    many`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedPlural`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`De forma predeterminada, `,(0,n.jsx)(r.code,{children:`<FormattedPlural>`}),` selecciona una `,(0,n.jsx)(r.a,{href:`http://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html`,children:`categoría de plural`}),` (`,(0,n.jsx)(r.code,{children:`zero`}),`, `,(0,n.jsx)(r.code,{children:`one`}),`, `,(0,n.jsx)(r.code,{children:`two`}),`, `,(0,n.jsx)(r.code,{children:`few`}),`, `,(0,n.jsx)(r.code,{children:`many`}),` u `,(0,n.jsx)(r.code,{children:`other`}),`) y renderiza el elemento de React correspondiente dentro de un `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Si necesitas personalizar el renderizado, puedes envolverlo en otro elemento de React (recomendado) o pasar una función como hijo.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedPlural value={10} one="message" other="messages" />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedlist`,children:[`FormattedList`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedlist`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Compatibilidad con navegadores`,children:(0,n.jsxs)(r.p,{children:[`Se requiere
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`,
que solo algunos navegadores admiten. Usa nuestro
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`polyfill`}),` si necesitas compatibilidad con
los demás navegadores.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Este componente usa la API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatlist`,children:(0,n.jsx)(r.code,{children:`formatList`})}),` e `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`. Sus props corresponden a `,(0,n.jsx)(r.code,{children:`Intl.ListFormatOptions`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`chunksOrString`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`React`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsxs)(r.p,{children:[`Cuando la configuración regional es `,(0,n.jsx)(r.code,{children:`en`}),`:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', 'myself', 'I']} />
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', <b>myself</b>, 'I']} />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedlistparts`,children:[`FormattedListParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedlistparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Compatibilidad con navegadores`,children:(0,n.jsxs)(r.p,{children:[`Se requiere
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`,
que solo algunos navegadores admiten. Usa nuestro
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`polyfill`}),` si necesitas compatibilidad con
los demás navegadores.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Este componente usa la API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#intlshape`,children:(0,n.jsx)(r.code,{children:`formatListToParts`})}),` e `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`. Sus props corresponden a `,(0,n.jsx)(r.code,{children:`Intl.ListFormatOptions`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`chunks`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Array`}),(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`React`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsxs)(r.p,{children:[`Cuando la configuración regional es `,(0,n.jsx)(r.code,{children:`en`}),`:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedListParts type="conjunction" value={['Me', 'myself', 'I']}>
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
`,(0,n.jsxs)(r.h2,{id:`formatteddisplayname`,children:[`FormattedDisplayName`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddisplayname`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Compatibilidad con navegadores`,children:(0,n.jsxs)(r.p,{children:[`Se requiere
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:`Intl.DisplayNames`}),`,
que solo algunos navegadores admiten. Usa nuestro
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`polyfill`}),` si necesitas compatibilidad con
los demás navegadores.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Este componente usa `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:(0,n.jsx)(r.code,{children:`formatDisplayName`})}),` e `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:(0,n.jsx)(r.code,{children:`Intl.DisplayNames`})}),`
y tiene `,(0,n.jsx)(r.code,{children:`props`}),` que corresponden a `,(0,n.jsx)(r.code,{children:`DisplayNameOptions`}),`. Es posible que necesites un `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`polyfill`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` FormatDisplayNameOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`Record`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`unknown`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsxs)(r.p,{children:[`Cuando la configuración regional es `,(0,n.jsx)(r.code,{children:`en`}),`:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="language" value="zh-Hans-SG" />
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="currency" value="JPY" />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedmessage`,children:[`FormattedMessage`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedmessage`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Este componente usa la API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatmessage`,children:(0,n.jsx)(r.code,{children:`formatMessage`})}),` y tiene `,(0,n.jsx)(r.code,{children:`props`}),` que corresponden a un `,(0,n.jsx)(r.a,{href:`#descriptor-de-mensaje`,children:`descriptor de mensaje`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`MessageDescriptor`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    values`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` object`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    tagName`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`chunks`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`sintaxis-de-mensajes`,children:[`Sintaxis de mensajes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#sintaxis-de-mensajes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`El formato de cadenas y mensajes es una función fundamental de React Intl que se basa en el `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`formato de mensajes ICU`}),` y usa la `,(0,n.jsx)(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`sintaxis de mensajes ICU`}),`. Esta sintaxis permite definir mensajes tanto sencillos como complejos, traducirlos y luego darles formato durante la ejecución.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Mensaje sencillo:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`Hello, {name}
`})})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Mensaje complejo:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`Hello, {name}, you have {itemCount, plural,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    =0 {no items}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    one {# item}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    other {# items}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`}.
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Consulta:`}),` `,(0,n.jsx)(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`Sintaxis de mensajes ICU`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`descriptor-de-mensaje`,children:[`Descriptor de mensaje`,(0,n.jsx)(r.a,{className:`header-link`,href:`#descriptor-de-mensaje`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`React Intl usa el concepto de descriptor de mensaje para definir los mensajes o cadenas predeterminados de tu aplicación. Las props de `,(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),` corresponden a un descriptor de mensaje. Los descriptores de mensaje son muy útiles para proporcionar los datos necesarios para traducir las cadenas o mensajes y contienen las siguientes propiedades:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:`id`}),`:`]}),` Un identificador único y estable del mensaje`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:`description`}),`:`]}),` Contexto para quien traduce el mensaje sobre cómo se usa en la interfaz`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:`defaultMessage`}),`:`]}),` El mensaje predeterminado (probablemente en inglés)`]}),`
`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  id`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  description`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(i,{type:`info`,title:`Compilación de descriptores de mensaje`,children:(0,n.jsxs)(r.p,{children:[`Los paquetes `,(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),` y
`,(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),` permiten compilar en
un AST los descriptores de mensaje definidos en archivos de código fuente
JavaScript para mejorar el rendimiento.`]})}),`
`,(0,n.jsxs)(r.h3,{id:`alternativas-en-el-formato-de-mensajes`,children:[`Alternativas en el formato de mensajes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#alternativas-en-el-formato-de-mensajes`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Las API de formato de mensajes ofrecen alternativas para las situaciones habituales en las que falla el formato. Como mínimo, siempre debería devolverse una cadena no vacía. Este es el algoritmo para elegir la alternativa:`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Busca el mensaje traducido correspondiente a `,(0,n.jsx)(r.code,{children:`id`}),` que se pasó a `,(0,n.jsx)(r.a,{href:`#intlprovider`,children:(0,n.jsx)(r.code,{children:`<IntlProvider>`})}),` y dale formato.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Si falla, da formato a `,(0,n.jsx)(r.code,{children:`defaultMessage`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Si falla, usa la plantilla original del mensaje traducido correspondiente a `,(0,n.jsx)(r.code,{children:`id`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Si falla, usa la plantilla original de `,(0,n.jsx)(r.code,{children:`defaultMessage`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Como último recurso, usa el valor literal de `,(0,n.jsx)(r.code,{children:`id`}),` del mensaje.`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`uso`,children:[`Uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`De forma predeterminada, `,(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),` renderiza la cadena con formato dentro de un `,(0,n.jsx)(r.code,{children:`<React.Fragment>`}),`. Si necesitas personalizar el renderizado, puedes envolverlo en otro elemento de React (recomendado), especificar otro `,(0,n.jsx)(r.code,{children:`tagName`}),` (por ejemplo, `,(0,n.jsx)(r.code,{children:`'div'`}),`) o pasar una función como hijo.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, {name}!"
  values={{
    name: 'Eric',
  }}
/>
`})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Ejemplo:`}),` función como hijo`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage id="title">{txt => <h1>{txt}</h1>}</FormattedMessage>
`})}),`
`,(0,n.jsx)(i,{type:`info`,title:`Mensaje sencillo`,children:(0,n.jsxs)(r.p,{children:[`Los mensajes pueden ser cadenas sencillas `,(0,n.jsx)(r.em,{children:`sin`}),` marcadores de posición. De
hecho, es el tipo de mensaje más habitual. Este caso está muy optimizado, pero
sigue ofreciendo las ventajas del `,(0,n.jsx)(r.a,{href:`#alternativas-en-el-formato-de-mensajes`,children:`procedimiento de selección de
alternativas`}),`.`]})}),`
`,(0,n.jsxs)(r.h3,{id:`formato-de-texto-enriquecido`,children:[`Formato de texto enriquecido`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formato-de-texto-enriquecido`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`En los descriptores tipados, un contrato `,(0,n.jsx)(r.code,{children:`MessageTag`}),` permite inferir el tipo del parámetro del callback como
`,(0,n.jsx)(r.code,{children:`React.ReactNode[]`}),`; no se necesita una anotación para el callback:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`FormattedMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageTag`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` greeting `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`defineMessage`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`b`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` MessageTag`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'greeting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello <b>world</b>'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`typed`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`Greeting`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),`
`]})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsxs)(r.span,{className:`token spread`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token spread operator`,children:`...`}),`greeting`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`values`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token function-variable function`,children:`b`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),` también admite texto enriquecido si especificas una etiqueta XML en el mensaje y la resuelves en la prop `,(0,n.jsx)(r.code,{children:`values`}),`. Por ejemplo:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, <b>Eric</b> {icon}"
  values={{
    b: chunks => <b>{chunks}</b>,
    icon: <svg />,
  }}
/>
`})}),`
`,(0,n.jsx)(r.p,{children:`Al permitir que se inserten etiquetas XML, queremos evitar que se pierda información contextual cuando necesites aplicar estilos a una parte de la cadena. Veamos un ejemplo más complejo:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        class="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong class="important">{chunks}</strong>,
  }}
/>
`})}),`
`,(0,n.jsxs)(r.h3,{id:`función-como-hijo`,children:[`Función como hijo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#función-como-hijo`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Como el formato de texto enriquecido permite insertar elementos `,(0,n.jsx)(r.code,{children:`ReactElement`}),`, cuando se pasa una función como hijo, esta recibe los fragmentos del mensaje con formato en un único parámetro.`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        class="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong class="important">{chunks}</strong>,
  }}
>
  {chunks => <h2>{chunks}</h2>}
</FormattedMessage>
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Todo el texto enriquecido se traduce en conjunto, lo que mejora la calidad del resultado. Esto también equipara la funcionalidad con la de otras bibliotecas de traducción, como `,(0,n.jsx)(r.a,{href:`https://projectfluent.org/`,children:`fluent`}),` de Mozilla (que usa el concepto de `,(0,n.jsx)(r.code,{children:`overlays`}),`).`]}),`
`,(0,n.jsxs)(r.p,{children:[`Al ampliar esta funcionalidad, también se podrían usar otros formatos de texto enriquecido, como `,(0,n.jsx)(r.a,{href:`https://daringfireball.net/projects/markdown/`,children:`Markdown`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`formattedduration`,children:[`FormattedDuration`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedduration`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Renderiza una duración mediante `,(0,n.jsx)(r.a,{href:`./api#formatduration`,children:(0,n.jsx)(r.code,{children:`formatDuration`})}),`. Su prop `,(0,n.jsx)(r.code,{children:`value`}),`
es un objeto que contiene unidades de duración. Puedes proporcionar las opciones de formato como
props o seleccionarlas mediante `,(0,n.jsx)(r.code,{children:`format`}),` en `,(0,n.jsx)(r.code,{children:`formats.duration`}),` del proveedor.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlProvider`}),` locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),(0,n.jsx)(r.span,{className:`token string`,children:`"en"`}),` formats`,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`duration`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`clock`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`style`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'digital'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`hours`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` minutes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`format`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`clock`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`minutes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` seconds`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`42`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsxs)(r.span,{className:`token special-attr`,children:[(0,n.jsx)(r.span,{className:`token attr-name`,children:`style`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),(0,n.jsx)(r.span,{className:`token value css language-css`,children:`long`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`    `}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`duration `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`duration`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`  `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlProvider`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Si no hay una función de renderizado, el componente usa `,(0,n.jsx)(r.code,{children:`textComponent`}),` del proveedor
(o un fragmento de React). Se actualiza cuando cambia la configuración regional o los formatos.
Se requiere compatibilidad nativa con `,(0,n.jsx)(r.code,{children:`Intl.DurationFormat`}),` o el
`,(0,n.jsxs)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:[`polyfill de `,(0,n.jsx)(r.code,{children:`@formatjs/intl-durationformat`})]}),`
correspondiente.`]}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddurationparts`,children:[`FormattedDurationParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddurationparts`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Llama a `,(0,n.jsx)(r.a,{href:`./api#formatdurationtoparts`,children:(0,n.jsx)(r.code,{children:`formatDurationToParts`})}),` con las mismas props
que `,(0,n.jsx)(r.code,{children:`FormattedDuration`}),`. Requiere una función como hijo, que recibe las partes
localizadas, incluidos los metadatos de unidad de duración para las partes numéricas.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`minutes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` seconds`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`42`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsxs)(r.span,{className:`token special-attr`,children:[(0,n.jsx)(r.span,{className:`token attr-name`,children:`style`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),(0,n.jsx)(r.span,{className:`token value css language-css`,children:`long`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`  `}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`parts `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`span`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`      `}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`parts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`map`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`part`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` index`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        part`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`===`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'integer'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`b`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`key`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`index`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`part`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`value`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`b`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` part`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`value`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`    `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`span`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};