import{n as e,t}from"./index-CAESMByv.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Uno de nuestros objetivos es que los desarrolladores tengan acceso a las API de Intl más recientes de ECMA-402. Por eso, FormatJS también ofrece varios polyfills de alta calidad, probados exhaustivamente con el `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`conjunto oficial de pruebas de conformidad de ECMAScript`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Nuestra lista actual de polyfills incluye:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/temporal`,children:`Temporal`}),` para fechas, horas, calendarios y zonas horarias`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`Intl.RelativeTimeFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Intl.ListFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Intl.DisplayNames`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`}),` (ES2020)`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-collator`,children:`Intl.Collator`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-localematcher`,children:`Intl.LocaleMatcher`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`}),` (ES2020)`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-segmenter`,children:`Intl.Segmenter`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`Intl.DurationFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-supportedvaluesof`,children:`Intl.supportedValuesOf`})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/polyfills.svg`,alt:`Jerarquía de polyfills`})}),`
`,(0,n.jsxs)(r.h1,{id:`datos-de-configuración-regional`,children:[`Datos de configuración regional`,(0,n.jsx)(r.a,{className:`header-link`,href:`#datos-de-configuración-regional`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Los datos de los polyfills usan `,(0,n.jsx)(r.a,{href:`https://cldr.unicode.org/downloads/cldr-49`,children:`CLDR 49`}),`.
DateTimeFormat, NumberFormat, DisplayNames, ListFormat y RelativeTimeFormat
ofrecen 657 archivos de datos de configuración regional. Respecto a CLDR 48.2, en el proyecto original se agregaron cinco configuraciones regionales
y se eliminaron 114; las importaciones de las configuraciones eliminadas, como `,(0,n.jsx)(r.code,{children:`locale-data/aa`}),`,
ya no están disponibles. Comprueba los archivos de datos disponibles al actualizar.
Los nombres localizados y los patrones de formato también pueden cambiar entre versiones de CLDR.`]}),`
`,(0,n.jsx)(r.p,{children:`Los scripts de configuración regional registran los datos de inmediato si el polyfill está instalado o los ponen
en cola hasta que se instale. Cada script incluye sus datos una sola vez y limita el ámbito de sus variables
temporales, por lo que se pueden cargar varios scripts de configuración regional juntos.`}),`
`,(0,n.jsxs)(r.h1,{id:`entradas-numéricas`,children:[`Entradas numéricas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#entradas-numéricas`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat, RelativeTimeFormat, los campos de duración y las opciones numéricas usan
la conversión a Number de ECMAScript y rechazan las entradas BigInt. Los valores a los que se da formato con NumberFormat y
PluralRules admiten BigInt mediante una conversión independiente
a valor matemático.`}),`
`,(0,n.jsxs)(r.h1,{id:`integración-con-polyfill-fastlyio`,children:[`Integración con polyfill-fastly.io`,(0,n.jsx)(r.a,{className:`header-link`,href:`#integración-con-polyfill-fastlyio`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Para casos de uso básicos, recomendamos usar `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io`}),` o `,(0,n.jsx)(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),` para generar el bundle de polyfills, ya que resuelven automáticamente las dependencias anteriores.`]}),`
`,(0,n.jsxs)(r.h2,{id:`pruebas-de-conformidad`,children:[`Pruebas de conformidad`,(0,n.jsx)(r.a,{className:`header-link`,href:`#pruebas-de-conformidad`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`El repositorio ejecuta Test262 tanto con cada polyfill instalado por separado como
con los doce instalados a la vez. Las pruebas combinadas cubren interacciones que una
prueba aislada podría delegar en las implementaciones nativas de Intl.`}),`
`,(0,n.jsxs)(r.p,{children:[`Ejecuta `,(0,n.jsx)(r.code,{children:`bazel test //tools/test262:combined`}),` para realizar las comprobaciones de regresión combinadas.
Una referencia de fallos revisada no equivale a la conformidad total. Usa el destino
`,(0,n.jsx)(r.code,{children:`test262-strict`}),` de un paquete o `,(0,n.jsx)(r.code,{children:`//tools/test262:combined-<polyfill>-strict`}),` para
comprobar que no haya fallos. Los recuentos y los fallos pendientes se registran en
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:(0,n.jsx)(r.code,{children:`knowledge-base/014-test262-conformance.md`})}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Los conjuntos de pruebas combinados usan cuatro procesos de trabajo del entorno de pruebas con las correspondientes reservas de CPU. Esto
permite ejecutar el conjunto completo dentro de los límites de tiempo de CI sin perder el aislamiento
de procesos por prueba ni excluir ninguna prueba.`}),`
`,(0,n.jsx)(r.p,{children:`Los scripts de inicialización de Test262 cargan datos de prueba compartidos para los metadatos de configuración regional del proyecto original,
incluidas las dependencias que se usan cuando se instalan todos los polyfills juntos.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};