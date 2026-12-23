import{n as e,t}from"./index-CAI406yJ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Analisa `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`strings de mensagens ICU`}),` e gera uma AST em JavaScript.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.com/package/@formatjs/icu-messageformat-parser`,children:(0,n.jsx)(r.img,{src:`https://badgen.net/npm/v/@formatjs/icu-messageformat-parser`,alt:`Versão no npm`})}),`
`,(0,n.jsx)(r.a,{href:`https://bundlephobia.com/result?p=@formatjs/icu-messageformat-parser`,children:(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/icu-messageformat-parser`,alt:`tamanho`})})]}),`
`,(0,n.jsxs)(r.h2,{id:`visão-geral`,children:[`Visão geral`,(0,n.jsx)(r.a,{className:`header-link`,href:`#visão-geral`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Este pacote implementa um parser em JavaScript que analisa `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`strings de mensagens ICU`}),`, um padrão do setor usado na internacionalização, e gera uma AST. Um compilador como `,(0,n.jsx)(r.a,{href:`/docs/intl-messageformat`,children:(0,n.jsx)(r.code,{children:`intl-messageformat`})}),` pode então usar essa AST para produzir strings localizadas e formatadas para exibição aos usuários.`]}),`
`,(0,n.jsx)(r.p,{children:`Na inicialização, o parser detecta o suporte a escapes de propriedades Unicode e, se ele
não estiver disponível, usa intervalos de caracteres gerados. Não é preciso usar
polyfills de expressões regulares para analisar identificadores.`}),`
`,(0,n.jsxs)(r.p,{children:[`As tags de texto rico e os argumentos ICU funcionam em páginas do ASP.NET ScriptManager
em que o MicrosoftAjax sobrescreve `,(0,n.jsx)(r.code,{children:`String.prototype.startsWith`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`uso`,children:[`Uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` ast `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`this is {count, plural,
`})]})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token template-string`,children:(0,n.jsx)(r.span,{className:`token string`,children:`  one{# dog}
`})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token template-string`,children:(0,n.jsx)(r.span,{className:`token string`,children:`  other{# dogs}
`})})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token string`,children:`}`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`preservação-de-escapes`,children:[`Preservação de escapes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#preservação-de-escapes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Use `,(0,n.jsx)(r.code,{children:`captureEscapes: true`}),` ao analisar mensagens que serão impressas ou transformadas.
Os nós literais mantêm o `,(0,n.jsx)(r.code,{children:`value`}),` decodificado e recebem uma string `,(0,n.jsx)(r.code,{children:`rawValue`}),` com a
grafia original em ICU:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`parse`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`printAST`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/printer.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"a''''{name}"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` ast `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`captureEscapes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`printAST`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`ast`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "a''''{name}"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`A serialização em JSON preserva `,(0,n.jsx)(r.code,{children:`rawValue`}),`. A formatação continua usando o valor
decodificado. Antes de reutilizar `,(0,n.jsx)(r.code,{children:`rawValue`}),`, o gerador de texto o valida em relação ao
valor e ao contexto atuais. Se a grafia estiver desatualizada ou inadequada, o gerador
aplica o escape novamente. Mover literais para outro contexto pode exigir outra forma de
usar aspas. A ordem dos seletores e a formatação dos argumentos continuam normalizadas.
Sem `,(0,n.jsx)(r.code,{children:`rawValue`}),`, o gerador emite escapes canônicos equivalentes em vez de preservar a
grafia original.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Por padrão, a captura fica desativada para manter compactas as ASTs usadas em tempo de
execução. O plugin Babel, o transformador de TypeScript, o unplugin e a CLI em Rust
ativam a captura ao remover o aninhamento de mensagens. Em Rust, use
`,(0,n.jsx)(r.code,{children:`ParserOptions { capture_escapes: true, ..Default::default() }`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`A elevação de seletores preserva o escopo de `,(0,n.jsx)(r.code,{children:`#`}),` no plural e os deslocamentos. Quando
mover um `,(0,n.jsx)(r.code,{children:`#`}),` ajustado por um deslocamento mudaria seu significado, a remoção do
aninhamento mantém esse trecho da mensagem no escopo de plural original.`]}),`
`,(0,n.jsxs)(r.h3,{id:`exemplo`,children:[`Exemplo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#exemplo`,children:`#`})]}),`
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
`,(0,n.jsxs)(r.h2,{id:`esqueleto-de-data-e-hora-compatível`,children:[`Esqueleto de data e hora compatível`,(0,n.jsx)(r.a,{className:`header-link`,href:`#esqueleto-de-data-e-hora-compatível`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`O ICU oferece uma `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`grande variedade de padrões`}),` para personalizar o formato de data e hora. No entanto, nem todos estão disponíveis pela API Intl do ECMA402. Por isso, nosso parser aceita apenas os seguintes padrões:`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Símbolo`}),(0,n.jsx)(r.th,{children:`Significado`}),(0,n.jsx)(r.th,{children:`Observações`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`G`}),(0,n.jsx)(r.td,{children:`Indicador de era`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`y`}),(0,n.jsx)(r.td,{children:`Ano`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`M`}),(0,n.jsx)(r.td,{children:`Mês do ano`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`L`}),(0,n.jsx)(r.td,{children:`Mês do ano isolado`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`d`}),(0,n.jsx)(r.td,{children:`Dia do mês`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`E`}),(0,n.jsx)(r.td,{children:`Dia da semana`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`e`}),(0,n.jsx)(r.td,{children:`Dia da semana local`}),(0,n.jsxs)(r.td,{children:[`Sem suporte a `,(0,n.jsx)(r.code,{children:`e..eee`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`c`}),(0,n.jsx)(r.td,{children:`Dia da semana local isolado`}),(0,n.jsxs)(r.td,{children:[`Sem suporte a `,(0,n.jsx)(r.code,{children:`c..ccc`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`a`}),(0,n.jsx)(r.td,{children:`Marcador de AM/PM`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`h`}),(0,n.jsx)(r.td,{children:`Hora [1-12]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`H`}),(0,n.jsx)(r.td,{children:`Hora [0-23]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`K`}),(0,n.jsx)(r.td,{children:`Hora [0-11]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`k`}),(0,n.jsx)(r.td,{children:`Hora [1-24]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`m`}),(0,n.jsx)(r.td,{children:`Minuto`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`s`}),(0,n.jsx)(r.td,{children:`Segundo`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`z`}),(0,n.jsx)(r.td,{children:`Fuso horário`}),(0,n.jsx)(r.td,{})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Com a opção de análise `,(0,n.jsx)(r.code,{children:`locale`}),`, `,(0,n.jsx)(r.code,{children:`j`}),` usa o ciclo horário preferencial da localidade. As opções explícitas de `,(0,n.jsx)(r.code,{children:`hourCycle`}),` e as extensões `,(0,n.jsx)(r.code,{children:`u-hc`}),` têm prioridade. O parser aceita tanto `,(0,n.jsx)(r.code,{children:`Intl.Locale.getHourCycles()`}),` quanto a propriedade legada `,(0,n.jsx)(r.code,{children:`hourCycles`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`comparação-estrutural`,children:[`Comparação estrutural`,(0,n.jsx)(r.a,{className:`header-link`,href:`#comparação-estrutural`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`A função `,(0,n.jsx)(r.code,{children:`isStructurallySame`}),` de `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser/manipulator.js`}),`
aceita argumentos compartilhados de data e hora, como
`,(0,n.jsx)(r.code,{children:`Resets {resetDate, date, ::EEE} at {resetDate, time, short}.`}),` As traduções podem mudar
a ordem desses formatos, mas precisam preservar as duas funções.`]}),`
`,(0,n.jsxs)(r.h2,{id:`benchmarks`,children:[`Benchmarks`,(0,n.jsx)(r.a,{className:`header-link`,href:`#benchmarks`,children:`#`})]}),`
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