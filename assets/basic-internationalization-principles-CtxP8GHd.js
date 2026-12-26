import{n as e,t}from"./index-BdsAH8Df.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`qué-es-la-internacionalización-y-por-qué-es-importante`,children:[`¿Qué es la internacionalización y por qué es importante?`,n.jsx(r.a,{className:`header-link`,href:`#qué-es-la-internacionalización-y-por-qué-es-importante`,children:`#`})]}),`
`,n.jsx(r.p,{children:`El software internacionalizado admite los idiomas y las costumbres culturales de personas de todo el mundo. La Web llega a todos los rincones del planeta. Las aplicaciones web internacionalizadas ofrecen una excelente experiencia de uso a personas de cualquier lugar.`}),`
`,n.jsx(r.p,{children:`El software localizado se adapta a un idioma y una cultura específicos al traducir los textos al idioma del usuario y dar formato a los datos según sus expectativas. Por lo general, las aplicaciones se localizan para un conjunto reducido de configuraciones regionales.`}),`
`,n.jsxs(r.p,{children:[`La `,n.jsx(r.a,{href:`https://github.com/tc39/ecma402`,children:`especificación de internacionalización de JavaScript ECMA-402`}),` ofrece una excelente descripción general.`]}),`
`,n.jsxs(r.h2,{id:`configuraciones-regionales-idioma-y-región`,children:[`Configuraciones regionales: idioma y región`,n.jsx(r.a,{className:`header-link`,href:`#configuraciones-regionales-idioma-y-región`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Una «configuración regional» refleja las expectativas lingüísticas y culturales de una región. Se representa mediante un «código de configuración regional» definido en `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35.html#Identifiers`,children:`UTS LDML`}),`.`]}),`
`,n.jsx(r.p,{children:`Este código consta de varias partes separadas por guiones (-). La primera es una cadena corta que representa el idioma. La segunda, opcional, es una cadena corta que representa la región. Además, se pueden especificar diversas extensiones y variantes.`}),`
`,n.jsxs(r.p,{children:[`Para saber cómo elegir los componentes adecuados de una configuración regional, consulta el `,n.jsx(r.a,{href:`https://www.w3.org/International/questions/qa-choosing-language-tags`,children:`artículo del W3C sobre la selección de etiquetas de idioma`}),`.`]}),`
`,n.jsx(r.p,{children:`Por lo general, las aplicaciones web se localizan solo para un idioma o una combinación de idioma y región. Estos son algunos ejemplos de códigos de configuración regional:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`en`}),` para el inglés`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`en-US`}),` para el inglés de Estados Unidos`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`en-GB`}),` para el inglés del Reino Unido`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`es-AR`}),` para el español de Argentina`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ar-001`}),` para el árabe de todo el mundo`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ar-AE`}),` para el árabe de los Emiratos Árabes Unidos`]}),`
`]}),`
`,n.jsx(r.p,{children:`La mayoría de las aplicaciones internacionalizadas solo admiten unas pocas configuraciones regionales.`}),`
`,n.jsxs(r.h2,{id:`traducción-de-cadenas`,children:[`Traducción de cadenas`,n.jsx(r.a,{className:`header-link`,href:`#traducción-de-cadenas`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Es probable que tu aplicación contenga texto en un idioma natural, como el inglés o el japonés. Para admitir otras configuraciones regionales, tendrás que traducir esas cadenas.`}),`
`,n.jsx(r.p,{children:`FormatJS te permite escribir el «software» central de tu aplicación sin código específico para cada traducción. Las particularidades de cada configuración regional se encapsulan en las cadenas traducidas y en nuestras bibliotecas.`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` messages `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  en`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  fr`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Bonjour {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Usamos la `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`sintaxis de mensajes ICU`}),`, que también se utiliza en `,n.jsx(r.a,{href:`http://docs.oracle.com/javase/7/docs/api/java/text/MessageFormat.html`,children:`Java`}),`, C, PHP y otras plataformas.`]}),`
`,n.jsxs(r.h2,{id:`empaquetado-de-cadenas-traducidas`,children:[`Empaquetado de cadenas traducidas`,n.jsx(r.a,{className:`header-link`,href:`#empaquetado-de-cadenas-traducidas`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Es habitual organizar las traducciones principalmente por configuración regional, ya que solo necesitas las traducciones de la configuración regional actual del usuario. Nuestras integraciones con bibliotecas de plantillas y componentes están diseñadas para trabajar con las traducciones de una sola configuración regional. Si tu aplicación es compleja, puedes subdividir las traducciones, por ejemplo, por página o sección del sitio.`}),`
`,n.jsxs(r.h2,{id:`estructura-del-código`,children:[`Estructura del código`,n.jsx(r.a,{className:`header-link`,href:`#estructura-del-código`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Para dar formato a los datos y las cadenas traducidas y presentarlos, se suelen seguir estos pasos:`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Determina la configuración regional del usuario como se describe en la guía de entornos de ejecución.`}),`
`,n.jsxs(r.li,{children:[`Configura una de las integraciones de FormatJS con los siguientes datos:`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`La configuración regional actual del usuario`}),`
`,n.jsx(r.li,{children:`Las cadenas traducidas para esa configuración regional`}),`
`,n.jsx(r.li,{children:`Opcionalmente, los formatos personalizados que necesites`}),`
`]}),`
`]}),`
`,n.jsx(r.li,{children:`Llama al motor de plantillas y pásale los datos a los que debes dar formato.`}),`
`]}),`
`,n.jsxs(r.p,{children:[`Para obtener consejos prácticos sobre cómo redactar mensajes fáciles de traducir, consulta `,n.jsx(r.a,{href:`/docs/guides/best-practices`,children:`Mejores prácticas de internacionalización`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};