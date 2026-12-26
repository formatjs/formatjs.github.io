import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`Da formato a cadenas de mensajes ICU con marcadores de posición de número, fecha, plural y select para crear mensajes localizados.`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/intl-messageformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/intl-messageformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/intl-messageformat`,alt:`intl-messageformat minzipped size`})]}),`
`,n.jsxs(r.h2,{id:`descripción-general`,children:[`Descripción general`,n.jsx(r.a,{className:`header-link`,href:`#descripción-general`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`objetivos`,children:[`Objetivos`,n.jsx(r.a,{className:`header-link`,href:`#objetivos`,children:`#`})]}),`
`,n.jsx(r.p,{children:`El objetivo de este paquete es ofrecerte una forma de gestionar los mensajes de texto de tu aplicación JavaScript y darles formato como cadenas localizadas para las personas que la usan. Puedes usar este paquete en el navegador y en el servidor mediante Node.js.`}),`
`,n.jsxs(r.p,{children:[`Esta implementación se basa en la `,n.jsx(r.a,{href:`https://web.archive.org/web/20170121112743/http://wiki.ecmascript.org/doku.php?id=globalization:messageformatting`,children:`propuesta Strawman`}),`, aunque se aparta de ella en algunos puntos.`]}),`
`,n.jsx(i,{type:`info`,title:`Cambios futuros`,children:n.jsxs(r.p,{children:[`Esta API `,n.jsx(r.code,{children:`IntlMessageFormat`}),` puede cambiar para mantenerse alineada con
ECMA-402, pero este paquete seguirá `,n.jsx(r.a,{href:`http://semver.org/`,children:`semver`}),`.`]})}),`
`,n.jsxs(r.h3,{id:`cómo-funciona`,children:[`Cómo funciona`,n.jsx(r.a,{className:`header-link`,href:`#cómo-funciona`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Los mensajes se pasan al constructor como un mensaje `,n.jsx(r.code,{children:`String`}),` o como un objeto `,n.jsx(r.a,{href:`/docs/icu-messageformat-parser`,children:`AST previamente analizado`}),`.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` msg `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` locales`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`formats`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`opts`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`La cadena `,n.jsx(r.code,{children:`message`}),` se analiza y luego se almacena internamente en una forma compilada, optimizada para que el método `,n.jsx(r.code,{children:`format()`}),` produzca la cadena formateada que se muestra al usuario.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` output `,n.jsx(r.span,{className:`token operator`,children:`=`}),` msg`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`values`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`ejemplo-de-uso-habitual`,children:[`Ejemplo de uso habitual`,n.jsx(r.a,{className:`header-link`,href:`#ejemplo-de-uso-habitual`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Un ejemplo muy habitual es dar formato a mensajes que contienen números con etiquetas de plural. Con este paquete puedes asegurarte de que la cadena tenga el formato correcto para la configuración regional de cada persona, por ejemplo:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {You have no photos.}
      =1 {You have one photo.}
      other {You have # photos.}
    }\`,
  'en-US'
).format({numPhotos: 1000})
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {Usted no tiene fotos.}
      =1 {Usted tiene una foto.}
      other {Usted tiene # fotos.}
    }\`,
  'es-ES'
).format({numPhotos: 1000})
`})}),`
`,n.jsxs(r.h3,{id:`sintaxis-de-los-mensajes`,children:[`Sintaxis de los mensajes`,n.jsx(r.a,{className:`header-link`,href:`#sintaxis-de-los-mensajes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`La sintaxis de mensajes que usa este paquete no es propietaria; de hecho, es una sintaxis estándar y común que funciona en distintos lenguajes de programación y que los traductores profesionales conocen bien. Este paquete usa la `,n.jsx(r.strong,{children:n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`sintaxis de mensajes ICU`})}),` y funciona con todos los `,n.jsx(r.a,{href:`http://cldr.unicode.org/`,children:`idiomas de CLDR`}),` que tienen reglas de plural definidas.`]}),`
`,n.jsxs(r.h3,{id:`características`,children:[`Características`,n.jsx(r.a,{className:`header-link`,href:`#características`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Usa estándares de la industria: la `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`sintaxis de mensajes ICU`}),` y los `,n.jsx(r.a,{href:`http://cldr.unicode.org/`,children:`datos de configuración regional de CLDR`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Admite los argumentos de mensaje `,n.jsx(r.strong,{children:`plural`}),`, `,n.jsx(r.strong,{children:`select`}),` y `,n.jsx(r.strong,{children:`selectordinal`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Da formato a números y fechas/horas en los mensajes mediante `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` e `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),`, respectivamente.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Está optimizado para llamadas repetidas al método `,n.jsx(r.code,{children:`format()`}),` de una instancia de `,n.jsx(r.code,{children:`IntlMessageFormat`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:`Permite definir estilos y opciones de formato personalizados.`}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Admite secuencias de escape para los caracteres de la sintaxis de mensajes; por ejemplo, `,n.jsx(r.code,{children:`"'{foo}'"`}),` generará `,n.jsx(r.code,{children:`"{foo}"`}),` en la salida formateada, en lugar de interpretarlo como un argumento `,n.jsx(r.code,{children:`foo`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`dependencia-de-intl-moderno`,children:[`Dependencia de `,n.jsx(r.code,{children:`Intl`}),` moderno`,n.jsx(r.a,{className:`header-link`,href:`#dependencia-de-intl-moderno`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este paquete supone que el objeto global `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl`,children:n.jsx(r.code,{children:`Intl`})}),` existe en el entorno de ejecución. `,n.jsx(r.code,{children:`Intl`}),` está presente en todos los navegadores modernos y en Node (con ICU completo). Los métodos de `,n.jsx(r.code,{children:`Intl`}),` de los que dependemos son:`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`Intl.NumberFormat`}),` para dar formato a números (se puede cubrir con un polyfill mediante `,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`@formatjs/intl-numberformat`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` para dar formato a fechas y horas (se puede cubrir con un polyfill mediante `,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`@formatjs/intl-datetimeformat`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`Intl.PluralRules`}),` para el formato de plurales y ordinales (se puede cubrir con un polyfill mediante `,n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`@formatjs/intl-pluralrules`}),`)`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`carga-de-intl-messageformat-en-un-navegador`,children:[`Carga de Intl MessageFormat en un navegador`,n.jsx(r.a,{className:`header-link`,href:`#carga-de-intl-messageformat-en-un-navegador`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`intl-messageformat/intl-messageformat.iife.js`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`El script define una variable global `,n.jsx(r.code,{children:`IntlMessageFormat`}),` que contiene las exportaciones del paquete, por lo que el constructor es `,n.jsx(r.code,{children:`IntlMessageFormat.IntlMessageFormat`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`,children:n.jsx(r.span,{className:`token language-javascript`,children:`
`})})]}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`IntlMessageFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`    `,n.jsx(r.span,{className:`token string`,children:`'Hello {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`    `,n.jsx(r.span,{className:`token string`,children:`'en-US'`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token console class-name`,children:`console`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`log`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`name`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Ada'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token script`,children:n.jsx(r.span,{className:`token language-javascript`})}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`carga-de-intl-messageformat-en-nodejs`,children:[`Carga de Intl MessageFormat en Node.js`,n.jsx(r.a,{className:`header-link`,href:`#carga-de-intl-messageformat-en-nodejs`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]})})}),`
`,n.jsx(r.p,{children:n.jsxs(r.strong,{children:[`NOTA: Tu Node debe incluir `,n.jsx(r.a,{href:`https://nodejs.org/api/intl.html`,children:`ICU completo`})]})}),`
`,n.jsxs(r.h2,{id:`api-pública`,children:[`API pública`,n.jsx(r.a,{className:`header-link`,href:`#api-pública`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`constructor-intlmessageformat`,children:[`Constructor `,n.jsx(r.code,{children:`IntlMessageFormat`}),n.jsx(r.a,{className:`header-link`,href:`#constructor-intlmessageformat`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Para crear un mensaje al que dar formato, usa el constructor `,n.jsx(r.code,{children:`IntlMessageFormat`}),`. El constructor recibe cuatro parámetros:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`message: string | AST`})}),` - Mensaje de texto (o AST previamente analizado) que sirve como patrón de formato.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`locales: string | string[]`})}),` - Una cadena con una etiqueta de idioma BCP 47 o un array de esas cadenas. Si no proporcionas una configuración regional, se usará la configuración regional predeterminada. Cuando se proporciona un array de configuraciones regionales, se comprueba cada elemento y las configuraciones regionales de las que hereda, y se devuelve la primera que tenga datos de configuración regional registrados. `,n.jsxs(r.strong,{children:[`Consulta `,n.jsx(r.a,{href:`#resoluci%C3%B3n-de-la-configuraci%C3%B3n-regional`,children:`Resolución de la configuración regional`}),` para obtener más detalles.`]})]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formats?: object`})}),` - Objeto opcional con opciones definidas por el usuario para los estilos de formato.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`opts?: { formatters?: Formatters, ignoreTag?: boolean }`})}),` - Parámetro opcional de configuración.`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`formatters`}),`: mapa que contiene formateadores memoizados para mejorar el rendimiento.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ignoreTag`}),`: indica si las etiquetas HTML/XML se tratan como literales de cadena en lugar de analizarse como tokens de etiqueta. Cuando es `,n.jsx(r.code,{children:`false`}),`, solo permitimos etiquetas simples sin atributos`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` msg `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'My name is {name}.'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`resolución-de-la-configuración-regional`,children:[`Resolución de la configuración regional`,n.jsx(r.a,{className:`header-link`,href:`#resolución-de-la-configuración-regional`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`IntlMessageFormat`}),` usa `,n.jsx(r.code,{children:`Intl.NumberFormat.supportedLocalesOf()`}),` para determinar qué datos de configuración regional usar según el valor de `,n.jsx(r.code,{children:`locales`}),` que se pasa al constructor. Puedes conocer el resultado de este proceso de resolución llamando al método de prototipo `,n.jsx(r.code,{children:`resolvedOptions()`}),`.`]}),`
`,n.jsxs(r.h3,{id:`método-resolvedoptions`,children:[`Método `,n.jsx(r.code,{children:`resolvedOptions()`}),n.jsx(r.a,{className:`header-link`,href:`#método-resolvedoptions`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este método devuelve un objeto con los valores de las opciones que se resolvieron al crear la instancia. Actualmente solo contiene la propiedad `,n.jsx(r.code,{children:`locale`}),`; este es un ejemplo:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('', 'en-us').resolvedOptions().locale
`})}),`
`,n.jsxs(r.p,{children:[`Observa que la configuración regional especificada estaba completamente en minúsculas, `,n.jsx(r.code,{children:`"en-us"`}),`, pero se resolvió y normalizó como `,n.jsx(r.code,{children:`"en-US"`}),`.`]}),`
`,n.jsxs(r.h3,{id:`método-formatvalues`,children:[`Método `,n.jsx(r.code,{children:`format(values)`}),n.jsx(r.a,{className:`header-link`,href:`#método-formatvalues`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Una vez creado el mensaje, para darle formato se llama al método `,n.jsx(r.code,{children:`format()`}),` de la instancia y se le pasa una colección de `,n.jsx(r.code,{children:`values`}),`:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('My name is {name}.', 'en-US').format({name: 'Eric'})
`})}),`
`,n.jsx(i,{type:`danger`,title:`marcadores de posición`,children:n.jsxs(r.p,{children:[`Se `,n.jsx(r.strong,{children:`debe`}),` proporcionar un valor para cada argumento del patrón de mensaje
con el que se creó la instancia.`]})}),`
`,n.jsxs(r.h4,{id:`compatibilidad-con-texto-enriquecido`,children:[`Compatibilidad con texto enriquecido`,n.jsx(r.a,{className:`header-link`,href:`#compatibilidad-con-texto-enriquecido`,children:`#`})]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('hello <b>world</b>', 'en').format({
  b: chunks => <strong>{chunks}</strong>,
})
`})}),`
`,n.jsxs(r.p,{children:[`Admitimos etiquetas XML incrustadas en el mensaje, por ejemplo `,n.jsx(r.code,{children:`this is a <b>strong</b> tag`}),`. No pretende ser un método completo para incrustar HTML, sino una forma de etiquetar fragmentos de texto concretos para que la traducción tenga más contexto. Por lo tanto, se aplican las siguientes restricciones:`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`También se ignoran los atributos de las etiquetas HTML.`}),`
`,n.jsxs(r.li,{children:[`Las etiquetas de cierre automático se tratan como literales de cadena y no se admiten; usa en su lugar un marcador de posición ICU normal, como `,n.jsx(r.code,{children:`{placeholder}`}),`.`]}),`
`,n.jsx(r.li,{children:`Todas las etiquetas especificadas deben tener valores correspondientes; si falta alguno,
se lanzará un error, por ejemplo:`}),`
`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`function () {
  try {
    return new IntlMessageFormat('a <foo>strong</foo>').format()
  } catch (e) {
    return String(e)
  }
}
`})}),`
`,n.jsxs(r.ol,{start:`4`,children:[`
`,n.jsx(r.li,{children:`Las etiquetas XML/HTML se escapan con apóstrofos, igual que otras construcciones de ICU. Para escaparlas, puedes hacer cosas como:`}),`
`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("I '<'3 cats").format()
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>'").format()
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>' with '<a>'{placeholder}'</a>'").format(
  {placeholder: 'some word'}
)
`})}),`
`,n.jsxs(r.ol,{start:`5`,children:[`
`,n.jsx(r.li,{children:`Las etiquetas HTML válidas incrustadas son, por ahora, una zona gris, ya que no admitimos la especificación completa de HTML/XHTML/XML.`}),`
`]}),`
`,n.jsxs(r.h3,{id:`método-getast`,children:[`Método `,n.jsx(r.code,{children:`getAst`}),n.jsx(r.a,{className:`header-link`,href:`#método-getast`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Devuelve el AST subyacente del mensaje compilado.`}),`
`,n.jsxs(r.h3,{id:`esqueletos-de-fecha-hora-y-número`,children:[`Esqueletos de fecha, hora y número`,n.jsx(r.a,{className:`header-link`,href:`#esqueletos-de-fecha-hora-y-número`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Admitimos los esqueletos de números de ICU y un subconjunto de los esqueletos de fecha y hora para personalizar aún más los formatos.`}),`
`,n.jsxs(r.h4,{id:`esqueleto-de-número`,children:[`Esqueleto de número`,n.jsx(r.a,{className:`header-link`,href:`#esqueleto-de-número`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Ejemplo:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  'The price is: {price, number, ::currency/EUR}',
  'en-GB'
).format({price: 100})
`})}),`
`,n.jsxs(r.p,{children:[`Puedes encontrar el conjunto completo de opciones y la sintaxis `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`aquí`})]}),`
`,n.jsxs(r.h4,{id:`esqueleto-de-fecha-y-hora`,children:[`Esqueleto de fecha y hora`,n.jsx(r.a,{className:`header-link`,href:`#esqueleto-de-fecha-y-hora`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ICU ofrece una `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`amplia variedad de patrones`}),` para personalizar el formato de fecha y hora. Sin embargo, no todos están disponibles a través de la API Intl de ECMA402. Por lo tanto, nuestro analizador solo admite los siguientes patrones`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Símbolo`}),n.jsx(r.th,{children:`Significado`}),n.jsx(r.th,{children:`Notas`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`Designador de era`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`año`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`mes del año`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`mes del año independiente`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`día del mes`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`día de la semana`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`día de la semana local`}),n.jsxs(r.td,{children:[`No se admite `,n.jsx(r.code,{children:`e..eee`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`día de la semana local independiente`}),n.jsxs(r.td,{children:[`No se admite `,n.jsx(r.code,{children:`c..ccc`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`indicador AM/PM`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`Hora [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`Hora [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`Hora [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`Hora [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`Minuto`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`Segundo`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`Zona horaria`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsx(r.p,{children:`Ejemplo:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('Today is: {now, date, ::yyyyMMdd}', 'en-GB').format({
  now: new Date(),
})
`})}),`
`,n.jsxs(r.h2,{id:`uso-avanzado`,children:[`Uso avanzado`,n.jsx(r.a,{className:`header-link`,href:`#uso-avanzado`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`paso-de-un-ast`,children:[`Paso de un AST`,n.jsx(r.a,{className:`header-link`,href:`#paso-de-un-ast`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Puedes pasar un AST previamente analizado a IntlMessageFormat de esta forma:`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// is equivalent to`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Esto mejora el rendimiento en casos como SSR o en plataformas que admiten precarga o precompilación, ya que el `,n.jsx(r.code,{children:`AST`}),` se puede almacenar en caché.`]}),`
`,n.jsxs(r.p,{children:[`Si todos los mensajes son AST, crea un alias de `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser`}),` a `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),` para excluir el analizador. Consulta la `,n.jsx(r.a,{href:`/docs/guides/advanced-usage#react-intl-sin-analizador`,children:`configuración del empaquetador`}),`.`]}),`
`,n.jsxs(r.h3,{id:`formateadores`,children:[`Formateadores`,n.jsx(r.a,{className:`header-link`,href:`#formateadores`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`En los mensajes complejos, inicializar los constructores `,n.jsx(r.code,{children:`Intl.*`}),` puede resultar costoso. Por eso permitimos que el usuario pase `,n.jsx(r.code,{children:`formatters`}),` para proporcionar instancias memoizadas de estos objetos `,n.jsx(r.code,{children:`Intl`}),`. Esta opción, combinada con el `,n.jsx(r.a,{href:`#paso-de-un-ast`,children:`paso de un AST`}),` y `,n.jsx(r.code,{children:`fast-memoize`}),`, puede acelerar el proceso hasta 30 veces, según la prueba de rendimiento que aparece más abajo.`]}),`
`,n.jsx(r.p,{children:`Por ejemplo:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatters `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getNumberFormat`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`NumberFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getDateTimeFormat`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getPluralRules`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`PluralRules`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello {number, number}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token keyword`,children:`undefined`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  formatters`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:"// prints out `hello, 3`"}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`prueba-de-rendimiento`,children:[`Prueba de rendimiento`,n.jsx(r.a,{className:`header-link`,href:`#prueba-de-rendimiento`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`format_cached_complex_msg x 153,868 ops/sec ±1.13% (85 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`format_cached_string_msg x 21,661,621 ops/sec ±4.06% (84 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_complex_msg_preparsed x 719,056 ops/sec ±2.83% (78 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_complex_msg x 12,844 ops/sec ±1.97% (85 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_string_msg x 409,770 ops/sec ±2.57% (79 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex msg format x 12,065 ops/sec ±1.66% (81 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex msg w/ formatters format x 11,649 ops/sec ±2.05% (78 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex preparsed msg w/ formatters format x 597,153 ops/sec ±1.46% (90 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex preparsed msg w/ new formatters format x 684,263 ops/sec ±1.37% (89 runs sampled)
`})]})}),`
`,n.jsxs(r.h2,{id:`contratos-de-argumentos-tipados`,children:[`Contratos de argumentos tipados`,n.jsx(r.a,{className:`header-link`,href:`#contratos-de-argumentos-tipados`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Las API tipadas requieren TypeScript 5.4 o posterior.`}),`
`,n.jsxs(r.p,{children:[`Pasa un contrato de argumentos como genérico de la clase para comprobar `,n.jsx(r.code,{children:`format`}),` y
`,n.jsx(r.code,{children:`formatToParts`}),`. Si omites el genérico, se mantiene la API permisiva existente: TypeScript no
infiere los argumentos obligatorios ni sus tipos a partir del literal del mensaje. La falta de valores
puede seguir provocando un error de formato en tiempo de ejecución.`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` bigint`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} other {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'en'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// OK`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'two'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// TypeScript error`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`formatToParts`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// TypeScript error: missing count`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`El contrato funciona tanto con cadenas de mensajes como con AST analizados. La regla opcional
`,n.jsx(r.a,{href:`/docs/tooling/linter#enforce-message-types`,children:n.jsx(r.code,{children:`formatjs/enforce-message-types`})}),`
genera y actualiza el genérico para las cadenas estáticas mediante el
analizador ICU. TypeScript por sí solo no verifica que un contrato escrito a mano coincida con
el mensaje.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`MessageValue`}),` describe un argumento sin formato. `,n.jsx(r.code,{children:`MessageTag`}),` describe un
callback de texto enriquecido. Para los objetos enriquecidos, proporciona el tipo de salida a `,n.jsx(r.code,{children:`format<T>`}),` o
`,n.jsx(r.code,{children:`formatToParts<T>`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageTag`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` rich `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`b`,n.jsx(r.span,{className:`token operator`,children:`:`}),` MessageTag`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'<b>Hello</b>'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` result `,n.jsx(r.span,{className:`token operator`,children:`=`}),` rich`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`format`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`unknown`}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function-variable function`,children:`b`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Estos contratos también sustentan los descriptores tipados de `,n.jsx(r.code,{children:`@formatjs/intl`}),` y React Intl.
Las integraciones con frameworks proporcionan sus propios tipos de valores enriquecidos; el contrato compartido
no depende de React ni de los descriptores de mensaje.`]}),`
`,n.jsxs(r.p,{children:[`A diferencia de los métodos de los frameworks, esta clase recibe `,n.jsx(r.code,{children:`Values`}),` en
`,n.jsx(r.code,{children:`IntlMessageFormat<Values>`}),` y la salida enriquecida en `,n.jsx(r.code,{children:`format<RichOutput>`}),` o
`,n.jsx(r.code,{children:`formatToParts<RichOutput>`}),`. Consulta las guías de
`,n.jsx(r.a,{href:`/docs/intl#argumentos-de-mensaje-tipados`,children:`núcleo de Intl`}),` y
`,n.jsx(r.a,{href:`/docs/react-intl/api#argumentos-de-mensaje-tipados`,children:`React Intl`}),` para
`,n.jsx(r.code,{children:`formatMessage<Values, RichOutput>`}),` y `,n.jsx(r.code,{children:`$t<Values, RichOutput>`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Las propiedades del contrato pueden ser opcionales, por ejemplo `,n.jsx(r.code,{children:`{count?: number}`}),` o
`,n.jsx(r.code,{children:`{b?: MessageTag}`}),`. Sus tipos se comprueban cuando se proporcionan. Si todas las propiedades son
opcionales, se puede omitir el argumento de valores; los requisitos de ICU en tiempo de ejecución siguen aplicándose.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};