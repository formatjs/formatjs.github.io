import{n as e,t}from"./index-DOCHo_-W.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Además de centrarse en facilitar el pipeline de producción de i18n, `,(0,n.jsx)(r.code,{children:`formatjs`}),` también busca mejorar la experiencia de desarrollo (DevEx) de i18n con nuestro `,(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`instalación-del-linter`,children:[`Instalación del linter`,(0,n.jsx)(r.a,{className:`header-link`,href:`#instalación-del-linter`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})})]}),`
`,(0,n.jsx)(r.p,{children:`Luego, en tu configuración de ESLint:`}),`
`,(0,n.jsx)(r.pre,{className:`language-json`,children:(0,n.jsxs)(r.code,{className:`language-json code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token property`,children:`"plugins"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token string`,children:`"formatjs"`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token property`,children:`"rules"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token property`,children:`"formatjs/no-offset"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"error"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Consulta `,(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),` para obtener más detalles sobre nuestras reglas.`]}),`
`,(0,n.jsxs)(r.h2,{id:`mapas-de-código-fuente`,children:[`Mapas de código fuente`,(0,n.jsx)(r.a,{className:`header-link`,href:`#mapas-de-código-fuente`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Los bundles de JavaScript publicados incluyen mapas de código fuente (source maps) con el contenido fuente incrustado.
Las rutas bajo `,(0,n.jsx)(r.code,{children:`sources/`}),` identifican los archivos originales del espacio de trabajo y de las dependencias; no se
necesitan archivos fuente de TypeScript por separado. Los empaquetadores pueden encadenar estos mapas sin
resolver rutas fuera del paquete instalado.`]}),`
`,(0,n.jsxs)(r.h2,{id:`códigos-de-error`,children:[`Códigos de error`,(0,n.jsx)(r.a,{className:`header-link`,href:`#códigos-de-error`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`react-intl`}),` está diseñado para fallar rápidamente cuando hay un problema de configuración, pero para recurrir a `,(0,n.jsx)(r.code,{children:`defaultLocale`}),` cuando hay un problema de traducción. A continuación se muestra la lista de errores que emitimos y que se pueden detectar durante las pruebas:`]}),`
`,(0,n.jsxs)(r.h3,{id:`format_error`,children:[(0,n.jsx)(r.code,{children:`FORMAT_ERROR`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#format_error`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Problema que ocurre cuando intentamos dar formato a una oración, pero algunos de los valores de los marcadores de posición tienen un formato incorrecto, por ejemplo, al pasar un `,(0,n.jsx)(r.code,{children:`string`}),` en lugar de un `,(0,n.jsx)(r.code,{children:`Date`}),` o algo similar.`]}),`
`,(0,n.jsxs)(r.h3,{id:`unsupported_formatter`,children:[(0,n.jsx)(r.code,{children:`UNSUPPORTED_FORMATTER`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#unsupported_formatter`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Lanzamos este error cuando se declara un formato personalizado, pero no existe ningún formateador correspondiente. Por ejemplo:`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'the price is {p, number, customCurrency}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`y no hay ningún formateador para `,(0,n.jsx)(r.code,{children:`customCurrency`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`invalid_config`,children:[(0,n.jsx)(r.code,{children:`INVALID_CONFIG`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#invalid_config`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Cuando hay valores de configuración incorrectos, por ejemplo, si falta `,(0,n.jsx)(r.code,{children:`locale`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`missing_data`,children:[(0,n.jsx)(r.code,{children:`MISSING_DATA`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#missing_data`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Cuando algunas API nativas de Intl no admiten ciertas configuraciones regionales, o falta `,(0,n.jsx)(r.code,{children:`locale-data`}),` cuando hay polyfills configurados. Esto suele ocurrir cuando usas versiones antiguas de los navegadores o de Node, o cuando intentas usar API nuevas en navegadores que todavía no las admiten.`]}),`
`,(0,n.jsxs)(r.h3,{id:`missing_translation`,children:[(0,n.jsx)(r.code,{children:`MISSING_TRANSLATION`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#missing_translation`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Se produce cuando buscamos un mensaje traducido en `,(0,n.jsx)(r.code,{children:`messages`}),` para un `,(0,n.jsx)(r.code,{children:`id`}),` determinado y no encontramos ni la traducción ni un `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` alternativo para ese `,(0,n.jsx)(r.code,{children:`id`}),`.`]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`verbosidad`,children:(0,n.jsx)(r.p,{children:`Este error se activará con mucha frecuencia, ya que ocurre con cada mensaje
que no tiene traducción. Por lo tanto, si lo registras de forma remota,
deberías aplicar algún tipo de limitación (throttling).`})}),`
`,(0,n.jsxs)(r.h3,{id:`missing_other_clause`,children:[(0,n.jsx)(r.code,{children:`MISSING_OTHER_CLAUSE`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#missing_other_clause`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Este error se produce durante la compilación de mensajes cuando a un argumento `,(0,n.jsx)(r.code,{children:`plural`}),` o `,(0,n.jsx)(r.code,{children:`select`}),` le falta la cláusula `,(0,n.jsx)(r.code,{children:`other`}),` obligatoria. Según la especificación de ICU MessageFormat, los argumentos plural y select siempre deben incluir una opción `,(0,n.jsx)(r.code,{children:`other`}),` como alternativa.`]}),`
`,(0,n.jsx)(r.p,{children:`Por ejemplo, este mensaje provocaría el error:`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items}}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Para corregirlo, agrega la cláusula `,(0,n.jsx)(r.code,{children:`other`}),`:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items} other {# items}}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`cobertura-de-test262-de-los-polyfills`,children:[`Cobertura de Test262 de los polyfills`,(0,n.jsx)(r.a,{className:`header-link`,href:`#cobertura-de-test262-de-los-polyfills`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Cada polyfill de Intl tiene tres destinos de Bazel:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`:test262`}),` ejecuta la versión fijada del conjunto completo de pruebas y compara los resultados con una línea base de fallos revisada.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`:test262-strict`}),` exige que todas las ejecuciones pasen.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`:test262-native`}),` ejecuta las mismas pruebas con la versión fijada de Node, sin el polyfill.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Las comprobaciones de línea base informan los fallos por separado y rechazan fallos nuevos, diagnósticos
modificados, ejecuciones faltantes y pruebas que pasan de forma inesperada. Que una comprobación de línea base esté en verde
no implica que la implementación cumpla por completo la especificación. Los realms secundarios también reciben el polyfill;
todos los modos del entorno de pruebas usan la versión fijada de Node, 26.8.1, con compatibilidad estable con Temporal. Las herramientas de compilación
mantienen Node 24.14.0. La cobertura de la instalación combinada de polyfills sigue siendo un trabajo aparte.`}),`
`,(0,n.jsxs)(r.p,{children:[`Los destinos strict/native de Test262 usan la regla de prueba del entorno de pruebas generada por rules_js.
Las pruebas de línea base invocan el binario generado del entorno de pruebas y validan su JSON y su
código de salida dentro de la misma prueba. Los informes son salidas de prueba; usa
`,(0,n.jsx)(r.code,{children:`--nocache_test_results`}),` para volver a ejecutar el entorno de pruebas. Los scripts de inicialización de cada realm siguen siendo
entradas generadas.`]}),`
`,(0,n.jsxs)(r.h2,{id:`recuperación-de-versiones-en-npm`,children:[`Recuperación de versiones en npm`,(0,n.jsx)(r.a,{className:`header-link`,href:`#recuperación-de-versiones-en-npm`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Release Please concilia todas las versiones públicas actuales de los paquetes con npm después
de ejecutarse. Las versiones faltantes de publicaciones fallidas anteriores se incluyen aunque el
último commit no las haya modificado. La recuperación vuelve a validar los metadatos del registro; las versiones ausentes se reintentan, mientras que
los errores del registro detienen la recuperación.`}),`
`,(0,n.jsxs)(r.p,{children:[`El flujo de trabajo de publicación compila solo los artefactos de los paquetes seleccionados, publica primero las
dependencias del espacio de trabajo y verifica sus
versiones en npm antes de publicar los paquetes dependientes. Las versiones existentes se omiten, por lo que
los mantenedores pueden reintentar `,(0,n.jsx)(r.code,{children:`release.yml`}),` con los `,(0,n.jsx)(r.code,{children:`npm_paths`}),` afectados después de resolver un
fallo de publicación.`]}),`
`,(0,n.jsxs)(r.h2,{id:`recuperación-de-versiones-de-rust`,children:[`Recuperación de versiones de Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#recuperación-de-versiones-de-rust`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Los eventos de publicación de crates publican las dependencias locales faltantes antes que sus dependientes.
Las versiones ya publicadas se omiten; cada subida debe aparecer en el índice de crates.io
antes de que continúe la publicación. Los errores del registro detienen la ejecución.`}),`
`,(0,n.jsxs)(r.p,{children:[`Reintenta las publicaciones fallidas mediante `,(0,n.jsx)(r.code,{children:`crates-release.yml`}),` con el crate afectado
seleccionado. Mantén `,(0,n.jsx)(r.code,{children:`dry_run`}),` activado para validar los crates faltantes sin subirlos;
desactívalo para publicar. Los datos generados siguen proviniendo del ensamblado de paquetes de Bazel.`]}),`
`,(0,n.jsxs)(r.h2,{id:`mantenimiento-de-build-de-rust`,children:[`Mantenimiento de BUILD de Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#mantenimiento-de-build-de-rust`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Después de cambiar módulos o importaciones de Rust, regenera los archivos BUILD con:`}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsxs)(r.code,{className:`language-sh code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-strict`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-strict`}),` `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-mode`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`diff
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //crates/`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`..`}),`. //packages/icu-messageformat-parser/integration-tests:integration_tests
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Mantén las raíces de los crates de Rust (`,(0,n.jsx)(r.code,{children:`lib.rs`}),`, `,(0,n.jsx)(r.code,{children:`main.rs`}),`) junto a los archivos BUILD. Coloca las pruebas en
archivos `,(0,n.jsx)(r.code,{children:`*.test.rs`}),` independientes e importa la API pública de la biblioteca. Gazelle detecta
esos archivos; la macro de pruebas genera un único main agregado por destino. Mantén las funciones auxiliares de
prueba en módulos de prueba hermanos, sin agregar API públicas exclusivas para pruebas.`]}),`
`,(0,n.jsx)(r.p,{children:`Las importaciones internas se resuelven por nombre de crate. Las declaraciones de dependencias de Cargo en la raíz y
el archivo de bloqueo seleccionan los alias abreviados externos. Mantén los feature flags, la configuración del
enlazador nativo, los destinos de publicación y los datos de prueba en los archivos BUILD. Los manifiestos de Cargo siguen
describiendo los crates publicados; Bazel se encarga de las compilaciones y pruebas del repositorio.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};