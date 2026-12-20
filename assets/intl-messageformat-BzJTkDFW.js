import{n as e,t}from"./index-BYhftKF9.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||a(`Admonition`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`Da formato a cadenas de mensajes ICU con marcadores de posición de número, fecha, plural y select para crear mensajes localizados.`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/intl-messageformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/intl-messageformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/intl-messageformat`,alt:`intl-messageformat minzipped size`})]}),`
`,(0,n.jsxs)(r.h2,{id:`descripción-general`,children:[`Descripción general`,(0,n.jsx)(r.a,{className:`header-link`,href:`#descripción-general`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`objetivos`,children:[`Objetivos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#objetivos`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`El objetivo de este paquete es ofrecerte una forma de gestionar los mensajes de texto de tu aplicación JavaScript y darles formato como cadenas localizadas para las personas que la usan. Puedes usar este paquete en el navegador y en el servidor mediante Node.js.`}),`
`,(0,n.jsxs)(r.p,{children:[`Esta implementación se basa en la `,(0,n.jsx)(r.a,{href:`https://web.archive.org/web/20170121112743/http://wiki.ecmascript.org/doku.php?id=globalization:messageformatting`,children:`propuesta Strawman`}),`, aunque se aparta de ella en algunos puntos.`]}),`
`,(0,n.jsx)(i,{type:`info`,title:`Cambios futuros`,children:(0,n.jsxs)(r.p,{children:[`Esta API `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` puede cambiar para mantenerse alineada con
ECMA-402, pero este paquete seguirá `,(0,n.jsx)(r.a,{href:`http://semver.org/`,children:`semver`}),`.`]})}),`
`,(0,n.jsxs)(r.h3,{id:`cómo-funciona`,children:[`Cómo funciona`,(0,n.jsx)(r.a,{className:`header-link`,href:`#cómo-funciona`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Los mensajes se pasan al constructor como un mensaje `,(0,n.jsx)(r.code,{children:`String`}),` o como un objeto `,(0,n.jsx)(r.a,{href:`/docs/icu-messageformat-parser`,children:`AST previamente analizado`}),`.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` msg `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` locales`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`formats`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`La cadena `,(0,n.jsx)(r.code,{children:`message`}),` se analiza y luego se almacena internamente en una forma compilada, optimizada para que el método `,(0,n.jsx)(r.code,{children:`format()`}),` produzca la cadena formateada que se muestra al usuario.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` output `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` msg`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`values`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`ejemplo-de-uso-habitual`,children:[`Ejemplo de uso habitual`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ejemplo-de-uso-habitual`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Un ejemplo muy habitual es dar formato a mensajes que contienen números con etiquetas de plural. Con este paquete puedes asegurarte de que la cadena tenga el formato correcto para la configuración regional de cada persona, por ejemplo:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {You have no photos.}
      =1 {You have one photo.}
      other {You have # photos.}
    }\`,
  'en-US'
).format({numPhotos: 1000})
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {Usted no tiene fotos.}
      =1 {Usted tiene una foto.}
      other {Usted tiene # fotos.}
    }\`,
  'es-ES'
).format({numPhotos: 1000})
`})}),`
`,(0,n.jsxs)(r.h3,{id:`sintaxis-de-los-mensajes`,children:[`Sintaxis de los mensajes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#sintaxis-de-los-mensajes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`La sintaxis de mensajes que usa este paquete no es propietaria; de hecho, es una sintaxis estándar y común que funciona en distintos lenguajes de programación y que los traductores profesionales conocen bien. Este paquete usa la `,(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`sintaxis de mensajes ICU`})}),` y funciona con todos los `,(0,n.jsx)(r.a,{href:`http://cldr.unicode.org/`,children:`idiomas de CLDR`}),` que tienen reglas de plural definidas.`]}),`
`,(0,n.jsxs)(r.h3,{id:`características`,children:[`Características`,(0,n.jsx)(r.a,{className:`header-link`,href:`#características`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Usa estándares de la industria: la `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`sintaxis de mensajes ICU`}),` y los `,(0,n.jsx)(r.a,{href:`http://cldr.unicode.org/`,children:`datos de configuración regional de CLDR`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Admite los argumentos de mensaje `,(0,n.jsx)(r.strong,{children:`plural`}),`, `,(0,n.jsx)(r.strong,{children:`select`}),` y `,(0,n.jsx)(r.strong,{children:`selectordinal`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Da formato a números y fechas/horas en los mensajes mediante `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` e `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),`, respectivamente.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Está optimizado para llamadas repetidas al método `,(0,n.jsx)(r.code,{children:`format()`}),` de una instancia de `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:`Permite definir estilos y opciones de formato personalizados.`}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Admite secuencias de escape para los caracteres de la sintaxis de mensajes; por ejemplo, `,(0,n.jsx)(r.code,{children:`"'{foo}'"`}),` generará `,(0,n.jsx)(r.code,{children:`"{foo}"`}),` en la salida formateada, en lugar de interpretarlo como un argumento `,(0,n.jsx)(r.code,{children:`foo`}),`.`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`uso`,children:[`Uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`dependencia-de-intl-moderno`,children:[`Dependencia de `,(0,n.jsx)(r.code,{children:`Intl`}),` moderno`,(0,n.jsx)(r.a,{className:`header-link`,href:`#dependencia-de-intl-moderno`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Este paquete supone que el objeto global `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl`,children:(0,n.jsx)(r.code,{children:`Intl`})}),` existe en el entorno de ejecución. `,(0,n.jsx)(r.code,{children:`Intl`}),` está presente en todos los navegadores modernos y en Node (con ICU completo). Los métodos de `,(0,n.jsx)(r.code,{children:`Intl`}),` de los que dependemos son:`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),` para dar formato a números (se puede cubrir con un polyfill mediante `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`@formatjs/intl-numberformat`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` para dar formato a fechas y horas (se puede cubrir con un polyfill mediante `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`@formatjs/intl-datetimeformat`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.PluralRules`}),` para el formato de plurales y ordinales (se puede cubrir con un polyfill mediante `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`@formatjs/intl-pluralrules`}),`)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`carga-de-intl-messageformat-en-un-navegador`,children:[`Carga de Intl MessageFormat en un navegador`,(0,n.jsx)(r.a,{className:`header-link`,href:`#carga-de-intl-messageformat-en-un-navegador`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsx)(r.code,{className:`language-html code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`intl-messageformat/intl-messageformat.iife.js`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`El script define una variable global `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` que contiene las exportaciones del paquete, por lo que el constructor es `,(0,n.jsx)(r.code,{children:`IntlMessageFormat.IntlMessageFormat`}),`:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsx)(r.span,{className:`token language-javascript`,children:`
`})})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`IntlMessageFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`    `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`    `,(0,n.jsx)(r.span,{className:`token string`,children:`'en-US'`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token console class-name`,children:`console`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`log`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`name`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Ada'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsx)(r.span,{className:`token language-javascript`})}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`carga-de-intl-messageformat-en-nodejs`,children:[`Carga de Intl MessageFormat en Node.js`,(0,n.jsx)(r.a,{className:`header-link`,href:`#carga-de-intl-messageformat-en-nodejs`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]})})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsxs)(r.strong,{children:[`NOTA: Tu Node debe incluir `,(0,n.jsx)(r.a,{href:`https://nodejs.org/api/intl.html`,children:`ICU completo`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`api-pública`,children:[`API pública`,(0,n.jsx)(r.a,{className:`header-link`,href:`#api-pública`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`constructor-intlmessageformat`,children:[`Constructor `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#constructor-intlmessageformat`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Para crear un mensaje al que dar formato, usa el constructor `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),`. El constructor recibe cuatro parámetros:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`message: string | AST`})}),` - Mensaje de texto (o AST previamente analizado) que sirve como patrón de formato.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`locales: string | string[]`})}),` - Una cadena con una etiqueta de idioma BCP 47 o un array de esas cadenas. Si no proporcionas una configuración regional, se usará la configuración regional predeterminada. Cuando se proporciona un array de configuraciones regionales, se comprueba cada elemento y las configuraciones regionales de las que hereda, y se devuelve la primera que tenga datos de configuración regional registrados. `,(0,n.jsxs)(r.strong,{children:[`Consulta `,(0,n.jsx)(r.a,{href:`#resoluci%C3%B3n-de-la-configuraci%C3%B3n-regional`,children:`Resolución de la configuración regional`}),` para obtener más detalles.`]})]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formats?: object`})}),` - Objeto opcional con opciones definidas por el usuario para los estilos de formato.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`opts?: { formatters?: Formatters, ignoreTag?: boolean }`})}),` - Parámetro opcional de configuración.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`formatters`}),`: mapa que contiene formateadores memoizados para mejorar el rendimiento.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ignoreTag`}),`: indica si las etiquetas HTML/XML se tratan como literales de cadena en lugar de analizarse como tokens de etiqueta. Cuando es `,(0,n.jsx)(r.code,{children:`false`}),`, solo permitimos etiquetas simples sin atributos`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` msg `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'My name is {name}.'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en-US'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`resolución-de-la-configuración-regional`,children:[`Resolución de la configuración regional`,(0,n.jsx)(r.a,{className:`header-link`,href:`#resolución-de-la-configuración-regional`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` usa `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.supportedLocalesOf()`}),` para determinar qué datos de configuración regional usar según el valor de `,(0,n.jsx)(r.code,{children:`locales`}),` que se pasa al constructor. Puedes conocer el resultado de este proceso de resolución llamando al método de prototipo `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`método-resolvedoptions`,children:[`Método `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#método-resolvedoptions`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Este método devuelve un objeto con los valores de las opciones que se resolvieron al crear la instancia. Actualmente solo contiene la propiedad `,(0,n.jsx)(r.code,{children:`locale`}),`; este es un ejemplo:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('', 'en-us').resolvedOptions().locale
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Observa que la configuración regional especificada estaba completamente en minúsculas, `,(0,n.jsx)(r.code,{children:`"en-us"`}),`, pero se resolvió y normalizó como `,(0,n.jsx)(r.code,{children:`"en-US"`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`método-formatvalues`,children:[`Método `,(0,n.jsx)(r.code,{children:`format(values)`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#método-formatvalues`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Una vez creado el mensaje, para darle formato se llama al método `,(0,n.jsx)(r.code,{children:`format()`}),` de la instancia y se le pasa una colección de `,(0,n.jsx)(r.code,{children:`values`}),`:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('My name is {name}.', 'en-US').format({name: 'Eric'})
`})}),`
`,(0,n.jsx)(i,{type:`danger`,title:`marcadores de posición`,children:(0,n.jsxs)(r.p,{children:[`Se `,(0,n.jsx)(r.strong,{children:`debe`}),` proporcionar un valor para cada argumento del patrón de mensaje
con el que se creó la instancia.`]})}),`
`,(0,n.jsxs)(r.h4,{id:`compatibilidad-con-texto-enriquecido`,children:[`Compatibilidad con texto enriquecido`,(0,n.jsx)(r.a,{className:`header-link`,href:`#compatibilidad-con-texto-enriquecido`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('hello <b>world</b>', 'en').format({
  b: chunks => <strong>{chunks}</strong>,
})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Admitimos etiquetas XML incrustadas en el mensaje, por ejemplo `,(0,n.jsx)(r.code,{children:`this is a <b>strong</b> tag`}),`. No pretende ser un método completo para incrustar HTML, sino una forma de etiquetar fragmentos de texto concretos para que la traducción tenga más contexto. Por lo tanto, se aplican las siguientes restricciones:`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`También se ignoran los atributos de las etiquetas HTML.`}),`
`,(0,n.jsxs)(r.li,{children:[`Las etiquetas de cierre automático se tratan como literales de cadena y no se admiten; usa en su lugar un marcador de posición ICU normal, como `,(0,n.jsx)(r.code,{children:`{placeholder}`}),`.`]}),`
`,(0,n.jsx)(r.li,{children:`Todas las etiquetas especificadas deben tener valores correspondientes; si falta alguno,
se lanzará un error, por ejemplo:`}),`
`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`function () {
  try {
    return new IntlMessageFormat('a <foo>strong</foo>').format()
  } catch (e) {
    return String(e)
  }
}
`})}),`
`,(0,n.jsxs)(r.ol,{start:`4`,children:[`
`,(0,n.jsx)(r.li,{children:`Las etiquetas XML/HTML se escapan con apóstrofos, igual que otras construcciones de ICU. Para escaparlas, puedes hacer cosas como:`}),`
`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("I '<'3 cats").format()
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>'").format()
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>' with '<a>'{placeholder}'</a>'").format(
  {placeholder: 'some word'}
)
`})}),`
`,(0,n.jsxs)(r.ol,{start:`5`,children:[`
`,(0,n.jsx)(r.li,{children:`Las etiquetas HTML válidas incrustadas son, por ahora, una zona gris, ya que no admitimos la especificación completa de HTML/XHTML/XML.`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`método-getast`,children:[`Método `,(0,n.jsx)(r.code,{children:`getAst`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#método-getast`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Devuelve el AST subyacente del mensaje compilado.`}),`
`,(0,n.jsxs)(r.h3,{id:`esqueletos-de-fecha-hora-y-número`,children:[`Esqueletos de fecha, hora y número`,(0,n.jsx)(r.a,{className:`header-link`,href:`#esqueletos-de-fecha-hora-y-número`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Admitimos los esqueletos de números de ICU y un subconjunto de los esqueletos de fecha y hora para personalizar aún más los formatos.`}),`
`,(0,n.jsxs)(r.h4,{id:`esqueleto-de-número`,children:[`Esqueleto de número`,(0,n.jsx)(r.a,{className:`header-link`,href:`#esqueleto-de-número`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Ejemplo:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  'The price is: {price, number, ::currency/EUR}',
  'en-GB'
).format({price: 100})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Puedes encontrar el conjunto completo de opciones y la sintaxis `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`aquí`})]}),`
`,(0,n.jsxs)(r.h4,{id:`esqueleto-de-fecha-y-hora`,children:[`Esqueleto de fecha y hora`,(0,n.jsx)(r.a,{className:`header-link`,href:`#esqueleto-de-fecha-y-hora`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ICU ofrece una `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`amplia variedad de patrones`}),` para personalizar el formato de fecha y hora. Sin embargo, no todos están disponibles a través de la API Intl de ECMA402. Por lo tanto, nuestro analizador solo admite los siguientes patrones`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Símbolo`}),(0,n.jsx)(r.th,{children:`Significado`}),(0,n.jsx)(r.th,{children:`Notas`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`G`}),(0,n.jsx)(r.td,{children:`Designador de era`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`y`}),(0,n.jsx)(r.td,{children:`año`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`M`}),(0,n.jsx)(r.td,{children:`mes del año`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`L`}),(0,n.jsx)(r.td,{children:`mes del año independiente`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`d`}),(0,n.jsx)(r.td,{children:`día del mes`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`E`}),(0,n.jsx)(r.td,{children:`día de la semana`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`e`}),(0,n.jsx)(r.td,{children:`día de la semana local`}),(0,n.jsxs)(r.td,{children:[`No se admite `,(0,n.jsx)(r.code,{children:`e..eee`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`c`}),(0,n.jsx)(r.td,{children:`día de la semana local independiente`}),(0,n.jsxs)(r.td,{children:[`No se admite `,(0,n.jsx)(r.code,{children:`c..ccc`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`a`}),(0,n.jsx)(r.td,{children:`indicador AM/PM`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`h`}),(0,n.jsx)(r.td,{children:`Hora [1-12]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`H`}),(0,n.jsx)(r.td,{children:`Hora [0-23]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`K`}),(0,n.jsx)(r.td,{children:`Hora [0-11]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`k`}),(0,n.jsx)(r.td,{children:`Hora [1-24]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`m`}),(0,n.jsx)(r.td,{children:`Minuto`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`s`}),(0,n.jsx)(r.td,{children:`Segundo`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`z`}),(0,n.jsx)(r.td,{children:`Zona horaria`}),(0,n.jsx)(r.td,{})]})]})]}),`
`,(0,n.jsx)(r.p,{children:`Ejemplo:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('Today is: {now, date, ::yyyyMMdd}', 'en-GB').format({
  now: new Date(),
})
`})}),`
`,(0,n.jsxs)(r.h2,{id:`uso-avanzado`,children:[`Uso avanzado`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso-avanzado`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`paso-de-un-ast`,children:[`Paso de un AST`,(0,n.jsx)(r.a,{className:`header-link`,href:`#paso-de-un-ast`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Puedes pasar un AST previamente analizado a IntlMessageFormat de esta forma:`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// is equivalent to`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Esto mejora el rendimiento en casos como SSR o en plataformas que admiten precarga o precompilación, ya que el `,(0,n.jsx)(r.code,{children:`AST`}),` se puede almacenar en caché.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Si todos los mensajes son AST, crea un alias de `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser`}),` a `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),` para excluir el analizador. Consulta la `,(0,n.jsx)(r.a,{href:`/docs/guides/advanced-usage#react-intl-sin-analizador`,children:`configuración del empaquetador`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`formateadores`,children:[`Formateadores`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formateadores`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`En los mensajes complejos, inicializar los constructores `,(0,n.jsx)(r.code,{children:`Intl.*`}),` puede resultar costoso. Por eso permitimos que el usuario pase `,(0,n.jsx)(r.code,{children:`formatters`}),` para proporcionar instancias memoizadas de estos objetos `,(0,n.jsx)(r.code,{children:`Intl`}),`. Esta opción, combinada con el `,(0,n.jsx)(r.a,{href:`#paso-de-un-ast`,children:`paso de un AST`}),` y `,(0,n.jsx)(r.code,{children:`fast-memoize`}),`, puede acelerar el proceso hasta 30 veces, según la prueba de rendimiento que aparece más abajo.`]}),`
`,(0,n.jsx)(r.p,{children:`Por ejemplo:`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatters `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getNumberFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getDateTimeFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getPluralRules`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`PluralRules`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello {number, number}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`undefined`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  formatters`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:"// prints out `hello, 3`"}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`prueba-de-rendimiento`,children:[`Prueba de rendimiento`,(0,n.jsx)(r.a,{className:`header-link`,href:`#prueba-de-rendimiento`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`format_cached_complex_msg x 153,868 ops/sec ±1.13% (85 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`format_cached_string_msg x 21,661,621 ops/sec ±4.06% (84 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_complex_msg_preparsed x 719,056 ops/sec ±2.83% (78 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_complex_msg x 12,844 ops/sec ±1.97% (85 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_string_msg x 409,770 ops/sec ±2.57% (79 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex msg format x 12,065 ops/sec ±1.66% (81 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex msg w/ formatters format x 11,649 ops/sec ±2.05% (78 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex preparsed msg w/ formatters format x 597,153 ops/sec ±1.46% (90 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex preparsed msg w/ new formatters format x 684,263 ops/sec ±1.37% (89 runs sampled)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`contratos-de-argumentos-tipados`,children:[`Contratos de argumentos tipados`,(0,n.jsx)(r.a,{className:`header-link`,href:`#contratos-de-argumentos-tipados`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Las API tipadas requieren TypeScript 5.4 o posterior.`}),`
`,(0,n.jsxs)(r.p,{children:[`Pasa un contrato de argumentos como genérico de la clase para comprobar `,(0,n.jsx)(r.code,{children:`format`}),` y
`,(0,n.jsx)(r.code,{children:`formatToParts`}),`. Si omites el genérico, se mantiene la API permisiva existente: TypeScript no
infiere los argumentos obligatorios ni sus tipos a partir del literal del mensaje. La falta de valores
puede seguir provocando un error de formato en tiempo de ejecución.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` bigint`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, plural, one {# item} other {# items}}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// OK`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'two'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// TypeScript error`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`formatToParts`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// TypeScript error: missing count`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`El contrato funciona tanto con cadenas de mensajes como con AST analizados. La regla opcional
`,(0,n.jsx)(r.a,{href:`/docs/tooling/linter#enforce-message-types`,children:(0,n.jsx)(r.code,{children:`formatjs/enforce-message-types`})}),`
genera y actualiza el genérico para las cadenas estáticas mediante el
analizador ICU. TypeScript por sí solo no verifica que un contrato escrito a mano coincida con
el mensaje.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`MessageValue`}),` describe un argumento sin formato. `,(0,n.jsx)(r.code,{children:`MessageTag`}),` describe un
callback de texto enriquecido. Para los objetos enriquecidos, proporciona el tipo de salida a `,(0,n.jsx)(r.code,{children:`format<T>`}),` o
`,(0,n.jsx)(r.code,{children:`formatToParts<T>`}),`:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageTag`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` rich `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`b`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` MessageTag`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'<b>Hello</b>'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` result `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` rich`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`unknown`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`b`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Estos contratos también sustentan los descriptores tipados de `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` y React Intl.
Las integraciones con frameworks proporcionan sus propios tipos de valores enriquecidos; el contrato compartido
no depende de React ni de los descriptores de mensaje.`]}),`
`,(0,n.jsxs)(r.p,{children:[`A diferencia de los métodos de los frameworks, esta clase recibe `,(0,n.jsx)(r.code,{children:`Values`}),` en
`,(0,n.jsx)(r.code,{children:`IntlMessageFormat<Values>`}),` y la salida enriquecida en `,(0,n.jsx)(r.code,{children:`format<RichOutput>`}),` o
`,(0,n.jsx)(r.code,{children:`formatToParts<RichOutput>`}),`. Consulta las guías de
`,(0,n.jsx)(r.a,{href:`/docs/intl#argumentos-de-mensaje-tipados`,children:`núcleo de Intl`}),` y
`,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#argumentos-de-mensaje-tipados`,children:`React Intl`}),` para
`,(0,n.jsx)(r.code,{children:`formatMessage<Values, RichOutput>`}),` y `,(0,n.jsx)(r.code,{children:`$t<Values, RichOutput>`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Las propiedades del contrato pueden ser opcionales, por ejemplo `,(0,n.jsx)(r.code,{children:`{count?: number}`}),` o
`,(0,n.jsx)(r.code,{children:`{b?: MessageTag}`}),`. Sus tipos se comprueban cuando se proporcionan. Si todas las propiedades son
opcionales, se puede omitir el argumento de valores; los requisitos de ICU en tiempo de ejecución siguen aplicándose.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};