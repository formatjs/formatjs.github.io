import{n as e,t}from"./index-ZhhymIh6.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Si bien nuestra guía de `,n.jsx(r.a,{href:`/docs/getting-started/installation`,children:`Instalación`}),` puede ayudarte a comenzar, esta guía te ofrece una visión general de cómo puede ser tu flujo de trabajo diario de traducción.`]}),`
`,n.jsx(r.p,{children:`Existen 2 tipos de herramientas y servicios de traducción:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Herramientas que funcionan localmente en tu computadora, al igual que tu IDE.`}),`
`,n.jsx(r.li,{children:`Servicios de traducción en la nube que requieren subir tus archivos de traducción. Estos requieren un pipeline de traducción con un flujo de trabajo complejo.`}),`
`]}),`
`,n.jsx(r.p,{children:`Esta guía te dará una idea de cómo trabajar con ambos tipos de herramientas.`}),`
`,n.jsxs(r.h2,{id:`flujo-de-trabajo-sencillo-de-aplicación-con-una-herramienta-de-traducción-local`,children:[`Flujo de trabajo sencillo de aplicación con una herramienta de traducción local`,n.jsx(r.a,{className:`header-link`,href:`#flujo-de-trabajo-sencillo-de-aplicación-con-una-herramienta-de-traducción-local`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`projectRoot
`}),n.jsx(r.span,{className:`code-line`,children:`|-- src
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- App.js
`}),n.jsx(r.span,{className:`code-line`,children:`|-- extracted
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- en.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- lang
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- de.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- package.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,n.jsxs(r.p,{children:[`Los archivos de traducción extraídos se guardan en la carpeta `,n.jsx(r.code,{children:`extracted`}),`, ya que tienen una estructura interna diferente (por ejemplo, contienen información adicional como comentarios). Los archivos de traducción generados durante el proceso de traducción se almacenan en la carpeta `,n.jsx(r.code,{children:`lang`}),`.`]}),`
`,n.jsxs(r.h3,{id:`el-flujo-de-trabajo`,children:[`El flujo de trabajo`,n.jsx(r.a,{className:`header-link`,href:`#el-flujo-de-trabajo`,children:`#`})]}),`
`,n.jsx(r.p,{children:`El flujo de trabajo tiene este aspecto:`}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/simple-workflow.svg`,alt:`Pipeline de traducción`})}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Extracción`}),`: Este paso recopila todos los `,n.jsx(r.code,{children:`defaultMessage`}),` de tu aplicación en un único archivo JSON junto con `,n.jsx(r.code,{children:`description`}),`, listo para ser traducido.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Edición`}),`: Edita las traducciones y guarda los cambios cuando termines.`]}),`
`,n.jsx(r.li,{children:`Los cambios aparecen de inmediato en tu compilación.`}),`
`]}),`
`,n.jsxs(r.h2,{id:`flujo-de-trabajo-complejo-de-aplicación-con-un-servicio-de-traducción-en-la-nube`,children:[`Flujo de trabajo complejo de aplicación con un servicio de traducción en la nube`,n.jsx(r.a,{className:`header-link`,href:`#flujo-de-trabajo-complejo-de-aplicación-con-un-servicio-de-traducción-en-la-nube`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`estructura-del-proyecto`,children:[`Estructura del proyecto`,n.jsx(r.a,{className:`header-link`,href:`#estructura-del-proyecto`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Un proyecto mínimo preparado para i18n puede tener la siguiente estructura:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`projectRoot
`}),n.jsx(r.span,{className:`code-line`,children:`|-- src
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- App.js
`}),n.jsx(r.span,{className:`code-line`,children:`|-- lang
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- en-US.json
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- package.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,n.jsxs(r.p,{children:[`donde la carpeta `,n.jsx(r.code,{children:`lang`}),` es el lugar en el que reside el archivo con las cadenas recopiladas de tu aplicación. La integración con un proveedor de traducción externo puede consumir el archivo `,n.jsx(r.code,{children:`en-US.json`}),` y generar `,n.jsx(r.code,{children:`fr.json`}),` u otros archivos de configuración regional según corresponda.`]}),`
`,n.jsxs(r.h3,{id:`pipeline`,children:[`Pipeline`,n.jsx(r.a,{className:`header-link`,href:`#pipeline`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Un pipeline de traducción genérico tiene un aspecto similar a este:`}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/workflow.svg`,alt:`Pipeline de traducción`})}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Extracción`}),`: Este paso recopila todos los `,n.jsx(r.code,{children:`defaultMessage`}),` de tu aplicación en un único archivo JSON junto con `,n.jsx(r.code,{children:`description`}),`, listo para ser traducido.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Subida de mensajes`}),`: Este paso sube el archivo JSON a tu proveedor de traducción.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Descarga de traducciones`}),`: Este paso consulta periódicamente a tu proveedor de traducción o se integra mediante webhooks para descargar los mensajes traducidos en el conjunto de configuraciones regionales que hayas configurado.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Commit`}),`: Este paso guarda los mensajes traducidos de vuelta en el repositorio de código.`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`dónde-entra-formatjs`,children:[`Dónde entra formatjs`,n.jsx(r.a,{className:`header-link`,href:`#dónde-entra-formatjs`,children:`#`})]}),`
`,n.jsx(r.p,{children:`El objetivo de este proyecto no es ofrecer una solución para todo el pipeline, sino centrarse en la experiencia de desarrollo mediante herramientas y buenas prácticas para que los desarrolladores tengan presente la i18n. Esto incluye:`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Declaración de mensajes preparados para i18n`}),`
`,n.jsx(r.li,{children:`Linter que exige el cumplimiento de estos mensajes`}),`
`,n.jsx(r.li,{children:`CLI para extracción y compilación`}),`
`,n.jsx(r.li,{children:`Polyfills para entornos de ejecución de i18n estables`}),`
`,n.jsx(r.li,{children:`Plugin de empaquetador para compilar TypeScript/JavaScript`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};