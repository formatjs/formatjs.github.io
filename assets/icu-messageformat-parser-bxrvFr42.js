import{n as e,t}from"./index-CWQP8DLn.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Analisa `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`strings de mensagens ICU`}),` e gera uma AST em JavaScript.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.com/package/@formatjs/icu-messageformat-parser`,children:n.jsx(r.img,{src:`https://badgen.net/npm/v/@formatjs/icu-messageformat-parser`,alt:`Versão no npm`})}),`
`,n.jsx(r.a,{href:`https://bundlephobia.com/result?p=@formatjs/icu-messageformat-parser`,children:n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/icu-messageformat-parser`,alt:`tamanho`})})]}),`
`,n.jsxs(r.h2,{id:`visão-geral`,children:[`Visão geral`,n.jsx(r.a,{className:`header-link`,href:`#visão-geral`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este pacote implementa um parser em JavaScript que analisa `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`strings de mensagens ICU`}),`, um padrão do setor usado na internacionalização, e gera uma AST. Um compilador como `,n.jsx(r.a,{href:`/docs/intl-messageformat`,children:n.jsx(r.code,{children:`intl-messageformat`})}),` pode então usar essa AST para produzir strings localizadas e formatadas para exibição aos usuários.`]}),`
`,n.jsx(r.p,{children:`Na inicialização, o parser detecta o suporte a escapes de propriedades Unicode e, se ele
não estiver disponível, usa intervalos de caracteres gerados. Não é preciso usar
polyfills de expressões regulares para analisar identificadores.`}),`
`,n.jsxs(r.p,{children:[`As tags de texto rico e os argumentos ICU funcionam em páginas do ASP.NET ScriptManager
em que o MicrosoftAjax sobrescreve `,n.jsx(r.code,{children:`String.prototype.startsWith`}),`.`]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` ast `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`this is {count, plural,
`})]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token template-string`,children:n.jsx(r.span,{className:`token string`,children:`  one{# dog}
`})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token template-string`,children:n.jsx(r.span,{className:`token string`,children:`  other{# dogs}
`})})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token string`,children:`}`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`preservação-de-escapes`,children:[`Preservação de escapes`,n.jsx(r.a,{className:`header-link`,href:`#preservação-de-escapes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Use `,n.jsx(r.code,{children:`captureEscapes: true`}),` ao analisar mensagens que serão impressas ou transformadas.
Os nós literais mantêm o `,n.jsx(r.code,{children:`value`}),` decodificado e recebem uma string `,n.jsx(r.code,{children:`rawValue`}),` com a
grafia original em ICU:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parse`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`printAST`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/printer.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token string`,children:`"a''''{name}"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` ast `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`captureEscapes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`printAST`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`ast`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "a''''{name}"`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`A serialização em JSON preserva `,n.jsx(r.code,{children:`rawValue`}),`. A formatação continua usando o valor
decodificado. Antes de reutilizar `,n.jsx(r.code,{children:`rawValue`}),`, o gerador de texto o valida em relação ao
valor e ao contexto atuais. Se a grafia estiver desatualizada ou inadequada, o gerador
aplica o escape novamente. Mover literais para outro contexto pode exigir outra forma de
usar aspas. A ordem dos seletores e a formatação dos argumentos continuam normalizadas.
Sem `,n.jsx(r.code,{children:`rawValue`}),`, o gerador emite escapes canônicos equivalentes em vez de preservar a
grafia original.`]}),`
`,n.jsxs(r.p,{children:[`Por padrão, a captura fica desativada para manter compactas as ASTs usadas em tempo de
execução. O plugin Babel, o transformador de TypeScript, o unplugin e a CLI em Rust
ativam a captura ao remover o aninhamento de mensagens. Em Rust, use
`,n.jsx(r.code,{children:`ParserOptions { capture_escapes: true, ..Default::default() }`}),`.`]}),`
`,n.jsxs(r.p,{children:[`A elevação de seletores preserva o escopo de `,n.jsx(r.code,{children:`#`}),` no plural e os deslocamentos. Quando
mover um `,n.jsx(r.code,{children:`#`}),` ajustado por um deslocamento mudaria seu significado, a remoção do
aninhamento mantém esse trecho da mensagem no escopo de plural original.`]}),`
`,n.jsxs(r.h3,{id:`exemplo`,children:[`Exemplo`,n.jsx(r.a,{className:`header-link`,href:`#exemplo`,children:`#`})]}),`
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
`,n.jsxs(r.h2,{id:`esqueleto-de-data-e-hora-compatível`,children:[`Esqueleto de data e hora compatível`,n.jsx(r.a,{className:`header-link`,href:`#esqueleto-de-data-e-hora-compatível`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O ICU oferece uma `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`grande variedade de padrões`}),` para personalizar o formato de data e hora. No entanto, nem todos estão disponíveis pela API Intl do ECMA402. Por isso, nosso parser aceita apenas os seguintes padrões:`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Símbolo`}),n.jsx(r.th,{children:`Significado`}),n.jsx(r.th,{children:`Observações`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`Indicador de era`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`Ano`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`Mês do ano`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`Mês do ano isolado`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`Dia do mês`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`Dia da semana`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`Dia da semana local`}),n.jsxs(r.td,{children:[`Sem suporte a `,n.jsx(r.code,{children:`e..eee`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`Dia da semana local isolado`}),n.jsxs(r.td,{children:[`Sem suporte a `,n.jsx(r.code,{children:`c..ccc`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`Marcador de AM/PM`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`Hora [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`Hora [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`Hora [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`Hora [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`Minuto`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`Segundo`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`Fuso horário`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsxs(r.p,{children:[`Com a opção de análise `,n.jsx(r.code,{children:`locale`}),`, `,n.jsx(r.code,{children:`j`}),` usa o ciclo horário preferencial da localidade. As opções explícitas de `,n.jsx(r.code,{children:`hourCycle`}),` e as extensões `,n.jsx(r.code,{children:`u-hc`}),` têm prioridade. O parser aceita tanto `,n.jsx(r.code,{children:`Intl.Locale.getHourCycles()`}),` quanto a propriedade legada `,n.jsx(r.code,{children:`hourCycles`}),`.`]}),`
`,n.jsxs(r.h2,{id:`comparação-estrutural`,children:[`Comparação estrutural`,n.jsx(r.a,{className:`header-link`,href:`#comparação-estrutural`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`A função `,n.jsx(r.code,{children:`isStructurallySame`}),` de `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/manipulator.js`}),`
aceita argumentos compartilhados de data e hora, como
`,n.jsx(r.code,{children:`Resets {resetDate, date, ::EEE} at {resetDate, time, short}.`}),` As traduções podem mudar
a ordem desses formatos, mas precisam preservar as duas funções.`]}),`
`,n.jsxs(r.h2,{id:`benchmarks`,children:[`Benchmarks`,n.jsx(r.a,{className:`header-link`,href:`#benchmarks`,children:`#`})]}),`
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