import{n as e,t}from"./index-BoJv5N7k.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Un polyfill para Intl.DateTimeFormat probado con la `,n.jsx(r.a,{href:`https://github.com/tc39/test262`,children:`suite oficial de pruebas de conformidad de ECMAScript`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-datetimeformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-datetimeformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-datetimeformat`,alt:`size`})]}),`
`,n.jsx(i,{type:`caution`,children:n.jsx(r.p,{children:`El calendario gregoriano y el ISO 8601 vienen integrados. Los demás
calendarios requieren módulos opcionales y patrones de configuración regional;
las solicitudes de calendarios no cargados recurren a un calendario cargado.`})}),`
`,n.jsxs(r.p,{children:[`Las cadenas `,n.jsx(r.code,{children:`timeZone`}),` con desplazamiento usan formas de hora y minutos, como `,n.jsx(r.code,{children:`+05:30`}),`.`]}),`
`,n.jsx(r.p,{children:`Los paquetes de zonas horarias conservan las transiciones históricas y las reglas futuras recurrentes de los
archivos TZif de IANA. El horario de verano continúa más allá de 2100 según las reglas de la versión fijada;
los cambios legales posteriores requieren datos de zonas horarias actualizados.`}),`
`,n.jsxs(r.h2,{id:`conformidad-con-la-especificación-ecma-402`,children:[`Conformidad con la especificación ECMA-402`,n.jsx(r.a,{className:`header-link`,href:`#conformidad-con-la-especificación-ecma-402`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Las cachés de campos privados, de configuraciones regionales y de patrones capturan sus métodos de WeakMap cuando
se cargan los módulos.`}),`
`,n.jsxs(r.p,{children:[`Este paquete implementa `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`. Consulta el `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`informe de conformidad`}),` para conocer la cobertura probada y las limitaciones conocidas.`]}),`
`,n.jsxs(r.p,{children:[`El renderizado de patrones conserva los campos no reconocidos como partes `,n.jsx(r.code,{children:`unknown`}),`. Los campos de dos
dígitos conservan sus dos últimos puntos de código Unicode, incluidos los dígitos suplementarios.`]}),`
`,n.jsxs(r.p,{children:[`Los años de calendario no positivos que se muestran siguen
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-formatdatetimepattern`,children:`ECMA-402 §11.5.4, paso 15.f.iv`}),`:
el año mostrado es `,n.jsx(r.code,{children:`1 - year`}),`. Por ejemplo, el año budista 0 se muestra como 1;
ICU nativo muestra actualmente 0. La aritmética del calendario conserva su año original.
Los registros de hora local gregorianos/ISO conservan los años astronómicos con signo según la
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-datetimeformat-tolocaltime-records`,children:`§11.5.12, tabla 17`}),`;
al dar formato, el año 0 se convierte en 1 a. C. y el año −1 en 2 a. C.`]}),`
`,n.jsxs(r.p,{children:[`El análisis interno de los patrones de configuración regional sigue `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-partitionpattern`,children:`ECMA-402 §9.2.15`}),`
mediante operaciones de cadena capturadas. La conformidad completa del formateador se sigue registrando
en el informe anterior.`]}),`
`,n.jsxs(r.p,{children:[`La asignación del resultado de `,n.jsx(r.code,{children:`formatToParts`}),` sigue
`,n.jsx(r.a,{href:`https://tc39.es/ecma262/#sec-arraycreate`,children:`ECMA-262 §10.4.2.2 ArrayCreate`}),`.
Cada parte devuelta tiene propiedades de datos `,n.jsx(r.code,{children:`type`}),` y `,n.jsx(r.code,{children:`value`}),` propias, modificables,
enumerables y configurables.`]}),`
`,n.jsxs(r.p,{children:[`TypeScript y Rust también ejecutan en la CI de Bazel comparaciones independientes con instantáneas de ICU4J 79.1:
12,808 casos que cubren 17 configuraciones regionales, calendarios, sistemas de numeración, horario de verano,
estilos, fracciones de segundo y partes de rangos. Las instantáneas conservan la evidencia sin procesar de ICU4J e ICU4C, incluidas las diferencias que exige
ECMA-402; no implican una paridad total con ICU. Consulta la `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/crates/intl_datetimeformat/tests`,children:`cobertura de las instantáneas`}),`.
ICU4C 79 comprueba de forma independiente 145 cadenas de rangos en los límites de los periodos del día frente a
ICU4J, incluidos los relojes de 12 y 24 horas y los periodos del día flexibles explícitos. La auditoría
completa también captura las cadenas y las partes de ICU4C para 5,678 rangos. Las diferencias sin clasificar
hacen fallar la auditoría; la evidencia de los campos de los extremos verifica las correcciones de la especificación. Las plantillas de rango
generadas se expanden antes de la coincidencia; las pruebas de tamaño del paquete vigilan el crecimiento de los datos de configuración regional.`]}),`
`,n.jsxs(r.h3,{id:`funcionalidades-implementadas`,children:[`Funcionalidades implementadas`,n.jsx(r.a,{className:`header-link`,href:`#funcionalidades-implementadas`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`-métodos-principales`,children:[`✅ Métodos principales`,n.jsx(r.a,{className:`header-link`,href:`#-métodos-principales`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`format(date)`})}),` - Da formato a una única fecha/hora`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatToParts(date)`})}),` - Da formato a una fecha/hora y devuelve un array de partes`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRange(startDate, endDate)`})}),` - Da formato a un rango de fechas (`,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`propuesta`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRangeToParts(startDate, endDate)`})}),` - Da formato a un rango de fechas y devuelve un array de partes con la atribución de origen`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` - Devuelve las opciones de formato resueltas`]}),`
`]}),`
`,n.jsx(r.p,{children:`Los patrones de rango pueden usar anchos de campo distintos de los de los patrones de una sola fecha.
Los rangos colapsados reutilizan la salida de una sola fecha. Los campos compartidos usan el extremo inicial.`}),`
`,n.jsxs(r.h4,{id:`entradas-de-temporal`,children:[`Entradas de Temporal`,n.jsx(r.a,{className:`header-link`,href:`#entradas-de-temporal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Cuando `,n.jsx(r.code,{children:`globalThis.Temporal`}),` está disponible antes de importar este polyfill, los cuatro
métodos de formato aceptan valores `,n.jsx(r.code,{children:`Temporal.PlainDate`}),`, `,n.jsx(r.code,{children:`PlainDateTime`}),`, `,n.jsx(r.code,{children:`PlainTime`}),`,
`,n.jsx(r.code,{children:`PlainYearMonth`}),`, `,n.jsx(r.code,{children:`PlainMonthDay`}),` e `,n.jsx(r.code,{children:`Instant`}),`. Los valores Plain usan sus
campos de hora local; `,n.jsx(r.code,{children:`Instant`}),` usa la zona horaria del formateador. Los extremos de un rango deben
tener el mismo tipo de Temporal. `,n.jsx(r.code,{children:`ZonedDateTime`}),` se rechaza, tal como exige la
`,n.jsx(r.a,{href:`https://tc39.es/proposal-temporal/#sec-temporal-handledatetimevalue`,children:`integración de Temporal con Intl`}),`.
El formateo lee los intrínsecos de Temporal capturados, ignora las sobrescrituras en las instancias
y convierte los campos de entrada sin cambiar el estado heredado de `,n.jsx(r.code,{children:`RegExp`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Para entornos de ejecución sin Temporal nativo, instala
`,n.jsx(r.a,{href:`/docs/polyfills/temporal`,children:n.jsx(r.code,{children:`@formatjs/temporal`})}),` y cárgalo primero:`]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Las opciones seleccionan solo los campos relevantes para el tipo de entrada. Las opciones que no incluyen ningún campo del tipo de entrada
lanzan `,n.jsx(r.code,{children:`TypeError`}),`; los calendarios incompatibles lanzan `,n.jsx(r.code,{children:`RangeError`}),`. Los calendarios admitidos son `,n.jsx(r.code,{children:`gregory`}),`, `,n.jsx(r.code,{children:`iso8601`}),`, `,n.jsx(r.code,{children:`buddhist`}),`, `,n.jsx(r.code,{children:`coptic`}),`,
`,n.jsx(r.code,{children:`ethiopic`}),`, `,n.jsx(r.code,{children:`ethioaa`}),`, `,n.jsx(r.code,{children:`roc`}),`, `,n.jsx(r.code,{children:`indian`}),`, `,n.jsx(r.code,{children:`islamic-civil`}),`, `,n.jsx(r.code,{children:`islamic-tbla`}),`, `,n.jsx(r.code,{children:`islamic-umalqura`}),`, `,n.jsx(r.code,{children:`persian`}),`,
`,n.jsx(r.code,{children:`japanese`}),`, `,n.jsx(r.code,{children:`hebrew`}),`, `,n.jsx(r.code,{children:`chinese`}),` y `,n.jsx(r.code,{children:`dangi`}),`. `,n.jsx(r.code,{children:`PlainYearMonth`}),` y `,n.jsx(r.code,{children:`PlainMonthDay`}),`
requieren que el calendario del formateador coincida exactamente, incluido `,n.jsx(r.code,{children:`iso8601`}),`.
Los alias de calendario se canonicalizan; `,n.jsx(r.code,{children:`calendar: 'islamicc'`}),` selecciona `,n.jsx(r.code,{children:`islamic-civil`}),`.`]}),`
`,n.jsxs(r.h4,{id:`-opciones-datestyle-y-timestyle`,children:[`✅ Opciones dateStyle y timeStyle`,n.jsx(r.a,{className:`header-link`,href:`#-opciones-datestyle-y-timestyle`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Propuesta`}),`: `,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`Intl.DateTimeFormat dateStyle & timeStyle`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Valores`}),`: `,n.jsx(r.code,{children:`'full'`}),`, `,n.jsx(r.code,{children:`'long'`}),`, `,n.jsx(r.code,{children:`'medium'`}),`, `,n.jsx(r.code,{children:`'short'`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Uso`}),`: se pueden usar por separado o juntas para dar formato rápidamente a fechas y horas`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Ejemplo`}),`:`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`importación-global`,children:[`Importación global`,n.jsx(r.a,{className:`header-link`,href:`#importación-global`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`dateStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`timeStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'short'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`La importación global no incluye declaraciones de tipos de TypeScript.
Para proyectos de TypeScript, te recomendamos usar en su lugar importaciones de módulos ES.`}),n.jsx(r.p,{children:`Si decides usar la importación global, para evitar errores de tipos debes incluir manualmente en tu proyecto los archivos de declaración de tipos (.d.ts) correspondientes.`})]}),`
`,n.jsxs(r.h4,{id:`módulos-es`,children:[`Módulos ES`,n.jsx(r.a,{className:`header-link`,href:`#módulos-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`dateStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`timeStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'short'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,n.jsxs(r.h4,{id:`-opciones-ampliadas-de-timezonename`,children:[`✅ Opciones ampliadas de timeZoneName`,n.jsx(r.a,{className:`header-link`,href:`#-opciones-ampliadas-de-timezonename`,children:`#`})]}),`
`,n.jsx(r.p,{children:`El formato de zonas horarias históricas conserva los nombres directos de CLDR anteriores a 1970 e
incluye los segundos del desplazamiento cuando recurre a nombres GMT localizados.`}),`
`,n.jsxs(r.p,{children:[`Se admiten los 6 valores de `,n.jsx(r.code,{children:`timeZoneName`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'short'`})}),` - Formato estándar corto (por ejemplo, "EST", "PST")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'long'`})}),` - Formato estándar largo (por ejemplo, "Eastern Standard Time")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'shortOffset'`})}),` - Formato corto con desplazamiento UTC (por ejemplo, "GMT-5")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'longOffset'`})}),` - Formato largo con desplazamiento UTC (por ejemplo, "GMT-05:00")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'shortGeneric'`})}),` - Formato genérico corto sin ubicación (por ejemplo, "ET", "PT")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'longGeneric'`})}),` - Formato genérico largo sin ubicación (por ejemplo, "Eastern Time")`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`-funcionalidades-adicionales`,children:[`✅ Funcionalidades adicionales`,n.jsx(r.a,{className:`header-link`,href:`#-funcionalidades-adicionales`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`dayPeriod`}),` - Da formato a los periodos del día (`,n.jsx(r.code,{children:`'narrow'`}),`, `,n.jsx(r.code,{children:`'short'`}),`, `,n.jsx(r.code,{children:`'long'`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`fractionalSecondDigits`}),` - Controla la precisión decimal de los segundos (de 1 a 3 dígitos)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`era`}),` - Da formato a la información de la era (`,n.jsx(r.code,{children:`'narrow'`}),`, `,n.jsx(r.code,{children:`'short'`}),`, `,n.jsx(r.code,{children:`'long'`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`hour12`}),` y `,n.jsx(r.strong,{children:`hourCycle`}),` - Control del formato de 12/24 horas`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Compatibilidad completa con las zonas horarias de IANA`}),` - Más de 600 zonas horarias con transiciones de horario de verano precisas`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Zonas horarias con desplazamiento UTC`}),` - Compatibilidad directa con desplazamientos (por ejemplo, `,n.jsx(r.code,{children:`'+01:00'`}),`, `,n.jsx(r.code,{children:`'-05:30'`}),`)`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`no-implementado-propuestas-en-la-fase-27-aún-no-finalizadas`,children:[`No implementado (propuestas en la fase 2.7, aún no finalizadas)`,n.jsx(r.a,{className:`header-link`,href:`#no-implementado-propuestas-en-la-fase-27-aún-no-finalizadas`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Opción eraDisplay`}),` - Controla la visibilidad de la era (`,n.jsx(r.code,{children:`'always'`}),`, `,n.jsx(r.code,{children:`'never'`}),`, `,n.jsx(r.code,{children:`'auto'`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Compatibilidad con monthCode`}),` - Códigos de mes ISO 8601 para calendarios no gregorianos`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`funcionalidades`,children:[`Funcionalidades`,n.jsx(r.a,{className:`header-link`,href:`#funcionalidades`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`dateStyle/timeStyle`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`formatRange`})}),`
`]}),`
`,n.jsxs(r.h2,{id:`instalación`,children:[`Instalación`,n.jsx(r.a,{className:`header-link`,href:`#instalación`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-datetimeformat
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`requisitos`,children:[`Requisitos`,n.jsx(r.a,{className:`header-link`,href:`#requisitos`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Este paquete requiere las siguientes capacidades:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:n.jsx(r.code,{children:`Intl.getCanonicalLocales`})}),` o su `,n.jsx(r.a,{href:`intl-getcanonicallocales`,children:`polyfill`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:n.jsx(r.code,{children:`Intl.Locale`})}),` o su `,n.jsx(r.a,{href:`intl-locale`,children:`polyfill`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` con `,n.jsx(r.code,{children:`formatToParts`}),` y compatibilidad con el sistema de numeración seleccionado, o el `,n.jsx(r.a,{href:`intl-numberformat`,children:`polyfill de NumberFormat`}),`.`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`La opción `,n.jsx(r.code,{children:`numberingSystem`}),` y la extensión `,n.jsx(r.code,{children:`nu`}),` de la configuración regional admiten los sistemas de numeración
de CLDR, incluidos los dígitos suplementarios como los del adlam. Los campos de dos dígitos conservan
dos dígitos completos. Carga el polyfill de NumberFormat cuando el entorno no disponga del
sistema de numeración solicitado.`]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`mediante-polyfill-fastlyio`,children:[`Mediante polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#mediante-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Puedes usar el `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`generador de URL de polyfill-fastly.io`}),` para crear una etiqueta script de polyfill para `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`. De forma predeterminada, la URL creada no incluye datos de configuración regional. Para agregarlos, añade `,n.jsx(r.code,{children:`Intl.DateTimeFormat.~locale.<locale>`}),`, así como los datos de configuración regional de los polyfills que necesites, a tu lista de funcionalidades. Por ejemplo:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.DateTimeFormat, its dependencies & `en` locale data -->"}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.DateTimeFormat,Intl.DateTimeFormat.~locale.en,Intl.NumberFormat.~locale.en`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`uso-sencillo`,children:[`Uso sencillo`,n.jsx(r.a,{className:`header-link`,href:`#uso-sencillo`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),` `,n.jsx(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),` `,n.jsx(r.span,{className:`token comment`,children:`// Add ALL tz data`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`El polyfill también reemplaza `,n.jsx(r.code,{children:`Date.prototype.toLocaleString`}),`,
`,n.jsx(r.code,{children:`toLocaleDateString`}),` y `,n.jsx(r.code,{children:`toLocaleTimeString`}),` por su comportamiento de ECMA-402,
incluidos los valores predeterminados estándar de fecha y hora cuando solo se establece `,n.jsx(r.code,{children:`timeZone`}),`. Las fechas no válidas devuelven
`,n.jsx(r.code,{children:`"Invalid Date"`}),`. Las configuraciones regionales y opciones no válidas lanzan un error con fechas válidas.`]}),`
`,n.jsxs(r.p,{children:[`Reemplazar `,n.jsx(r.code,{children:`Object.prototype.isPrototypeOf`}),` no afecta a la construcción del formateador.`]}),`
`,n.jsxs(r.h3,{id:`espacios-de-nombres-de-temporal`,children:[`Espacios de nombres de Temporal`,n.jsx(r.a,{className:`header-link`,href:`#espacios-de-nombres-de-temporal`,children:`#`})]}),`
`,n.jsx(r.p,{children:`DateTimeFormat reconoce las marcas intrínsecas de Temporal, incluidas las de espacios de nombres
empaquetados por separado. Al cargar un espacio de nombres aislado, regístralo una vez antes de dar formato:`}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsx(r.code,{className:`language-js code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`__addTemporalNamespace`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Temporal`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsx(r.p,{children:`El instalador de Temporal de FormatJS realiza este registro automáticamente. Los lectores
se capturan durante el registro; ocultar campos de la instancia no cambia el
valor formateado. Los métodos de configuración regional de Temporal reutilizan los datos de configuración regional,
calendario y zona horaria ya cargados por el formateador.`}),`
`,n.jsxs(r.h3,{id:`calendarios-opcionales`,children:[`Calendarios opcionales`,n.jsx(r.a,{className:`header-link`,href:`#calendarios-opcionales`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`El polyfill base y `,n.jsx(r.code,{children:`locale-data/<locale>.js`}),` incluyen el calendario gregoriano y el ISO 8601.
ISO 8601 usa sus propios patrones de CLDR, incluidas las fechas numéricas que empiezan por el año, como
`,n.jsx(r.code,{children:`2024-01-15`}),`. El formato gregoriano sigue el orden de fecha de la configuración regional.
Los paquetes heredados sin patrones ISO usan sus patrones gregorianos.
Los demás calendarios requieren tanto su módulo de aritmética como sus nombres
y patrones localizados. Cárgalos antes de construir un formateador:`]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword control-flow`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword control-flow`,children:`await`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Promise`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`all`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew/locale-data/en.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`calendar`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'hebrew'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`Los módulos de calendario se registran automáticamente y también pueden ponerse en cola antes de la instalación
del polyfill. La aritmética y los patrones de configuración regional pueden llegar en cualquier orden.
Solo los calendarios que tienen ambos cargados participan en la negociación del calendario; las solicitudes de calendarios
no cargados recurren a un calendario cargado. Los formateadores existentes conservan
el calendario seleccionado al construirse.`}),`
`,n.jsxs(r.p,{children:[`Instala `,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),` para cada calendario que
necesites. Importa el paquete y su entrada `,n.jsx(r.code,{children:`locale-data/<locale>.js`}),`, como se muestra arriba.
Requiere `,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat`}),` 7.7.0 o posterior.`]}),`
`,n.jsx(r.p,{children:`Al actualizar desde 7.7.x, reemplaza estas importaciones:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>.js`}),` por
`,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>/<locale>.js`}),` por
`,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>/locale-data/<locale>.js`}),`.`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`Se eliminó `,n.jsx(r.code,{children:`add-all-calendars.js`}),`; importa cada paquete de calendario que necesites.
Estos paquetes no instalan `,n.jsx(r.code,{children:`globalThis.Temporal`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Los proveedores personalizados pueden usar las mismas API de registro. `,n.jsx(r.code,{children:`__addCalendarData`}),` acepta
`,n.jsx(r.code,{children:`{calendar, dateFromTime}`}),`; el callback recibe los milisegundos ajustados a la zona horaria
y devuelve `,n.jsx(r.code,{children:`{era, year, month, day}`}),` (mes contado desde cero, día contado desde uno, año dentro de
la era). `,n.jsx(r.code,{children:`__addCalendarLocaleData`}),` acepta `,n.jsx(r.code,{children:`{locale, calendar, data, formats}`}),`
con los nombres y patrones de estilo CLDR de ese calendario. Ambos registros deben estar cargados
antes de poder seleccionar el calendario. Esta API de proveedores es una extensión de FormatJS.`]}),`
`,n.jsx(r.p,{children:`Los módulos de aritmética también exportan su registro para usarlos como ponyfill:`}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:`hebrew`}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`__addCalendarData`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`hebrew`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Register base locale data with __addLocaleData and calendar-specific`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// locale records with __addCalendarLocaleData when using the ponyfill directly.`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`importación-dinámica-y-detección-de-capacidades`,children:[`Importación dinámica y detección de capacidades`,n.jsx(r.a,{className:`header-link`,href:`#importación-dinámica-y-detección-de-capacidades`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Parallelize CLDR data loading`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` dataPolyfills `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`@formatjs/intl-datetimeformat/locale-data/`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`.js`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Promise`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`all`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`dataPolyfills`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`agregar-la-base-de-datos-de-zonas-horarias-de-iana`,children:[`Agregar la base de datos de zonas horarias de IANA`,n.jsx(r.a,{className:`header-link`,href:`#agregar-la-base-de-datos-de-zonas-horarias-de-iana`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Los datos de zonas horarias usan IANA tzdb 2026f. Cuba se mantiene en UTC-04 hasta el 7 de noviembre de 2027. Esta versión también corrige las transiciones de Brasil de 1965 y 1966.`}),`
`,n.jsx(r.p,{children:`Ofrecemos 2 conjuntos preprocesados de zonas horarias de IANA:`}),`
`,n.jsxs(r.h4,{id:`full-contiene-todas-las-zonas-horarias-de-la-base-de-datos-de-iana`,children:[`Full: contiene TODAS las zonas horarias de la base de datos de IANA`,n.jsx(r.a,{className:`header-link`,href:`#full-contiene-todas-las-zonas-horarias-de-la-base-de-datos-de-iana`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]})]})}),`
`,n.jsxs(r.h4,{id:`golden-contiene-un-conjunto-de-zonas-horarias-populares-de-la-base-de-datos-de-iana`,children:[`Golden: contiene un conjunto de zonas horarias populares de la base de datos de IANA`,n.jsx(r.a,{className:`header-link`,href:`#golden-contiene-un-conjunto-de-zonas-horarias-populares-de-la-base-de-datos-de-iana`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-golden-tz.js'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Usa campos de fecha con `,n.jsx(r.code,{children:`timeZoneName`}),` para obtener una etiqueta como `,n.jsx(r.code,{children:`Jan 15, 2026, EST`}),`.
Las zonas con transiciones que se especifican por nombre requieren el paquete de datos correspondiente. Un
nombre o alias no disponible lanza `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.h3,{id:`zonas-horarias-con-desplazamiento-utc`,children:[`Zonas horarias con desplazamiento UTC`,n.jsx(r.a,{className:`header-link`,href:`#zonas-horarias-con-desplazamiento-utc`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`La opción `,n.jsx(r.code,{children:`timeZone`}),` acepta nombres de IANA y desplazamientos UTC con precisión de minutos. `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-createdatetimeformat`,children:`ECMA-402 §11.1.2`})]}),`
`,n.jsxs(r.h4,{id:`formatos-admitidos`,children:[`Formatos admitidos`,n.jsx(r.a,{className:`header-link`,href:`#formatos-admitidos`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Se admiten los siguientes formatos de desplazamiento UTC:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`±HH:MM`}),` - por ejemplo, `,n.jsx(r.code,{children:`"+01:00"`}),`, `,n.jsx(r.code,{children:`"-05:00"`}),` (formato recomendado)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`±HHMM`}),` - por ejemplo, `,n.jsx(r.code,{children:`"+0100"`}),`, `,n.jsx(r.code,{children:`"-0500"`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`±HH`}),` - por ejemplo, `,n.jsx(r.code,{children:`"+01"`}),`, `,n.jsx(r.code,{children:`"-05"`})]}),`
`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`resolvedOptions().timeZone`}),` normaliza los desplazamientos a `,n.jsx(r.code,{children:`±HH:MM`}),`. Los desplazamientos que contienen segundos lanzan `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.h4,{id:`ejemplo-de-uso`,children:[`Ejemplo de uso`,n.jsx(r.a,{className:`header-link`,href:`#ejemplo-de-uso`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Using UTC offset timezone`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-GB'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZone`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'+01:00'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  year`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  month`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  day`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  hour`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  minute`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token console class-name`,children:`console`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`log`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'2024-01-01T00:00:00Z'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Output: "01/01/2024, 01:00"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Works with @date-fns/tz and other libraries`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` dtf `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-GB'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZone`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'+01:00'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  hour`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZoneName`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'longOffset'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h4,{id:`compatibilidad`,children:[`Compatibilidad`,n.jsx(r.a,{className:`header-link`,href:`#compatibilidad`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`Los desplazamientos UTC y las zonas `,n.jsx(r.code,{children:`Etc/GMT±N`}),` de IANA funcionan sin cargar datos de zonas horarias.`]}),`
`,n.jsxs(r.li,{children:[`Compatible con bibliotecas como `,n.jsx(r.code,{children:`@date-fns/tz`}),` en entornos de React Native/Hermes`]}),`
`,n.jsx(r.li,{children:`Se comporta igual que las implementaciones nativas de Chrome y Node.js 22+`}),`
`]}),`
`,n.jsxs(r.h3,{id:`zona-horaria-predeterminada`,children:[`Zona horaria predeterminada`,n.jsx(r.a,{className:`header-link`,href:`#zona-horaria-predeterminada`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`El polyfill prefiere el nombre principal de la zona horaria de Intl del entorno. Si el paquete
solo tiene el alias del entorno, usa ese alias. Si ninguno de los dos está disponible, usa
`,n.jsx(r.code,{children:`UTC`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Pasa `,n.jsx(r.code,{children:`timeZone`}),` para elegir una zona por formateador, o llama a
`,n.jsx(r.code,{children:`__setDefaultTimeZone`}),` para establecer una sustitución. Si un paquete de reemplazo elimina la
zona de la sustitución, los nuevos formateadores usan la zona del entorno o UTC hasta que la zona vuelva a
estar disponible.`]}),`
`,n.jsxs(r.p,{children:[`Como `,n.jsx(r.code,{children:`__setDefaultTimeZone`}),` no forma parte de la especificación, debes comprobar que existe antes de llamarlo y después de cargar los datos de zonas horarias, por ejemplo:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'__setDefaultTimeZone'`}),` `,n.jsx(r.span,{className:`token keyword`,children:`in`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`__setDefaultTimeZone`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'America/Los_Angeles'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`pruebas`,children:[`Pruebas`,n.jsx(r.a,{className:`header-link`,href:`#pruebas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`El destino `,n.jsx(r.code,{children:`:test262`}),` de Bazel ejecuta las pruebas originales y compara los resultados con una línea base de fallos revisada. Que la comprobación de la línea base esté en verde no significa que se hayan superado todas las pruebas. Consulta el `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`informe de conformidad`}),`; ejecuta `,n.jsx(r.code,{children:`bazel test //packages/intl-datetimeformat:test262-strict`}),` para exigir cero fallos.`]}),`
`,n.jsxs(r.h2,{id:`zonas-horarias-con-desplazamiento`,children:[`Zonas horarias con desplazamiento`,n.jsx(r.a,{className:`header-link`,href:`#zonas-horarias-con-desplazamiento`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`La opción `,n.jsx(r.code,{children:`timeZone`}),` acepta desplazamientos con la forma `,n.jsx(r.code,{children:`±HH`}),`, `,n.jsx(r.code,{children:`±HHMM`}),` y `,n.jsx(r.code,{children:`±HH:MM`}),`.
Los desplazamientos que contienen segundos o componentes fraccionarios lanzan `,n.jsx(r.code,{children:`RangeError`}),`, incluso
con un componente explícito de cero segundos.`]}),`
`,n.jsxs(r.p,{children:[`Cargar los datos de configuración regional `,n.jsx(r.code,{children:`und`}),` conserva los datos existentes del inglés. Los patrones raíz se mantienen
separados de los patrones específicos de cada idioma, independientemente del orden de registro.`]}),`
`,n.jsxs(r.h2,{id:`marcas-de-tiempo-fraccionarias`,children:[`Marcas de tiempo fraccionarias`,n.jsx(r.a,{className:`header-link`,href:`#marcas-de-tiempo-fraccionarias`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Al dar formato, las marcas de tiempo con fracciones de milisegundo se truncan hacia cero antes de
la conversión de calendario. Por ejemplo, `,n.jsx(r.code,{children:`-0.9`}),` se formatea como el inicio de la época Unix, igual que `,n.jsx(r.code,{children:`0`}),`.
La misma regla se aplica a ambos extremos de un rango. Los argumentos numéricos usan una única conversión
estándar `,n.jsx(r.code,{children:`ToNumber`}),`; los valores BigInt y Symbol lanzan `,n.jsx(r.code,{children:`TypeError`}),`. Si se omite
la fecha en `,n.jsx(r.code,{children:`format()`}),` o `,n.jsx(r.code,{children:`formatToParts()`}),`, se usa la hora actual.`]}),`
`,n.jsxs(r.p,{children:[`El formato de Temporal Instant conserva el redondeo hacia abajo de los nanosegundos incluso cuando el `,n.jsx(r.code,{children:`Number`}),`
global o `,n.jsx(r.code,{children:`Number.isSafeInteger`}),` se reemplazan después de la inicialización.`]}),`
`,n.jsxs(r.h2,{id:`métodos-integrados`,children:[`Métodos integrados`,n.jsx(r.a,{className:`header-link`,href:`#métodos-integrados`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Los métodos de DateTimeFormat no se pueden construir con `,n.jsx(r.code,{children:`new`}),` y no tienen una propiedad
`,n.jsx(r.code,{children:`prototype`}),` propia. La `,n.jsx(r.code,{children:`length`}),` del constructor es `,n.jsx(r.code,{children:`0`}),`; `,n.jsx(r.code,{children:`supportedLocalesOf.length`}),`
es `,n.jsx(r.code,{children:`1`}),`, de acuerdo con su número de argumentos obligatorios.`]}),`
`,n.jsxs(r.p,{children:[`Las fechas fuera de los límites exactos de TimeClip de ±8,640,000,000,000,000 milisegundos
lanzan `,n.jsx(r.code,{children:`RangeError`}),`, incluidos los valores que exceden en un milisegundo cualquiera de los extremos.
Los cálculos de años usan aritmética gregoriana, de modo que los extremos válidos también se formatean
cuando los desplazamientos de su zona horaria local sobrepasan el rango nativo de Date.`]}),`
`,n.jsx(r.p,{children:`Los métodos de DateTimeFormat requieren un receptor inicializado antes de convertir los argumentos
de fecha. Heredar su prototipo no crea una instancia de DateTimeFormat.`}),`
`,n.jsxs(r.p,{children:[`Las opciones resueltas siguen el orden de propiedades de la especificación: `,n.jsx(r.code,{children:`hour12`}),` va después de
`,n.jsx(r.code,{children:`hourCycle`}),`, y las propiedades de estilo van después de las propiedades de los componentes.`]}),`
`,n.jsx(r.p,{children:`El año astronómico gregoriano cero se formatea como el año 1 a. C. El año 1 inicia la era d. C.`}),`
`,n.jsxs(r.p,{children:[`Los desplazamientos UTC cero se normalizan a `,n.jsx(r.code,{children:`+00:00`}),`. La coincidencia de zonas horarias con nombre solo ignora
las mayúsculas y minúsculas de las letras ASCII; los caracteres no ASCII de aspecto similar se rechazan.`]}),`
`,n.jsxs(r.p,{children:[`Siguiendo el comportamiento de zonas horarias de Temporal en la fase 4, `,n.jsx(r.code,{children:`resolvedOptions().timeZone`}),`
conserva los nombres de las zonas con las mayúsculas y minúsculas de IANA: `,n.jsx(r.code,{children:`asia/calcutta`}),` se convierte en
`,n.jsx(r.code,{children:`Asia/Calcutta`}),`, y `,n.jsx(r.code,{children:`Etc/GMT`}),` se mantiene como `,n.jsx(r.code,{children:`Etc/GMT`}),`. El formato usa los datos de transición
y los nombres localizados de la zona enlazada. `,n.jsx(r.code,{children:`__setDefaultTimeZone`}),` también conserva los nombres.
`,n.jsx(r.code,{children:`shouldPolyfill()`}),` acepta la canonicalización nativa de alias, incluida la de `,n.jsx(r.code,{children:`Etc/UTC`}),`
a `,n.jsx(r.code,{children:`UTC`}),`. Comprueba los desplazamientos numéricos y que los métodos de configuración regional, de rangos y de partes se puedan invocar.
Una prueba de capacidades que lance un error también selecciona el polyfill.
Este detector no certifica la conformidad de la integración con Temporal, incluidas
las entradas de Temporal y la conservación de los identificadores.`]}),`
`,n.jsx(r.p,{children:`Las opciones del constructor se leen una sola vez en el orden de la especificación. Los campos de fecha predeterminados
se aplican a los registros internos sin escribir en las opciones de quien llama.`}),`
`,n.jsx(r.p,{children:`Los paquetes de configuración regional heredados sin un conector «a las» usan su conector
estándar de fecha y hora.`}),`
`,n.jsxs(r.p,{children:[`Todas las configuraciones regionales admiten los ciclos horarios explícitos `,n.jsx(r.code,{children:`h11`}),`, `,n.jsx(r.code,{children:`h12`}),`, `,n.jsx(r.code,{children:`h23`}),` y `,n.jsx(r.code,{children:`h24`}),` mediante
opciones y extensiones Unicode. Las preferencias de la configuración regional siguen determinando el valor predeterminado.`]}),`
`,n.jsxs(r.p,{children:[`La opción `,n.jsx(r.code,{children:`hour12`}),` selecciona la preferencia de 12 o 24 horas propia de la configuración regional.
Por ejemplo, el inglés usa `,n.jsx(r.code,{children:`h12`}),` o `,n.jsx(r.code,{children:`h23`}),`; el japonés usa `,n.jsx(r.code,{children:`h11`}),` o `,n.jsx(r.code,{children:`h23`}),`.`]}),`
`,n.jsx(r.p,{children:`DateTimeFormat reutiliza los campos de patrón analizados durante el registro de la configuración regional, lo que conserva
las propiedades estáticas heredadas de RegExp durante la coincidencia de formatos del constructor.`}),`
`,n.jsx(r.p,{children:`Las preferencias de ciclo horario solo afectan a la coincidencia cuando se solicita una hora.
Los formatos que solo incluyen minutos o segundos conservan los campos solicitados.`}),`
`,n.jsx(r.p,{children:`El formato de rangos compara los extremos con la precisión mostrada y mantiene sin cambios los patrones de
alternativa compartidos de la configuración regional entre las instancias del formateador.`}),`
`,n.jsxs(r.p,{children:[`La opción `,n.jsx(r.code,{children:`dayPeriod`}),` usa los periodos del día localizados de CLDR, incluidos el mediodía y
periodos variables como «por la tarde». Los nombres siguen el ancho solicitado.`]}),`
`,n.jsx(r.p,{children:`El espaciado de AM/PM sigue los patrones predeterminados de CLDR de la configuración regional, incluidos los espacios
estrechos de no separación cuando se especifican.`}),`
`,n.jsxs(r.p,{children:[`Los datos de configuración regional registran las variantes de contenido predeterminado de CLDR, como `,n.jsx(r.code,{children:`en-US`}),` para el inglés.
Cargar datos regionales conserva los datos de idioma cargados explícitamente.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatRangeToParts`}),` etiqueta cada parte como `,n.jsx(r.code,{children:`startRange`}),`, `,n.jsx(r.code,{children:`endRange`}),` o `,n.jsx(r.code,{children:`shared`}),`.
Cuando no hay ningún patrón de intervalo disponible, cada extremo conserva sus literales
y el separador es compartido.`]}),`
`,n.jsxs(r.p,{children:[`Un `,n.jsx(r.code,{children:`hourCycle: "h24"`}),` explícito formatea la medianoche como `,n.jsx(r.code,{children:`24`}),` tanto para fechas individuales
como para rangos. Usa `,n.jsx(r.code,{children:`h23`}),` para que la medianoche sea `,n.jsx(r.code,{children:`00`}),`; `,n.jsx(r.code,{children:`hour12: false`}),` selecciona `,n.jsx(r.code,{children:`h23`}),`.`]}),`
`,n.jsx(r.p,{children:`El formato de rangos ignora los límites ocultos de AM/PM y de los periodos del día flexibles.
Los cambios ocultos de tarde o noche ya no obligan a repetir la fecha en los rangos en formato de 24 horas
dentro del mismo día.`}),`
`,n.jsxs(r.p,{children:[`Los anchos de campo de los rangos siguen el patrón de intervalo de la configuración regional seleccionada. Por ejemplo,
los intervalos en formato de 12 horas pueden mostrar la hora sin cero inicial, mientras que `,n.jsx(r.code,{children:`format()`}),` y `,n.jsx(r.code,{children:`resolvedOptions()`}),`
conservan `,n.jsx(r.code,{children:`hour: '2-digit'`}),`. Los estilos combinados de fecha y hora comparten la fecha en los intervalos
horarios del mismo día cuando los datos de configuración regional proporcionan un patrón coincidente.`]}),`
`,n.jsxs(r.h2,{id:`pruebas-de-rendimiento`,children:[`Pruebas de rendimiento`,n.jsx(r.a,{className:`header-link`,href:`#pruebas-de-rendimiento`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ejecuta `,n.jsx(r.code,{children:`bazel run //packages/intl-datetimeformat:benchmark`}),` desde el repositorio.
La prueba de rendimiento usa entradas UTC fijas y controles nativos para `,n.jsx(r.code,{children:`format`}),`,
`,n.jsx(r.code,{children:`formatRange`}),` y `,n.jsx(r.code,{children:`formatRangeToParts`}),`, incluidos rangos de la misma fecha, de fechas distintas y
colapsados. Cada tarea cronometrada agrupa 16 llamadas; se excluyen la construcción y el registro de los datos
de configuración regional.`]}),`
`,n.jsxs(r.h2,{id:`rendimiento-medido`,children:[`Rendimiento medido`,n.jsx(r.a,{className:`header-link`,href:`#rendimiento-medido`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-y-javascript-nativo`,children:[`TypeScript y JavaScript nativo`,n.jsx(r.a,{className:`header-link`,href:`#typescript-y-javascript-nativo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Mediciones del 2026-10-31 en Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2; revisión `,n.jsx(r.code,{children:`56d15e997`}),`. Mediana de siete rondas tras el calentamiento.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operación`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS con todas las funciones auxiliares, ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS nativo, ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, fecha`}),n.jsx(r.td,{style:{textAlign:`right`},children:`849,803`}),n.jsx(r.td,{style:{textAlign:`right`},children:`772,347`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,578,151`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`822,550`}),n.jsx(r.td,{style:{textAlign:`right`},children:`727,054`}),n.jsx(r.td,{style:{textAlign:`right`},children:`996,306`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`306,935`}),n.jsx(r.td,{style:{textAlign:`right`},children:`286,979`}),n.jsx(r.td,{style:{textAlign:`right`},children:`90,907`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`296,790`}),n.jsx(r.td,{style:{textAlign:`right`},children:`286,306`}),n.jsx(r.td,{style:{textAlign:`right`},children:`81,258`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, fecha y hora`}),n.jsx(r.td,{style:{textAlign:`right`},children:`600,028`}),n.jsx(r.td,{style:{textAlign:`right`},children:`507,938`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,761,259`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, fracciones de segundo`}),n.jsx(r.td,{style:{textAlign:`right`},children:`673,757`}),n.jsx(r.td,{style:{textAlign:`right`},children:`586,938`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,965,520`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, nombre de zona`}),n.jsx(r.td,{style:{textAlign:`right`},children:`448,480`}),n.jsx(r.td,{style:{textAlign:`right`},children:`394,450`}),n.jsx(r.td,{style:{textAlign:`right`},children:`990,488`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construcción + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,837`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,085`}),n.jsx(r.td,{style:{textAlign:`right`},children:`43,700`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS usa las funciones auxiliares de Intl del entorno; TS con todas las funciones auxiliares instala todas las API de Intl de FormatJS.
Se excluyen la carga de módulos y el registro de datos. Las filas de construcción incluyen
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. Son micropruebas de rendimiento en escritorio; los datos de configuración regional nativos pueden
variar. † indica filas con alta variabilidad (máx./mín. de las rondas > 1,5). Consulta las `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabajo, los comandos y los resultados sin procesar`}),`.`]}),`
`,n.jsxs(r.h3,{id:`núcleo-de-rust`,children:[`Núcleo de Rust`,n.jsx(r.a,{className:`header-link`,href:`#núcleo-de-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operación del núcleo de Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/llamada`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Núcleo de Rust, ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, fecha`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.151`}),n.jsx(r.td,{style:{textAlign:`right`},children:`868,526`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.153`}),n.jsx(r.td,{style:{textAlign:`right`},children:`867,064`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3.349`}),n.jsx(r.td,{style:{textAlign:`right`},children:`298,607`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3.245`}),n.jsx(r.td,{style:{textAlign:`right`},children:`308,131`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, fecha y hora`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2.283`}),n.jsx(r.td,{style:{textAlign:`right`},children:`438,087`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, fracciones de segundo`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.978`}),n.jsx(r.td,{style:{textAlign:`right`},children:`505,553`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, nombre de zona`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2.599`}),n.jsx(r.td,{style:{textAlign:`right`},children:`384,765`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construcción + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`44.814`}),n.jsx(r.td,{style:{textAlign:`right`},children:`22,314`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Misma máquina y revisión del código, compilación optimizada de Rust, siete rondas tras el calentamiento.
Los tiempos del núcleo de Rust excluyen el trabajo de Hermes/JSI y la comunicación con JS; las entradas son
cadenas de Rust o UTF-16 preparadas de antemano. Las diferencias en los datos y en las interfaces de las API impiden cuantificar directamente
la mejora de velocidad respecto a TS o JS nativo. † indica una relación máx./mín. entre rondas > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalles de la carga de trabajo y resultados sin procesar`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};