import{n as e,t}from"./index-PKzl0Nci.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Analiza `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`cadenas de mensajes ICU`}),` y las convierte en un AST mediante JavaScript.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.com/package/@formatjs/icu-messageformat-parser`,children:(0,n.jsx)(r.img,{src:`https://badgen.net/npm/v/@formatjs/icu-messageformat-parser`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.a,{href:`https://bundlephobia.com/result?p=@formatjs/icu-messageformat-parser`,children:(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/icu-messageformat-parser`,alt:`size`})})]}),`
`,(0,n.jsxs)(r.h2,{id:`descripción-general`,children:[`Descripción general`,(0,n.jsx)(r.a,{className:`header-link`,href:`#descripción-general`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Este paquete implementa en JavaScript un analizador que convierte en un AST las `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`cadenas de mensajes ICU`}),`, el estándar de la industria para la internacionalización. Después, un compilador como `,(0,n.jsx)(r.a,{href:`/docs/intl-messageformat`,children:(0,n.jsx)(r.code,{children:`intl-messageformat`})}),` puede usar el AST generado para producir cadenas localizadas y formateadas que se muestran a los usuarios.`]}),`
`,(0,n.jsx)(r.p,{children:`Al iniciarse, el analizador detecta si se admiten los escapes de propiedades Unicode y, si no están disponibles,
recurre a rangos de caracteres generados. No se necesita ningún polyfill de expresiones regulares para
analizar identificadores.`}),`
`,(0,n.jsxs)(r.p,{children:[`Las etiquetas de texto enriquecido y los argumentos ICU funcionan en páginas de ASP.NET con ScriptManager en las que
MicrosoftAjax sobrescribe `,(0,n.jsx)(r.code,{children:`String.prototype.startsWith`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`uso`,children:[`Uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` ast `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`this is {count, plural,
`})]})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token template-string`,children:(0,n.jsx)(r.span,{className:`token string`,children:`  one{# dog}
`})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token template-string`,children:(0,n.jsx)(r.span,{className:`token string`,children:`  other{# dogs}
`})})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token string`,children:`}`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`conservación-de-los-escapes`,children:[`Conservación de los escapes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#conservación-de-los-escapes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Usa `,(0,n.jsx)(r.code,{children:`captureEscapes: true`}),` al analizar mensajes que se vayan a imprimir o
transformar. Los nodos literales conservan su `,(0,n.jsx)(r.code,{children:`value`}),` decodificado y agregan una cadena `,(0,n.jsx)(r.code,{children:`rawValue`}),`
que contiene su escritura ICU original:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`parse`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`printAST`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/printer.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"a''''{name}"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` ast `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`captureEscapes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`printAST`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`ast`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "a''''{name}"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`rawValue`}),` se conserva tras la serialización a JSON. El formateo sigue usando el valor decodificado.
El generador de texto valida `,(0,n.jsx)(r.code,{children:`rawValue`}),` frente al valor y el contexto actuales antes de
reutilizarlo. Una escritura obsoleta o inadecuada se vuelve a escapar. Mover literales a otro contexto puede requerir
un entrecomillado diferente; el orden de los selectores y el formato de los argumentos siguen normalizados.
Sin `,(0,n.jsx)(r.code,{children:`rawValue`}),`, el generador de texto emite escapes canónicos equivalentes en lugar de
conservar la escritura del código fuente.`]}),`
`,(0,n.jsxs)(r.p,{children:[`La captura está desactivada de forma predeterminada para que los AST en tiempo de ejecución sean compactos. El plugin de Babel,
el transformador de TypeScript, unplugin y la CLI de Rust la activan al aplanar mensajes.
Quienes llaman desde Rust usan `,(0,n.jsx)(r.code,{children:`ParserOptions { capture_escapes: true, ..Default::default() }`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`La elevación de selectores conserva el ámbito y los desplazamientos (offsets) del `,(0,n.jsx)(r.code,{children:`#`}),` plural. Cuando mover un
`,(0,n.jsx)(r.code,{children:`#`}),` ajustado por desplazamiento cambiaría su significado, el aplanamiento mantiene esa parte del
mensaje en su ámbito plural original.`]}),`
`,(0,n.jsxs)(r.h3,{id:`ejemplo`,children:[`Ejemplo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ejemplo`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<pre>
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
`,(0,n.jsxs)(r.h2,{id:`esqueletos-de-fecha-y-hora-admitidos`,children:[`Esqueletos de fecha y hora admitidos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#esqueletos-de-fecha-y-hora-admitidos`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ICU ofrece una `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`amplia variedad de patrones`}),` para personalizar el formato de fecha y hora. Sin embargo, no todos están disponibles a través de la API Intl de ECMA402. Por lo tanto, nuestro analizador solo admite los siguientes patrones`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Símbolo`}),(0,n.jsx)(r.th,{children:`Significado`}),(0,n.jsx)(r.th,{children:`Notas`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`G`}),(0,n.jsx)(r.td,{children:`Designador de era`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`y`}),(0,n.jsx)(r.td,{children:`año`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`M`}),(0,n.jsx)(r.td,{children:`mes del año`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`L`}),(0,n.jsx)(r.td,{children:`mes del año independiente`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`d`}),(0,n.jsx)(r.td,{children:`día del mes`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`E`}),(0,n.jsx)(r.td,{children:`día de la semana`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`e`}),(0,n.jsx)(r.td,{children:`día de la semana local`}),(0,n.jsxs)(r.td,{children:[`No se admite `,(0,n.jsx)(r.code,{children:`e..eee`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`c`}),(0,n.jsx)(r.td,{children:`día de la semana local independiente`}),(0,n.jsxs)(r.td,{children:[`No se admite `,(0,n.jsx)(r.code,{children:`c..ccc`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`a`}),(0,n.jsx)(r.td,{children:`indicador AM/PM`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`h`}),(0,n.jsx)(r.td,{children:`Hora [1-12]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`H`}),(0,n.jsx)(r.td,{children:`Hora [0-23]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`K`}),(0,n.jsx)(r.td,{children:`Hora [0-11]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`k`}),(0,n.jsx)(r.td,{children:`Hora [1-24]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`m`}),(0,n.jsx)(r.td,{children:`Minuto`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`s`}),(0,n.jsx)(r.td,{children:`Segundo`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`z`}),(0,n.jsx)(r.td,{children:`Zona horaria`}),(0,n.jsx)(r.td,{})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Con la opción de análisis `,(0,n.jsx)(r.code,{children:`locale`}),`, `,(0,n.jsx)(r.code,{children:`j`}),` usa el ciclo horario preferido de la configuración regional. Las opciones `,(0,n.jsx)(r.code,{children:`hourCycle`}),` explícitas y las extensiones `,(0,n.jsx)(r.code,{children:`u-hc`}),` tienen prioridad. El analizador admite tanto `,(0,n.jsx)(r.code,{children:`Intl.Locale.getHourCycles()`}),` como la propiedad heredada `,(0,n.jsx)(r.code,{children:`hourCycles`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`comparación-estructural`,children:[`Comparación estructural`,(0,n.jsx)(r.a,{className:`header-link`,href:`#comparación-estructural`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`isStructurallySame`}),` de `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser/manipulator.js`}),`
acepta argumentos de fecha y hora compartidos, como
`,(0,n.jsx)(r.code,{children:`Resets {resetDate, date, ::EEE} at {resetDate, time, short}.`}),`
Las traducciones pueden reordenar esos formatos, pero deben conservar ambos roles.`]}),`
`,(0,n.jsxs)(r.h2,{id:`pruebas-de-rendimiento`,children:[`Pruebas de rendimiento`,(0,n.jsx)(r.a,{className:`header-link`,href:`#pruebas-de-rendimiento`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`complex_msg AST length 10861
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`normal_msg AST length 1665
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`simple_msg AST length 364
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`string_msg AST length 131
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex_msg x 29,940 ops/sec ±1.23% (89 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`normal_msg x 253,612 ops/sec ±1.01% (92 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`simple_msg x 1,805,642 ops/sec ±0.70% (94 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`string_msg x 2,694,133 ops/sec ±1.05% (95 runs sampled)
`})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};