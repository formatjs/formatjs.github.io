import{n as e,t}from"./index-VwdlCgs2.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Analiza `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`cadenas de mensajes ICU`}),` y las convierte en un AST mediante JavaScript.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.com/package/@formatjs/icu-messageformat-parser`,children:n.jsx(r.img,{src:`https://badgen.net/npm/v/@formatjs/icu-messageformat-parser`,alt:`npm Version`})}),`
`,n.jsx(r.a,{href:`https://bundlephobia.com/result?p=@formatjs/icu-messageformat-parser`,children:n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/icu-messageformat-parser`,alt:`size`})})]}),`
`,n.jsxs(r.h2,{id:`descripción-general`,children:[`Descripción general`,n.jsx(r.a,{className:`header-link`,href:`#descripción-general`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este paquete implementa en JavaScript un analizador que convierte en un AST las `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`cadenas de mensajes ICU`}),`, el estándar de la industria para la internacionalización. Después, un compilador como `,n.jsx(r.a,{href:`/docs/intl-messageformat`,children:n.jsx(r.code,{children:`intl-messageformat`})}),` puede usar el AST generado para producir cadenas localizadas y formateadas que se muestran a los usuarios.`]}),`
`,n.jsx(r.p,{children:`Al iniciarse, el analizador detecta si se admiten los escapes de propiedades Unicode y, si no están disponibles,
recurre a rangos de caracteres generados. No se necesita ningún polyfill de expresiones regulares para
analizar identificadores.`}),`
`,n.jsxs(r.p,{children:[`Las etiquetas de texto enriquecido y los argumentos ICU funcionan en páginas de ASP.NET con ScriptManager en las que
MicrosoftAjax sobrescribe `,n.jsx(r.code,{children:`String.prototype.startsWith`}),`.`]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` ast `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`this is {count, plural,
`})]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token template-string`,children:n.jsx(r.span,{className:`token string`,children:`  one{# dog}
`})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token template-string`,children:n.jsx(r.span,{className:`token string`,children:`  other{# dogs}
`})})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token string`,children:`}`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`conservación-de-los-escapes`,children:[`Conservación de los escapes`,n.jsx(r.a,{className:`header-link`,href:`#conservación-de-los-escapes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Usa `,n.jsx(r.code,{children:`captureEscapes: true`}),` al analizar mensajes que se vayan a imprimir o
transformar. Los nodos literales conservan su `,n.jsx(r.code,{children:`value`}),` decodificado y agregan una cadena `,n.jsx(r.code,{children:`rawValue`}),`
que contiene su escritura ICU original:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parse`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`printAST`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/printer.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token string`,children:`"a''''{name}"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` ast `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`captureEscapes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`printAST`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`ast`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "a''''{name}"`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`rawValue`}),` se conserva tras la serialización a JSON. El formateo sigue usando el valor decodificado.
El generador de texto valida `,n.jsx(r.code,{children:`rawValue`}),` frente al valor y el contexto actuales antes de
reutilizarlo. Una escritura obsoleta o inadecuada se vuelve a escapar. Mover literales a otro contexto puede requerir
un entrecomillado diferente; el orden de los selectores y el formato de los argumentos siguen normalizados.
Sin `,n.jsx(r.code,{children:`rawValue`}),`, el generador de texto emite escapes canónicos equivalentes en lugar de
conservar la escritura del código fuente.`]}),`
`,n.jsxs(r.p,{children:[`La captura está desactivada de forma predeterminada para que los AST en tiempo de ejecución sean compactos. El plugin de Babel,
el transformador de TypeScript, unplugin y la CLI de Rust la activan al aplanar mensajes.
Quienes llaman desde Rust usan `,n.jsx(r.code,{children:`ParserOptions { capture_escapes: true, ..Default::default() }`}),`.`]}),`
`,n.jsxs(r.p,{children:[`La elevación de selectores conserva el ámbito y los desplazamientos (offsets) del `,n.jsx(r.code,{children:`#`}),` plural. Cuando mover un
`,n.jsx(r.code,{children:`#`}),` ajustado por desplazamiento cambiaría su significado, el aplanamiento mantiene esa parte del
mensaje en su ámbito plural original.`]}),`
`,n.jsxs(r.h3,{id:`ejemplo`,children:[`Ejemplo`,n.jsx(r.a,{className:`header-link`,href:`#ejemplo`,children:`#`})]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<pre>
  {JSON.stringify(
    IcuMessageFormatParser.parse(
      \`On {takenDate, date, short} <bold>{name}</bold> took {numPhotos, plural,
          =0 {no photos.}
          =1 {one photo.}
          other {# photos.}
        }\`
    ),
    undefined,
    2
  )}
</pre>
`})}),`
`,n.jsxs(r.h2,{id:`esqueletos-de-fecha-y-hora-admitidos`,children:[`Esqueletos de fecha y hora admitidos`,n.jsx(r.a,{className:`header-link`,href:`#esqueletos-de-fecha-y-hora-admitidos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ICU ofrece una `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`amplia variedad de patrones`}),` para personalizar el formato de fecha y hora. Sin embargo, no todos están disponibles a través de la API Intl de ECMA402. Por lo tanto, nuestro analizador solo admite los siguientes patrones`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Símbolo`}),n.jsx(r.th,{children:`Significado`}),n.jsx(r.th,{children:`Notas`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`Designador de era`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`año`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`mes del año`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`mes del año independiente`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`día del mes`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`día de la semana`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`día de la semana local`}),n.jsxs(r.td,{children:[`No se admite `,n.jsx(r.code,{children:`e..eee`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`día de la semana local independiente`}),n.jsxs(r.td,{children:[`No se admite `,n.jsx(r.code,{children:`c..ccc`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`indicador AM/PM`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`Hora [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`Hora [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`Hora [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`Hora [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`Minuto`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`Segundo`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`Zona horaria`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsxs(r.p,{children:[`Con la opción de análisis `,n.jsx(r.code,{children:`locale`}),`, `,n.jsx(r.code,{children:`j`}),` usa el ciclo horario preferido de la configuración regional. Las opciones `,n.jsx(r.code,{children:`hourCycle`}),` explícitas y las extensiones `,n.jsx(r.code,{children:`u-hc`}),` tienen prioridad. El analizador admite tanto `,n.jsx(r.code,{children:`Intl.Locale.getHourCycles()`}),` como la propiedad heredada `,n.jsx(r.code,{children:`hourCycles`}),`.`]}),`
`,n.jsxs(r.h2,{id:`comparación-estructural`,children:[`Comparación estructural`,n.jsx(r.a,{className:`header-link`,href:`#comparación-estructural`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`isStructurallySame`}),` de `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/manipulator.js`}),`
acepta argumentos de fecha y hora compartidos, como
`,n.jsx(r.code,{children:`Resets {resetDate, date, ::EEE} at {resetDate, time, short}.`}),`
Las traducciones pueden reordenar esos formatos, pero deben conservar ambos roles.`]}),`
`,n.jsxs(r.h2,{id:`pruebas-de-rendimiento`,children:[`Pruebas de rendimiento`,n.jsx(r.a,{className:`header-link`,href:`#pruebas-de-rendimiento`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`complex_msg AST length 10861
`}),n.jsx(r.span,{className:`code-line`,children:`normal_msg AST length 1665
`}),n.jsx(r.span,{className:`code-line`,children:`simple_msg AST length 364
`}),n.jsx(r.span,{className:`code-line`,children:`string_msg AST length 131
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`complex_msg x 29,940 ops/sec ±1.23% (89 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`normal_msg x 253,612 ops/sec ±1.01% (92 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`simple_msg x 1,805,642 ops/sec ±0.70% (94 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`string_msg x 2,694,133 ops/sec ±1.05% (95 runs sampled)
`})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};