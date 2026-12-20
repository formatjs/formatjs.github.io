import{n as e,t}from"./index-DwAXQXSD.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Un polyfill para Intl.DateTimeFormat probado con la `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`suite oficial de pruebas de conformidad de ECMAScript`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-datetimeformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-datetimeformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-datetimeformat`,alt:`size`})]}),`
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsx)(r.p,{children:`El calendario gregoriano y el ISO 8601 vienen integrados. Los demás
calendarios requieren módulos opcionales y patrones de configuración regional;
las solicitudes de calendarios no cargados recurren a un calendario cargado.`})}),`
`,(0,n.jsxs)(r.p,{children:[`Las cadenas `,(0,n.jsx)(r.code,{children:`timeZone`}),` con desplazamiento usan formas de hora y minutos, como `,(0,n.jsx)(r.code,{children:`+05:30`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Los paquetes de zonas horarias conservan las transiciones históricas y las reglas futuras recurrentes de los
archivos TZif de IANA. El horario de verano continúa más allá de 2100 según las reglas de la versión fijada;
los cambios legales posteriores requieren datos de zonas horarias actualizados.`}),`
`,(0,n.jsxs)(r.h2,{id:`conformidad-con-la-especificación-ecma-402`,children:[`Conformidad con la especificación ECMA-402`,(0,n.jsx)(r.a,{className:`header-link`,href:`#conformidad-con-la-especificación-ecma-402`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Las cachés de campos privados, de configuraciones regionales y de patrones capturan sus métodos de WeakMap cuando
se cargan los módulos.`}),`
`,(0,n.jsxs)(r.p,{children:[`Este paquete implementa `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),`. Consulta el `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`informe de conformidad`}),` para conocer la cobertura probada y las limitaciones conocidas.`]}),`
`,(0,n.jsxs)(r.p,{children:[`El renderizado de patrones conserva los campos no reconocidos como partes `,(0,n.jsx)(r.code,{children:`unknown`}),`. Los campos de dos
dígitos conservan sus dos últimos puntos de código Unicode, incluidos los dígitos suplementarios.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Los años de calendario no positivos que se muestran siguen
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-formatdatetimepattern`,children:`ECMA-402 §11.5.4, paso 15.f.iv`}),`:
el año mostrado es `,(0,n.jsx)(r.code,{children:`1 - year`}),`. Por ejemplo, el año budista 0 se muestra como 1;
ICU nativo muestra actualmente 0. La aritmética del calendario conserva su año original.
Los registros de hora local gregorianos/ISO conservan los años astronómicos con signo según la
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-datetimeformat-tolocaltime-records`,children:`§11.5.12, tabla 17`}),`;
al dar formato, el año 0 se convierte en 1 a. C. y el año −1 en 2 a. C.`]}),`
`,(0,n.jsxs)(r.p,{children:[`El análisis interno de los patrones de configuración regional sigue `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-partitionpattern`,children:`ECMA-402 §9.2.15`}),`
mediante operaciones de cadena capturadas. La conformidad completa del formateador se sigue registrando
en el informe anterior.`]}),`
`,(0,n.jsxs)(r.p,{children:[`La asignación del resultado de `,(0,n.jsx)(r.code,{children:`formatToParts`}),` sigue
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma262/#sec-arraycreate`,children:`ECMA-262 §10.4.2.2 ArrayCreate`}),`.
Cada parte devuelta tiene propiedades de datos `,(0,n.jsx)(r.code,{children:`type`}),` y `,(0,n.jsx)(r.code,{children:`value`}),` propias, modificables,
enumerables y configurables.`]}),`
`,(0,n.jsxs)(r.p,{children:[`TypeScript y Rust también ejecutan en la CI de Bazel comparaciones independientes con instantáneas de ICU4J 79.1:
12,808 casos que cubren 17 configuraciones regionales, calendarios, sistemas de numeración, horario de verano,
estilos, fracciones de segundo y partes de rangos. Las instantáneas conservan la evidencia sin procesar de ICU4J e ICU4C, incluidas las diferencias que exige
ECMA-402; no implican una paridad total con ICU. Consulta la `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/crates/intl_datetimeformat/tests`,children:`cobertura de las instantáneas`}),`.
ICU4C 79 comprueba de forma independiente 145 cadenas de rangos en los límites de los periodos del día frente a
ICU4J, incluidos los relojes de 12 y 24 horas y los periodos del día flexibles explícitos. La auditoría
completa también captura las cadenas y las partes de ICU4C para 5,678 rangos. Las diferencias sin clasificar
hacen fallar la auditoría; la evidencia de los campos de los extremos verifica las correcciones de la especificación. Las plantillas de rango
generadas se expanden antes de la coincidencia; las pruebas de tamaño del paquete vigilan el crecimiento de los datos de configuración regional.`]}),`
`,(0,n.jsxs)(r.h3,{id:`funcionalidades-implementadas`,children:[`Funcionalidades implementadas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#funcionalidades-implementadas`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`-métodos-principales`,children:[`✅ Métodos principales`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-métodos-principales`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`format(date)`})}),` - Da formato a una única fecha/hora`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatToParts(date)`})}),` - Da formato a una fecha/hora y devuelve un array de partes`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRange(startDate, endDate)`})}),` - Da formato a un rango de fechas (`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`propuesta`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRangeToParts(startDate, endDate)`})}),` - Da formato a un rango de fechas y devuelve un array de partes con la atribución de origen`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` - Devuelve las opciones de formato resueltas`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Los patrones de rango pueden usar anchos de campo distintos de los de los patrones de una sola fecha.
Los rangos colapsados reutilizan la salida de una sola fecha. Los campos compartidos usan el extremo inicial.`}),`
`,(0,n.jsxs)(r.h4,{id:`entradas-de-temporal`,children:[`Entradas de Temporal`,(0,n.jsx)(r.a,{className:`header-link`,href:`#entradas-de-temporal`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Cuando `,(0,n.jsx)(r.code,{children:`globalThis.Temporal`}),` está disponible antes de importar este polyfill, los cuatro
métodos de formato aceptan valores `,(0,n.jsx)(r.code,{children:`Temporal.PlainDate`}),`, `,(0,n.jsx)(r.code,{children:`PlainDateTime`}),`, `,(0,n.jsx)(r.code,{children:`PlainTime`}),`,
`,(0,n.jsx)(r.code,{children:`PlainYearMonth`}),`, `,(0,n.jsx)(r.code,{children:`PlainMonthDay`}),` e `,(0,n.jsx)(r.code,{children:`Instant`}),`. Los valores Plain usan sus
campos de hora local; `,(0,n.jsx)(r.code,{children:`Instant`}),` usa la zona horaria del formateador. Los extremos de un rango deben
tener el mismo tipo de Temporal. `,(0,n.jsx)(r.code,{children:`ZonedDateTime`}),` se rechaza, tal como exige la
`,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-temporal/#sec-temporal-handledatetimevalue`,children:`integración de Temporal con Intl`}),`.
El formateo lee los intrínsecos de Temporal capturados, ignora las sobrescrituras en las instancias
y convierte los campos de entrada sin cambiar el estado heredado de `,(0,n.jsx)(r.code,{children:`RegExp`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Para entornos de ejecución sin Temporal nativo, instala
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/temporal`,children:(0,n.jsx)(r.code,{children:`@formatjs/temporal`})}),` y cárgalo primero:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Las opciones seleccionan solo los campos relevantes para el tipo de entrada. Las opciones que no incluyen ningún campo del tipo de entrada
lanzan `,(0,n.jsx)(r.code,{children:`TypeError`}),`; los calendarios incompatibles lanzan `,(0,n.jsx)(r.code,{children:`RangeError`}),`. Los calendarios admitidos son `,(0,n.jsx)(r.code,{children:`gregory`}),`, `,(0,n.jsx)(r.code,{children:`iso8601`}),`, `,(0,n.jsx)(r.code,{children:`buddhist`}),`, `,(0,n.jsx)(r.code,{children:`coptic`}),`,
`,(0,n.jsx)(r.code,{children:`ethiopic`}),`, `,(0,n.jsx)(r.code,{children:`ethioaa`}),`, `,(0,n.jsx)(r.code,{children:`roc`}),`, `,(0,n.jsx)(r.code,{children:`indian`}),`, `,(0,n.jsx)(r.code,{children:`islamic-civil`}),`, `,(0,n.jsx)(r.code,{children:`islamic-tbla`}),`, `,(0,n.jsx)(r.code,{children:`islamic-umalqura`}),`, `,(0,n.jsx)(r.code,{children:`persian`}),`,
`,(0,n.jsx)(r.code,{children:`japanese`}),`, `,(0,n.jsx)(r.code,{children:`hebrew`}),`, `,(0,n.jsx)(r.code,{children:`chinese`}),` y `,(0,n.jsx)(r.code,{children:`dangi`}),`. `,(0,n.jsx)(r.code,{children:`PlainYearMonth`}),` y `,(0,n.jsx)(r.code,{children:`PlainMonthDay`}),`
requieren que el calendario del formateador coincida exactamente, incluido `,(0,n.jsx)(r.code,{children:`iso8601`}),`.
Los alias de calendario se canonicalizan; `,(0,n.jsx)(r.code,{children:`calendar: 'islamicc'`}),` selecciona `,(0,n.jsx)(r.code,{children:`islamic-civil`}),`.`]}),`
`,(0,n.jsxs)(r.h4,{id:`-opciones-datestyle-y-timestyle`,children:[`✅ Opciones dateStyle y timeStyle`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-opciones-datestyle-y-timestyle`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Propuesta`}),`: `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`Intl.DateTimeFormat dateStyle & timeStyle`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Valores`}),`: `,(0,n.jsx)(r.code,{children:`'full'`}),`, `,(0,n.jsx)(r.code,{children:`'long'`}),`, `,(0,n.jsx)(r.code,{children:`'medium'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Uso`}),`: se pueden usar por separado o juntas para dar formato rápidamente a fechas y horas`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Ejemplo`}),`:`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`importación-global`,children:[`Importación global`,(0,n.jsx)(r.a,{className:`header-link`,href:`#importación-global`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`dateStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`timeStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`La importación global no incluye declaraciones de tipos de TypeScript.
Para proyectos de TypeScript, te recomendamos usar en su lugar importaciones de módulos ES.`}),(0,n.jsx)(r.p,{children:`Si decides usar la importación global, para evitar errores de tipos debes incluir manualmente en tu proyecto los archivos de declaración de tipos (.d.ts) correspondientes.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`módulos-es`,children:[`Módulos ES`,(0,n.jsx)(r.a,{className:`header-link`,href:`#módulos-es`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`dateStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`timeStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`-opciones-ampliadas-de-timezonename`,children:[`✅ Opciones ampliadas de timeZoneName`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-opciones-ampliadas-de-timezonename`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`El formato de zonas horarias históricas conserva los nombres directos de CLDR anteriores a 1970 e
incluye los segundos del desplazamiento cuando recurre a nombres GMT localizados.`}),`
`,(0,n.jsxs)(r.p,{children:[`Se admiten los 6 valores de `,(0,n.jsx)(r.code,{children:`timeZoneName`}),`:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'short'`})}),` - Formato estándar corto (por ejemplo, "EST", "PST")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'long'`})}),` - Formato estándar largo (por ejemplo, "Eastern Standard Time")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'shortOffset'`})}),` - Formato corto con desplazamiento UTC (por ejemplo, "GMT-5")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'longOffset'`})}),` - Formato largo con desplazamiento UTC (por ejemplo, "GMT-05:00")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'shortGeneric'`})}),` - Formato genérico corto sin ubicación (por ejemplo, "ET", "PT")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'longGeneric'`})}),` - Formato genérico largo sin ubicación (por ejemplo, "Eastern Time")`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`-funcionalidades-adicionales`,children:[`✅ Funcionalidades adicionales`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-funcionalidades-adicionales`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`dayPeriod`}),` - Da formato a los periodos del día (`,(0,n.jsx)(r.code,{children:`'narrow'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`}),`, `,(0,n.jsx)(r.code,{children:`'long'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`fractionalSecondDigits`}),` - Controla la precisión decimal de los segundos (de 1 a 3 dígitos)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`era`}),` - Da formato a la información de la era (`,(0,n.jsx)(r.code,{children:`'narrow'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`}),`, `,(0,n.jsx)(r.code,{children:`'long'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`hour12`}),` y `,(0,n.jsx)(r.strong,{children:`hourCycle`}),` - Control del formato de 12/24 horas`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Compatibilidad completa con las zonas horarias de IANA`}),` - Más de 600 zonas horarias con transiciones de horario de verano precisas`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Zonas horarias con desplazamiento UTC`}),` - Compatibilidad directa con desplazamientos (por ejemplo, `,(0,n.jsx)(r.code,{children:`'+01:00'`}),`, `,(0,n.jsx)(r.code,{children:`'-05:30'`}),`)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`no-implementado-propuestas-en-la-fase-27-aún-no-finalizadas`,children:[`No implementado (propuestas en la fase 2.7, aún no finalizadas)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#no-implementado-propuestas-en-la-fase-27-aún-no-finalizadas`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Opción eraDisplay`}),` - Controla la visibilidad de la era (`,(0,n.jsx)(r.code,{children:`'always'`}),`, `,(0,n.jsx)(r.code,{children:`'never'`}),`, `,(0,n.jsx)(r.code,{children:`'auto'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Compatibilidad con monthCode`}),` - Códigos de mes ISO 8601 para calendarios no gregorianos`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`funcionalidades`,children:[`Funcionalidades`,(0,n.jsx)(r.a,{className:`header-link`,href:`#funcionalidades`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`dateStyle/timeStyle`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`formatRange`})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`instalación`,children:[`Instalación`,(0,n.jsx)(r.a,{className:`header-link`,href:`#instalación`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-datetimeformat
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`requisitos`,children:[`Requisitos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#requisitos`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Este paquete requiere las siguientes capacidades:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:(0,n.jsx)(r.code,{children:`Intl.getCanonicalLocales`})}),` o su `,(0,n.jsx)(r.a,{href:`intl-getcanonicallocales`,children:`polyfill`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:(0,n.jsx)(r.code,{children:`Intl.Locale`})}),` o su `,(0,n.jsx)(r.a,{href:`intl-locale`,children:`polyfill`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` con `,(0,n.jsx)(r.code,{children:`formatToParts`}),` y compatibilidad con el sistema de numeración seleccionado, o el `,(0,n.jsx)(r.a,{href:`intl-numberformat`,children:`polyfill de NumberFormat`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`La opción `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` y la extensión `,(0,n.jsx)(r.code,{children:`nu`}),` de la configuración regional admiten los sistemas de numeración
de CLDR, incluidos los dígitos suplementarios como los del adlam. Los campos de dos dígitos conservan
dos dígitos completos. Carga el polyfill de NumberFormat cuando el entorno no disponga del
sistema de numeración solicitado.`]}),`
`,(0,n.jsxs)(r.h2,{id:`uso`,children:[`Uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`mediante-polyfill-fastlyio`,children:[`Mediante polyfill-fastly.io`,(0,n.jsx)(r.a,{className:`header-link`,href:`#mediante-polyfill-fastlyio`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Puedes usar el `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`generador de URL de polyfill-fastly.io`}),` para crear una etiqueta script de polyfill para `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),`. De forma predeterminada, la URL creada no incluye datos de configuración regional. Para agregarlos, añade `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat.~locale.<locale>`}),`, así como los datos de configuración regional de los polyfills que necesites, a tu lista de funcionalidades. Por ejemplo:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.DateTimeFormat, its dependencies & `en` locale data -->"}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.DateTimeFormat,Intl.DateTimeFormat.~locale.en,Intl.NumberFormat.~locale.en`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`uso-sencillo`,children:[`Uso sencillo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso-sencillo`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Add ALL tz data`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`El polyfill también reemplaza `,(0,n.jsx)(r.code,{children:`Date.prototype.toLocaleString`}),`,
`,(0,n.jsx)(r.code,{children:`toLocaleDateString`}),` y `,(0,n.jsx)(r.code,{children:`toLocaleTimeString`}),` por su comportamiento de ECMA-402,
incluidos los valores predeterminados estándar de fecha y hora cuando solo se establece `,(0,n.jsx)(r.code,{children:`timeZone`}),`. Las fechas no válidas devuelven
`,(0,n.jsx)(r.code,{children:`"Invalid Date"`}),`. Las configuraciones regionales y opciones no válidas lanzan un error con fechas válidas.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Reemplazar `,(0,n.jsx)(r.code,{children:`Object.prototype.isPrototypeOf`}),` no afecta a la construcción del formateador.`]}),`
`,(0,n.jsxs)(r.h3,{id:`espacios-de-nombres-de-temporal`,children:[`Espacios de nombres de Temporal`,(0,n.jsx)(r.a,{className:`header-link`,href:`#espacios-de-nombres-de-temporal`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat reconoce las marcas intrínsecas de Temporal, incluidas las de espacios de nombres
empaquetados por separado. Al cargar un espacio de nombres aislado, regístralo una vez antes de dar formato:`}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsx)(r.code,{className:`language-js code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__addTemporalNamespace`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`Temporal`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsx)(r.p,{children:`El instalador de Temporal de FormatJS realiza este registro automáticamente. Los lectores
se capturan durante el registro; ocultar campos de la instancia no cambia el
valor formateado. Los métodos de configuración regional de Temporal reutilizan los datos de configuración regional,
calendario y zona horaria ya cargados por el formateador.`}),`
`,(0,n.jsxs)(r.h3,{id:`calendarios-opcionales`,children:[`Calendarios opcionales`,(0,n.jsx)(r.a,{className:`header-link`,href:`#calendarios-opcionales`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`El polyfill base y `,(0,n.jsx)(r.code,{children:`locale-data/<locale>.js`}),` incluyen el calendario gregoriano y el ISO 8601.
ISO 8601 usa sus propios patrones de CLDR, incluidas las fechas numéricas que empiezan por el año, como
`,(0,n.jsx)(r.code,{children:`2024-01-15`}),`. El formato gregoriano sigue el orden de fecha de la configuración regional.
Los paquetes heredados sin patrones ISO usan sus patrones gregorianos.
Los demás calendarios requieren tanto su módulo de aritmética como sus nombres
y patrones localizados. Cárgalos antes de construir un formateador:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword control-flow`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword control-flow`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Promise`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`all`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew/locale-data/en.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`calendar`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'hebrew'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`Los módulos de calendario se registran automáticamente y también pueden ponerse en cola antes de la instalación
del polyfill. La aritmética y los patrones de configuración regional pueden llegar en cualquier orden.
Solo los calendarios que tienen ambos cargados participan en la negociación del calendario; las solicitudes de calendarios
no cargados recurren a un calendario cargado. Los formateadores existentes conservan
el calendario seleccionado al construirse.`}),`
`,(0,n.jsxs)(r.p,{children:[`Instala `,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),` para cada calendario que
necesites. Importa el paquete y su entrada `,(0,n.jsx)(r.code,{children:`locale-data/<locale>.js`}),`, como se muestra arriba.
Requiere `,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat`}),` 7.7.0 o posterior.`]}),`
`,(0,n.jsx)(r.p,{children:`Al actualizar desde 7.7.x, reemplaza estas importaciones:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>.js`}),` por
`,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>/<locale>.js`}),` por
`,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>/locale-data/<locale>.js`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Se eliminó `,(0,n.jsx)(r.code,{children:`add-all-calendars.js`}),`; importa cada paquete de calendario que necesites.
Estos paquetes no instalan `,(0,n.jsx)(r.code,{children:`globalThis.Temporal`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Los proveedores personalizados pueden usar las mismas API de registro. `,(0,n.jsx)(r.code,{children:`__addCalendarData`}),` acepta
`,(0,n.jsx)(r.code,{children:`{calendar, dateFromTime}`}),`; el callback recibe los milisegundos ajustados a la zona horaria
y devuelve `,(0,n.jsx)(r.code,{children:`{era, year, month, day}`}),` (mes contado desde cero, día contado desde uno, año dentro de
la era). `,(0,n.jsx)(r.code,{children:`__addCalendarLocaleData`}),` acepta `,(0,n.jsx)(r.code,{children:`{locale, calendar, data, formats}`}),`
con los nombres y patrones de estilo CLDR de ese calendario. Ambos registros deben estar cargados
antes de poder seleccionar el calendario. Esta API de proveedores es una extensión de FormatJS.`]}),`
`,(0,n.jsx)(r.p,{children:`Los módulos de aritmética también exportan su registro para usarlos como ponyfill:`}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:`hebrew`}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__addCalendarData`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`hebrew`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Register base locale data with __addLocaleData and calendar-specific`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// locale records with __addCalendarLocaleData when using the ponyfill directly.`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`importación-dinámica-y-detección-de-capacidades`,children:[`Importación dinámica y detección de capacidades`,(0,n.jsx)(r.a,{className:`header-link`,href:`#importación-dinámica-y-detección-de-capacidades`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Parallelize CLDR data loading`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` dataPolyfills `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`@formatjs/intl-datetimeformat/locale-data/`}),(0,n.jsxs)(r.span,{className:`token interpolation`,children:[(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token string`,children:`.js`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Promise`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`all`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`dataPolyfills`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`agregar-la-base-de-datos-de-zonas-horarias-de-iana`,children:[`Agregar la base de datos de zonas horarias de IANA`,(0,n.jsx)(r.a,{className:`header-link`,href:`#agregar-la-base-de-datos-de-zonas-horarias-de-iana`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Los datos de zonas horarias usan IANA tzdb 2026f. Cuba se mantiene en UTC-04 hasta el 7 de noviembre de 2027. Esta versión también corrige las transiciones de Brasil de 1965 y 1966.`}),`
`,(0,n.jsx)(r.p,{children:`Ofrecemos 2 conjuntos preprocesados de zonas horarias de IANA:`}),`
`,(0,n.jsxs)(r.h4,{id:`full-contiene-todas-las-zonas-horarias-de-la-base-de-datos-de-iana`,children:[`Full: contiene TODAS las zonas horarias de la base de datos de IANA`,(0,n.jsx)(r.a,{className:`header-link`,href:`#full-contiene-todas-las-zonas-horarias-de-la-base-de-datos-de-iana`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`golden-contiene-un-conjunto-de-zonas-horarias-populares-de-la-base-de-datos-de-iana`,children:[`Golden: contiene un conjunto de zonas horarias populares de la base de datos de IANA`,(0,n.jsx)(r.a,{className:`header-link`,href:`#golden-contiene-un-conjunto-de-zonas-horarias-populares-de-la-base-de-datos-de-iana`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-golden-tz.js'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Usa campos de fecha con `,(0,n.jsx)(r.code,{children:`timeZoneName`}),` para obtener una etiqueta como `,(0,n.jsx)(r.code,{children:`Jan 15, 2026, EST`}),`.
Las zonas con transiciones que se especifican por nombre requieren el paquete de datos correspondiente. Un
nombre o alias no disponible lanza `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`zonas-horarias-con-desplazamiento-utc`,children:[`Zonas horarias con desplazamiento UTC`,(0,n.jsx)(r.a,{className:`header-link`,href:`#zonas-horarias-con-desplazamiento-utc`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`La opción `,(0,n.jsx)(r.code,{children:`timeZone`}),` acepta nombres de IANA y desplazamientos UTC con precisión de minutos. `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-createdatetimeformat`,children:`ECMA-402 §11.1.2`})]}),`
`,(0,n.jsxs)(r.h4,{id:`formatos-admitidos`,children:[`Formatos admitidos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatos-admitidos`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Se admiten los siguientes formatos de desplazamiento UTC:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HH:MM`}),` - por ejemplo, `,(0,n.jsx)(r.code,{children:`"+01:00"`}),`, `,(0,n.jsx)(r.code,{children:`"-05:00"`}),` (formato recomendado)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HHMM`}),` - por ejemplo, `,(0,n.jsx)(r.code,{children:`"+0100"`}),`, `,(0,n.jsx)(r.code,{children:`"-0500"`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HH`}),` - por ejemplo, `,(0,n.jsx)(r.code,{children:`"+01"`}),`, `,(0,n.jsx)(r.code,{children:`"-05"`})]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`resolvedOptions().timeZone`}),` normaliza los desplazamientos a `,(0,n.jsx)(r.code,{children:`±HH:MM`}),`. Los desplazamientos que contienen segundos lanzan `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.h4,{id:`ejemplo-de-uso`,children:[`Ejemplo de uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ejemplo-de-uso`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Using UTC offset timezone`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en-GB'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZone`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'+01:00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  year`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  month`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  day`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  minute`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token console class-name`,children:`console`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`log`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'2024-01-01T00:00:00Z'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Output: "01/01/2024, 01:00"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Works with @date-fns/tz and other libraries`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` dtf `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en-GB'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZone`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'+01:00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZoneName`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'longOffset'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`compatibilidad`,children:[`Compatibilidad`,(0,n.jsx)(r.a,{className:`header-link`,href:`#compatibilidad`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Los desplazamientos UTC y las zonas `,(0,n.jsx)(r.code,{children:`Etc/GMT±N`}),` de IANA funcionan sin cargar datos de zonas horarias.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Compatible con bibliotecas como `,(0,n.jsx)(r.code,{children:`@date-fns/tz`}),` en entornos de React Native/Hermes`]}),`
`,(0,n.jsx)(r.li,{children:`Se comporta igual que las implementaciones nativas de Chrome y Node.js 22+`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`zona-horaria-predeterminada`,children:[`Zona horaria predeterminada`,(0,n.jsx)(r.a,{className:`header-link`,href:`#zona-horaria-predeterminada`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`El polyfill prefiere el nombre principal de la zona horaria de Intl del entorno. Si el paquete
solo tiene el alias del entorno, usa ese alias. Si ninguno de los dos está disponible, usa
`,(0,n.jsx)(r.code,{children:`UTC`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Pasa `,(0,n.jsx)(r.code,{children:`timeZone`}),` para elegir una zona por formateador, o llama a
`,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),` para establecer una sustitución. Si un paquete de reemplazo elimina la
zona de la sustitución, los nuevos formateadores usan la zona del entorno o UTC hasta que la zona vuelva a
estar disponible.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Como `,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),` no forma parte de la especificación, debes comprobar que existe antes de llamarlo y después de cargar los datos de zonas horarias, por ejemplo:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'__setDefaultTimeZone'`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`in`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__setDefaultTimeZone`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'America/Los_Angeles'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`pruebas`,children:[`Pruebas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#pruebas`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`El destino `,(0,n.jsx)(r.code,{children:`:test262`}),` de Bazel ejecuta las pruebas originales y compara los resultados con una línea base de fallos revisada. Que la comprobación de la línea base esté en verde no significa que se hayan superado todas las pruebas. Consulta el `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`informe de conformidad`}),`; ejecuta `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-datetimeformat:test262-strict`}),` para exigir cero fallos.`]}),`
`,(0,n.jsxs)(r.h2,{id:`zonas-horarias-con-desplazamiento`,children:[`Zonas horarias con desplazamiento`,(0,n.jsx)(r.a,{className:`header-link`,href:`#zonas-horarias-con-desplazamiento`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`La opción `,(0,n.jsx)(r.code,{children:`timeZone`}),` acepta desplazamientos con la forma `,(0,n.jsx)(r.code,{children:`±HH`}),`, `,(0,n.jsx)(r.code,{children:`±HHMM`}),` y `,(0,n.jsx)(r.code,{children:`±HH:MM`}),`.
Los desplazamientos que contienen segundos o componentes fraccionarios lanzan `,(0,n.jsx)(r.code,{children:`RangeError`}),`, incluso
con un componente explícito de cero segundos.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Cargar los datos de configuración regional `,(0,n.jsx)(r.code,{children:`und`}),` conserva los datos existentes del inglés. Los patrones raíz se mantienen
separados de los patrones específicos de cada idioma, independientemente del orden de registro.`]}),`
`,(0,n.jsxs)(r.h2,{id:`marcas-de-tiempo-fraccionarias`,children:[`Marcas de tiempo fraccionarias`,(0,n.jsx)(r.a,{className:`header-link`,href:`#marcas-de-tiempo-fraccionarias`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Al dar formato, las marcas de tiempo con fracciones de milisegundo se truncan hacia cero antes de
la conversión de calendario. Por ejemplo, `,(0,n.jsx)(r.code,{children:`-0.9`}),` se formatea como el inicio de la época Unix, igual que `,(0,n.jsx)(r.code,{children:`0`}),`.
La misma regla se aplica a ambos extremos de un rango. Los argumentos numéricos usan una única conversión
estándar `,(0,n.jsx)(r.code,{children:`ToNumber`}),`; los valores BigInt y Symbol lanzan `,(0,n.jsx)(r.code,{children:`TypeError`}),`. Si se omite
la fecha en `,(0,n.jsx)(r.code,{children:`format()`}),` o `,(0,n.jsx)(r.code,{children:`formatToParts()`}),`, se usa la hora actual.`]}),`
`,(0,n.jsxs)(r.p,{children:[`El formato de Temporal Instant conserva el redondeo hacia abajo de los nanosegundos incluso cuando el `,(0,n.jsx)(r.code,{children:`Number`}),`
global o `,(0,n.jsx)(r.code,{children:`Number.isSafeInteger`}),` se reemplazan después de la inicialización.`]}),`
`,(0,n.jsxs)(r.h2,{id:`métodos-integrados`,children:[`Métodos integrados`,(0,n.jsx)(r.a,{className:`header-link`,href:`#métodos-integrados`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Los métodos de DateTimeFormat no se pueden construir con `,(0,n.jsx)(r.code,{children:`new`}),` y no tienen una propiedad
`,(0,n.jsx)(r.code,{children:`prototype`}),` propia. La `,(0,n.jsx)(r.code,{children:`length`}),` del constructor es `,(0,n.jsx)(r.code,{children:`0`}),`; `,(0,n.jsx)(r.code,{children:`supportedLocalesOf.length`}),`
es `,(0,n.jsx)(r.code,{children:`1`}),`, de acuerdo con su número de argumentos obligatorios.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Las fechas fuera de los límites exactos de TimeClip de ±8,640,000,000,000,000 milisegundos
lanzan `,(0,n.jsx)(r.code,{children:`RangeError`}),`, incluidos los valores que exceden en un milisegundo cualquiera de los extremos.
Los cálculos de años usan aritmética gregoriana, de modo que los extremos válidos también se formatean
cuando los desplazamientos de su zona horaria local sobrepasan el rango nativo de Date.`]}),`
`,(0,n.jsx)(r.p,{children:`Los métodos de DateTimeFormat requieren un receptor inicializado antes de convertir los argumentos
de fecha. Heredar su prototipo no crea una instancia de DateTimeFormat.`}),`
`,(0,n.jsxs)(r.p,{children:[`Las opciones resueltas siguen el orden de propiedades de la especificación: `,(0,n.jsx)(r.code,{children:`hour12`}),` va después de
`,(0,n.jsx)(r.code,{children:`hourCycle`}),`, y las propiedades de estilo van después de las propiedades de los componentes.`]}),`
`,(0,n.jsx)(r.p,{children:`El año astronómico gregoriano cero se formatea como el año 1 a. C. El año 1 inicia la era d. C.`}),`
`,(0,n.jsxs)(r.p,{children:[`Los desplazamientos UTC cero se normalizan a `,(0,n.jsx)(r.code,{children:`+00:00`}),`. La coincidencia de zonas horarias con nombre solo ignora
las mayúsculas y minúsculas de las letras ASCII; los caracteres no ASCII de aspecto similar se rechazan.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Siguiendo el comportamiento de zonas horarias de Temporal en la fase 4, `,(0,n.jsx)(r.code,{children:`resolvedOptions().timeZone`}),`
conserva los nombres de las zonas con las mayúsculas y minúsculas de IANA: `,(0,n.jsx)(r.code,{children:`asia/calcutta`}),` se convierte en
`,(0,n.jsx)(r.code,{children:`Asia/Calcutta`}),`, y `,(0,n.jsx)(r.code,{children:`Etc/GMT`}),` se mantiene como `,(0,n.jsx)(r.code,{children:`Etc/GMT`}),`. El formato usa los datos de transición
y los nombres localizados de la zona enlazada. `,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),` también conserva los nombres.
`,(0,n.jsx)(r.code,{children:`shouldPolyfill()`}),` acepta la canonicalización nativa de alias, incluida la de `,(0,n.jsx)(r.code,{children:`Etc/UTC`}),`
a `,(0,n.jsx)(r.code,{children:`UTC`}),`. Comprueba los desplazamientos numéricos y que los métodos de configuración regional, de rangos y de partes se puedan invocar.
Una prueba de capacidades que lance un error también selecciona el polyfill.
Este detector no certifica la conformidad de la integración con Temporal, incluidas
las entradas de Temporal y la conservación de los identificadores.`]}),`
`,(0,n.jsx)(r.p,{children:`Las opciones del constructor se leen una sola vez en el orden de la especificación. Los campos de fecha predeterminados
se aplican a los registros internos sin escribir en las opciones de quien llama.`}),`
`,(0,n.jsx)(r.p,{children:`Los paquetes de configuración regional heredados sin un conector «a las» usan su conector
estándar de fecha y hora.`}),`
`,(0,n.jsxs)(r.p,{children:[`Todas las configuraciones regionales admiten los ciclos horarios explícitos `,(0,n.jsx)(r.code,{children:`h11`}),`, `,(0,n.jsx)(r.code,{children:`h12`}),`, `,(0,n.jsx)(r.code,{children:`h23`}),` y `,(0,n.jsx)(r.code,{children:`h24`}),` mediante
opciones y extensiones Unicode. Las preferencias de la configuración regional siguen determinando el valor predeterminado.`]}),`
`,(0,n.jsxs)(r.p,{children:[`La opción `,(0,n.jsx)(r.code,{children:`hour12`}),` selecciona la preferencia de 12 o 24 horas propia de la configuración regional.
Por ejemplo, el inglés usa `,(0,n.jsx)(r.code,{children:`h12`}),` o `,(0,n.jsx)(r.code,{children:`h23`}),`; el japonés usa `,(0,n.jsx)(r.code,{children:`h11`}),` o `,(0,n.jsx)(r.code,{children:`h23`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat reutiliza los campos de patrón analizados durante el registro de la configuración regional, lo que conserva
las propiedades estáticas heredadas de RegExp durante la coincidencia de formatos del constructor.`}),`
`,(0,n.jsx)(r.p,{children:`Las preferencias de ciclo horario solo afectan a la coincidencia cuando se solicita una hora.
Los formatos que solo incluyen minutos o segundos conservan los campos solicitados.`}),`
`,(0,n.jsx)(r.p,{children:`El formato de rangos compara los extremos con la precisión mostrada y mantiene sin cambios los patrones de
alternativa compartidos de la configuración regional entre las instancias del formateador.`}),`
`,(0,n.jsxs)(r.p,{children:[`La opción `,(0,n.jsx)(r.code,{children:`dayPeriod`}),` usa los periodos del día localizados de CLDR, incluidos el mediodía y
periodos variables como «por la tarde». Los nombres siguen el ancho solicitado.`]}),`
`,(0,n.jsx)(r.p,{children:`El espaciado de AM/PM sigue los patrones predeterminados de CLDR de la configuración regional, incluidos los espacios
estrechos de no separación cuando se especifican.`}),`
`,(0,n.jsxs)(r.p,{children:[`Los datos de configuración regional registran las variantes de contenido predeterminado de CLDR, como `,(0,n.jsx)(r.code,{children:`en-US`}),` para el inglés.
Cargar datos regionales conserva los datos de idioma cargados explícitamente.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatRangeToParts`}),` etiqueta cada parte como `,(0,n.jsx)(r.code,{children:`startRange`}),`, `,(0,n.jsx)(r.code,{children:`endRange`}),` o `,(0,n.jsx)(r.code,{children:`shared`}),`.
Cuando no hay ningún patrón de intervalo disponible, cada extremo conserva sus literales
y el separador es compartido.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Un `,(0,n.jsx)(r.code,{children:`hourCycle: "h24"`}),` explícito formatea la medianoche como `,(0,n.jsx)(r.code,{children:`24`}),` tanto para fechas individuales
como para rangos. Usa `,(0,n.jsx)(r.code,{children:`h23`}),` para que la medianoche sea `,(0,n.jsx)(r.code,{children:`00`}),`; `,(0,n.jsx)(r.code,{children:`hour12: false`}),` selecciona `,(0,n.jsx)(r.code,{children:`h23`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`El formato de rangos ignora los límites ocultos de AM/PM y de los periodos del día flexibles.
Los cambios ocultos de tarde o noche ya no obligan a repetir la fecha en los rangos en formato de 24 horas
dentro del mismo día.`}),`
`,(0,n.jsxs)(r.p,{children:[`Los anchos de campo de los rangos siguen el patrón de intervalo de la configuración regional seleccionada. Por ejemplo,
los intervalos en formato de 12 horas pueden mostrar la hora sin cero inicial, mientras que `,(0,n.jsx)(r.code,{children:`format()`}),` y `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`
conservan `,(0,n.jsx)(r.code,{children:`hour: '2-digit'`}),`. Los estilos combinados de fecha y hora comparten la fecha en los intervalos
horarios del mismo día cuando los datos de configuración regional proporcionan un patrón coincidente.`]}),`
`,(0,n.jsxs)(r.h2,{id:`pruebas-de-rendimiento`,children:[`Pruebas de rendimiento`,(0,n.jsx)(r.a,{className:`header-link`,href:`#pruebas-de-rendimiento`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Ejecuta `,(0,n.jsx)(r.code,{children:`bazel run //packages/intl-datetimeformat:benchmark`}),` desde el repositorio.
La prueba de rendimiento usa entradas UTC fijas y controles nativos para `,(0,n.jsx)(r.code,{children:`format`}),`,
`,(0,n.jsx)(r.code,{children:`formatRange`}),` y `,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),`, incluidos rangos de la misma fecha, de fechas distintas y
colapsados. Cada tarea cronometrada agrupa 16 llamadas; se excluyen la construcción y el registro de los datos
de configuración regional.`]}),`
`,(0,n.jsxs)(r.h2,{id:`rendimiento-medido`,children:[`Rendimiento medido`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rendimiento-medido`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-y-javascript-nativo`,children:[`TypeScript y JavaScript nativo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-y-javascript-nativo`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Mediciones del 2026-10-31 en Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2; revisión `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. Mediana de siete rondas tras el calentamiento.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operación`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS con todas las funciones auxiliares, ops/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`JS nativo, ops/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format, fecha`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`849,803`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`772,347`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,578,151`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`822,550`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`727,054`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`996,306`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`306,935`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`286,979`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`90,907`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`296,790`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`286,306`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`81,258`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format, fecha y hora`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`600,028`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`507,938`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,761,259`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format, fracciones de segundo`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`673,757`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`586,938`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,965,520`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format, nombre de zona`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`448,480`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`394,450`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`990,488`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`construcción + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,837`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,085`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`43,700`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`TS usa las funciones auxiliares de Intl del entorno; TS con todas las funciones auxiliares instala todas las API de Intl de FormatJS.
Se excluyen la carga de módulos y el registro de datos. Las filas de construcción incluyen
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. Son micropruebas de rendimiento en escritorio; los datos de configuración regional nativos pueden
variar. † indica filas con alta variabilidad (máx./mín. de las rondas > 1,5). Consulta las `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabajo, los comandos y los resultados sin procesar`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`núcleo-de-rust`,children:[`Núcleo de Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#núcleo-de-rust`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operación del núcleo de Rust`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/llamada`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Núcleo de Rust, ops/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format, fecha`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.151`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`868,526`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.153`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`867,064`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.349`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`298,607`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.245`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`308,131`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format, fecha y hora`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2.283`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`438,087`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format, fracciones de segundo`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.978`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`505,553`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`format, nombre de zona`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2.599`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`384,765`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`construcción + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`44.814`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`22,314`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Misma máquina y revisión del código, compilación optimizada de Rust, siete rondas tras el calentamiento.
Los tiempos del núcleo de Rust excluyen el trabajo de Hermes/JSI y la comunicación con JS; las entradas son
cadenas de Rust o UTF-16 preparadas de antemano. Las diferencias en los datos y en las interfaces de las API impiden cuantificar directamente
la mejora de velocidad respecto a TS o JS nativo. † indica una relación máx./mín. entre rondas > 1,5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalles de la carga de trabajo y resultados sin procesar`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};