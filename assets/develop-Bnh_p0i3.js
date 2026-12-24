import{n as e,t}from"./index-Y_J4vS23.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Además de centrarse en facilitar el pipeline de producción de i18n, `,n.jsx(r.code,{children:`formatjs`}),` también busca mejorar la experiencia de desarrollo (DevEx) de i18n con nuestro `,n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`.`]}),`
`,n.jsxs(r.h2,{id:`instalación-del-linter`,children:[`Instalación del linter`,n.jsx(r.a,{className:`header-link`,href:`#instalación-del-linter`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})})]}),`
`,n.jsx(r.p,{children:`Luego, en tu configuración de ESLint:`}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"plugins"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`"formatjs"`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"rules"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"formatjs/no-offset"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"error"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Consulta `,n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),` para obtener más detalles sobre nuestras reglas.`]}),`
`,n.jsxs(r.h2,{id:`mapas-de-código-fuente`,children:[`Mapas de código fuente`,n.jsx(r.a,{className:`header-link`,href:`#mapas-de-código-fuente`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Los bundles de JavaScript publicados incluyen mapas de código fuente (source maps) con el contenido fuente incrustado.
Las rutas bajo `,n.jsx(r.code,{children:`sources/`}),` identifican los archivos originales del espacio de trabajo y de las dependencias; no se
necesitan archivos fuente de TypeScript por separado. Los empaquetadores pueden encadenar estos mapas sin
resolver rutas fuera del paquete instalado.`]}),`
`,n.jsxs(r.h2,{id:`códigos-de-error`,children:[`Códigos de error`,n.jsx(r.a,{className:`header-link`,href:`#códigos-de-error`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`react-intl`}),` está diseñado para fallar rápidamente cuando hay un problema de configuración, pero para recurrir a `,n.jsx(r.code,{children:`defaultLocale`}),` cuando hay un problema de traducción. A continuación se muestra la lista de errores que emitimos y que se pueden detectar durante las pruebas:`]}),`
`,n.jsxs(r.h3,{id:`format_error`,children:[n.jsx(r.code,{children:`FORMAT_ERROR`}),n.jsx(r.a,{className:`header-link`,href:`#format_error`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Problema que ocurre cuando intentamos dar formato a una oración, pero algunos de los valores de los marcadores de posición tienen un formato incorrecto, por ejemplo, al pasar un `,n.jsx(r.code,{children:`string`}),` en lugar de un `,n.jsx(r.code,{children:`Date`}),` o algo similar.`]}),`
`,n.jsxs(r.h3,{id:`unsupported_formatter`,children:[n.jsx(r.code,{children:`UNSUPPORTED_FORMATTER`}),n.jsx(r.a,{className:`header-link`,href:`#unsupported_formatter`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Lanzamos este error cuando se declara un formato personalizado, pero no existe ningún formateador correspondiente. Por ejemplo:`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'the price is {p, number, customCurrency}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`y no hay ningún formateador para `,n.jsx(r.code,{children:`customCurrency`}),`.`]}),`
`,n.jsxs(r.h3,{id:`invalid_config`,children:[n.jsx(r.code,{children:`INVALID_CONFIG`}),n.jsx(r.a,{className:`header-link`,href:`#invalid_config`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Cuando hay valores de configuración incorrectos, por ejemplo, si falta `,n.jsx(r.code,{children:`locale`}),`.`]}),`
`,n.jsxs(r.h3,{id:`missing_data`,children:[n.jsx(r.code,{children:`MISSING_DATA`}),n.jsx(r.a,{className:`header-link`,href:`#missing_data`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Cuando algunas API nativas de Intl no admiten ciertas configuraciones regionales, o falta `,n.jsx(r.code,{children:`locale-data`}),` cuando hay polyfills configurados. Esto suele ocurrir cuando usas versiones antiguas de los navegadores o de Node, o cuando intentas usar API nuevas en navegadores que todavía no las admiten.`]}),`
`,n.jsxs(r.h3,{id:`missing_translation`,children:[n.jsx(r.code,{children:`MISSING_TRANSLATION`}),n.jsx(r.a,{className:`header-link`,href:`#missing_translation`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Se produce cuando buscamos un mensaje traducido en `,n.jsx(r.code,{children:`messages`}),` para un `,n.jsx(r.code,{children:`id`}),` determinado y no encontramos ni la traducción ni un `,n.jsx(r.code,{children:`defaultMessage`}),` alternativo para ese `,n.jsx(r.code,{children:`id`}),`.`]}),`
`,n.jsx(i,{type:`caution`,title:`verbosidad`,children:n.jsx(r.p,{children:`Este error se activará con mucha frecuencia, ya que ocurre con cada mensaje
que no tiene traducción. Por lo tanto, si lo registras de forma remota,
deberías aplicar algún tipo de limitación (throttling).`})}),`
`,n.jsxs(r.h3,{id:`missing_other_clause`,children:[n.jsx(r.code,{children:`MISSING_OTHER_CLAUSE`}),n.jsx(r.a,{className:`header-link`,href:`#missing_other_clause`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este error se produce durante la compilación de mensajes cuando a un argumento `,n.jsx(r.code,{children:`plural`}),` o `,n.jsx(r.code,{children:`select`}),` le falta la cláusula `,n.jsx(r.code,{children:`other`}),` obligatoria. Según la especificación de ICU MessageFormat, los argumentos plural y select siempre deben incluir una opción `,n.jsx(r.code,{children:`other`}),` como alternativa.`]}),`
`,n.jsx(r.p,{children:`Por ejemplo, este mensaje provocaría el error:`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Para corregirlo, agrega la cláusula `,n.jsx(r.code,{children:`other`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items} other {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`cobertura-de-test262-de-los-polyfills`,children:[`Cobertura de Test262 de los polyfills`,n.jsx(r.a,{className:`header-link`,href:`#cobertura-de-test262-de-los-polyfills`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Cada polyfill de Intl tiene tres destinos de Bazel:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`:test262`}),` ejecuta la versión fijada del conjunto completo de pruebas y compara los resultados con una línea base de fallos revisada.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`:test262-strict`}),` exige que todas las ejecuciones pasen.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`:test262-native`}),` ejecuta las mismas pruebas con la versión fijada de Node, sin el polyfill.`]}),`
`]}),`
`,n.jsx(r.p,{children:`Las comprobaciones de línea base informan los fallos por separado y rechazan fallos nuevos, diagnósticos
modificados, ejecuciones faltantes y pruebas que pasan de forma inesperada. Que una comprobación de línea base esté en verde
no implica que la implementación cumpla por completo la especificación. Los realms secundarios también reciben el polyfill;
todos los modos del entorno de pruebas usan la versión fijada de Node, 26.8.1, con compatibilidad estable con Temporal. Las herramientas de compilación
mantienen Node 24.14.0. La cobertura de la instalación combinada de polyfills sigue siendo un trabajo aparte.`}),`
`,n.jsxs(r.p,{children:[`Los destinos strict/native de Test262 usan la regla de prueba del entorno de pruebas generada por rules_js.
Las pruebas de línea base invocan el binario generado del entorno de pruebas y validan su JSON y su
código de salida dentro de la misma prueba. Los informes son salidas de prueba; usa
`,n.jsx(r.code,{children:`--nocache_test_results`}),` para volver a ejecutar el entorno de pruebas. Los scripts de inicialización de cada realm siguen siendo
entradas generadas.`]}),`
`,n.jsxs(r.h2,{id:`recuperación-de-versiones-en-npm`,children:[`Recuperación de versiones en npm`,n.jsx(r.a,{className:`header-link`,href:`#recuperación-de-versiones-en-npm`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Release Please concilia todas las versiones públicas actuales de los paquetes con npm después
de ejecutarse. Las versiones faltantes de publicaciones fallidas anteriores se incluyen aunque el
último commit no las haya modificado. La recuperación vuelve a validar los metadatos del registro; las versiones ausentes se reintentan, mientras que
los errores del registro detienen la recuperación.`}),`
`,n.jsxs(r.p,{children:[`El flujo de trabajo de publicación compila solo los artefactos de los paquetes seleccionados, publica primero las
dependencias del espacio de trabajo y verifica sus
versiones en npm antes de publicar los paquetes dependientes. Las versiones existentes se omiten, por lo que
los mantenedores pueden reintentar `,n.jsx(r.code,{children:`release.yml`}),` con los `,n.jsx(r.code,{children:`npm_paths`}),` afectados después de resolver un
fallo de publicación.`]}),`
`,n.jsxs(r.h2,{id:`recuperación-de-versiones-de-rust`,children:[`Recuperación de versiones de Rust`,n.jsx(r.a,{className:`header-link`,href:`#recuperación-de-versiones-de-rust`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Los eventos de publicación de crates publican las dependencias locales faltantes antes que sus dependientes.
Las versiones ya publicadas se omiten; cada subida debe aparecer en el índice de crates.io
antes de que continúe la publicación. Los errores del registro detienen la ejecución.`}),`
`,n.jsxs(r.p,{children:[`Reintenta las publicaciones fallidas mediante `,n.jsx(r.code,{children:`crates-release.yml`}),` con el crate afectado
seleccionado. Mantén `,n.jsx(r.code,{children:`dry_run`}),` activado para validar los crates faltantes sin subirlos;
desactívalo para publicar. Los datos generados siguen proviniendo del ensamblado de paquetes de Bazel.`]}),`
`,n.jsxs(r.h2,{id:`mantenimiento-de-build-de-rust`,children:[`Mantenimiento de BUILD de Rust`,n.jsx(r.a,{className:`header-link`,href:`#mantenimiento-de-build-de-rust`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Después de cambiar módulos o importaciones de Rust, regenera los archivos BUILD con:`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,n.jsx(r.span,{className:`token parameter variable`,children:`-strict`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,n.jsx(r.span,{className:`token parameter variable`,children:`-strict`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-mode`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`diff
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //crates/`,n.jsx(r.span,{className:`token punctuation`,children:`..`}),`. //packages/icu-messageformat-parser/integration-tests:integration_tests
`]})]})}),`
`,n.jsxs(r.p,{children:[`Mantén las raíces de los crates de Rust (`,n.jsx(r.code,{children:`lib.rs`}),`, `,n.jsx(r.code,{children:`main.rs`}),`) junto a los archivos BUILD. Coloca las pruebas en
archivos `,n.jsx(r.code,{children:`*.test.rs`}),` independientes e importa la API pública de la biblioteca. Gazelle detecta
esos archivos; la macro de pruebas genera un único main agregado por destino. Mantén las funciones auxiliares de
prueba en módulos de prueba hermanos, sin agregar API públicas exclusivas para pruebas.`]}),`
`,n.jsx(r.p,{children:`Las importaciones internas se resuelven por nombre de crate. Las declaraciones de dependencias de Cargo en la raíz y
el archivo de bloqueo seleccionan los alias abreviados externos. Mantén los feature flags, la configuración del
enlazador nativo, los destinos de publicación y los datos de prueba en los archivos BUILD. Los manifiestos de Cargo siguen
describiendo los crates publicados; Bazel se encarga de las compilaciones y pruebas del repositorio.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};