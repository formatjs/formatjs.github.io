import{n as e,t}from"./index-uTVgQoHT.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Si bien nuestra guía de `,(0,n.jsx)(r.a,{href:`/docs/getting-started/installation`,children:`Instalación`}),` puede ayudarte a comenzar, esta guía te ofrece una visión general de cómo puede ser tu flujo de trabajo diario de traducción.`]}),`
`,(0,n.jsx)(r.p,{children:`Existen 2 tipos de herramientas y servicios de traducción:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Herramientas que funcionan localmente en tu computadora, al igual que tu IDE.`}),`
`,(0,n.jsx)(r.li,{children:`Servicios de traducción en la nube que requieren subir tus archivos de traducción. Estos requieren un pipeline de traducción con un flujo de trabajo complejo.`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Esta guía te dará una idea de cómo trabajar con ambos tipos de herramientas.`}),`
`,(0,n.jsxs)(r.h2,{id:`flujo-de-trabajo-sencillo-de-aplicación-con-una-herramienta-de-traducción-local`,children:[`Flujo de trabajo sencillo de aplicación con una herramienta de traducción local`,(0,n.jsx)(r.a,{className:`header-link`,href:`#flujo-de-trabajo-sencillo-de-aplicación-con-una-herramienta-de-traducción-local`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`projectRoot
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- src
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- App.js
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- extracted
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- en.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- lang
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- de.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- package.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Los archivos de traducción extraídos se guardan en la carpeta `,(0,n.jsx)(r.code,{children:`extracted`}),`, ya que tienen una estructura interna diferente (por ejemplo, contienen información adicional como comentarios). Los archivos de traducción generados durante el proceso de traducción se almacenan en la carpeta `,(0,n.jsx)(r.code,{children:`lang`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`el-flujo-de-trabajo`,children:[`El flujo de trabajo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#el-flujo-de-trabajo`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`El flujo de trabajo tiene este aspecto:`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/simple-workflow.svg`,alt:`Pipeline de traducción`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Extracción`}),`: Este paso recopila todos los `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` de tu aplicación en un único archivo JSON junto con `,(0,n.jsx)(r.code,{children:`description`}),`, listo para ser traducido.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Edición`}),`: Edita las traducciones y guarda los cambios cuando termines.`]}),`
`,(0,n.jsx)(r.li,{children:`Los cambios aparecen de inmediato en tu compilación.`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`flujo-de-trabajo-complejo-de-aplicación-con-un-servicio-de-traducción-en-la-nube`,children:[`Flujo de trabajo complejo de aplicación con un servicio de traducción en la nube`,(0,n.jsx)(r.a,{className:`header-link`,href:`#flujo-de-trabajo-complejo-de-aplicación-con-un-servicio-de-traducción-en-la-nube`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`estructura-del-proyecto`,children:[`Estructura del proyecto`,(0,n.jsx)(r.a,{className:`header-link`,href:`#estructura-del-proyecto`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Un proyecto mínimo preparado para i18n puede tener la siguiente estructura:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`projectRoot
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- src
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- App.js
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- lang
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- en-US.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- package.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`donde la carpeta `,(0,n.jsx)(r.code,{children:`lang`}),` es el lugar en el que reside el archivo con las cadenas recopiladas de tu aplicación. La integración con un proveedor de traducción externo puede consumir el archivo `,(0,n.jsx)(r.code,{children:`en-US.json`}),` y generar `,(0,n.jsx)(r.code,{children:`fr.json`}),` u otros archivos de configuración regional según corresponda.`]}),`
`,(0,n.jsxs)(r.h3,{id:`pipeline`,children:[`Pipeline`,(0,n.jsx)(r.a,{className:`header-link`,href:`#pipeline`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Un pipeline de traducción genérico tiene un aspecto similar a este:`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/workflow.svg`,alt:`Pipeline de traducción`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Extracción`}),`: Este paso recopila todos los `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` de tu aplicación en un único archivo JSON junto con `,(0,n.jsx)(r.code,{children:`description`}),`, listo para ser traducido.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Subida de mensajes`}),`: Este paso sube el archivo JSON a tu proveedor de traducción.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Descarga de traducciones`}),`: Este paso consulta periódicamente a tu proveedor de traducción o se integra mediante webhooks para descargar los mensajes traducidos en el conjunto de configuraciones regionales que hayas configurado.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Commit`}),`: Este paso guarda los mensajes traducidos de vuelta en el repositorio de código.`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`dónde-entra-formatjs`,children:[`Dónde entra formatjs`,(0,n.jsx)(r.a,{className:`header-link`,href:`#dónde-entra-formatjs`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`El objetivo de este proyecto no es ofrecer una solución para todo el pipeline, sino centrarse en la experiencia de desarrollo mediante herramientas y buenas prácticas para que los desarrolladores tengan presente la i18n. Esto incluye:`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Declaración de mensajes preparados para i18n`}),`
`,(0,n.jsx)(r.li,{children:`Linter que exige el cumplimiento de estos mensajes`}),`
`,(0,n.jsx)(r.li,{children:`CLI para extracción y compilación`}),`
`,(0,n.jsx)(r.li,{children:`Polyfills para entornos de ejecución de i18n estables`}),`
`,(0,n.jsx)(r.li,{children:`Plugin de empaquetador para compilar TypeScript/JavaScript`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};