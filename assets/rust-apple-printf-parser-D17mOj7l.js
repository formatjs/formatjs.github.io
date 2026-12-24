import{n as e,t}from"./index-DQ_yvHrQ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs_apple_printf_parser`}),` analisa as strings de formato do Apple Foundation usadas
por `,n.jsx(r.code,{children:`NSString`}),`, `,n.jsx(r.code,{children:`CFString`}),` e `,n.jsx(r.code,{children:`String(format:)`}),` do Swift no iOS/macOS. Não há
dependências em tempo de execução. Exige Rust 1.100 ou posterior.`]}),`
`,n.jsx(r.pre,{className:`language-toml`,children:n.jsxs(r.code,{className:`language-toml code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token table class-name`,children:`dependencies`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token key property`,children:`formatjs_apple_printf_parser`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`=`}),` `,n.jsx(r.span,{className:`token string`,children:`"0.2"`}),`
`]})]})}),`
`,n.jsx(r.pre,{className:`language-rust`,children:n.jsxs(r.code,{className:`language-rust code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`use`}),` `,n.jsxs(r.span,{className:`token namespace`,children:[`formatjs_apple_printf_parser`,n.jsx(r.span,{className:`token punctuation`,children:`::`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parse`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Element`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`let`}),` elements `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`"Hello %2$@, %1$ld %%"`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`unwrap`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`let`}),` indices`,n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Vec`}),n.jsx(r.span,{className:`token operator`,children:`<`}),`_`,n.jsx(r.span,{className:`token operator`,children:`>`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` elements`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`iter`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`filter_map`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsxs(r.span,{className:`token closure-params`,children:[n.jsx(r.span,{className:`token closure-punctuation punctuation`,children:`|`}),`element`,n.jsx(r.span,{className:`token closure-punctuation punctuation`,children:`|`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`match`}),` element `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token class-name`,children:`Element`}),n.jsx(r.span,{className:`token punctuation`,children:`::`}),n.jsx(r.span,{className:`token class-name`,children:`Specifier`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`specifier`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` specifier`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`argument`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`map`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsxs(r.span,{className:`token closure-params`,children:[n.jsx(r.span,{className:`token closure-punctuation punctuation`,children:`|`}),`argument`,n.jsx(r.span,{className:`token closure-punctuation punctuation`,children:`|`})]}),` argument`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`index`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token class-name`,children:`Element`}),n.jsx(r.span,{className:`token punctuation`,children:`::`}),n.jsx(r.span,{className:`token class-name`,children:`Literal`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`_`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token class-name`,children:`None`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`collect`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token macro property`,children:`assert_eq!`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`indices`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Literais e especificadores tomados por empréstimo mantêm seus intervalos de bytes em
UTF-8. Os especificadores expõem o texto bruto, as flags, a largura e a precisão fixas
ou dinâmicas, o comprimento, o tipo de conversão, o caractere original de conversão e o
índice resolvido do argumento de valor, contado a partir de um. O formato dinâmico
`,n.jsx(r.code,{children:`%*.*f`}),` consome primeiro a largura, depois a precisão e por fim o valor. Argumentos
posicionais permitem reordenação e reutilização. Misturar tipos de indexação, deixar
lacunas, usar índices zero ou exceder os limites produz erros estruturados. O
CoreFoundation limita os índices explícitos a 127. A função
`,n.jsx(r.code,{children:`parse_specifier(input, first_argument)`}),` analisa um token inicial de um fragmento de
catálogo, com índices comuns a partir do argumento fornecido. Ela permite lacunas
posicionais para que o catálogo que contém o fragmento as resolva.`]}),`
`,n.jsxs(r.p,{children:[`Aplicam-se os significados do Foundation: `,n.jsx(r.code,{children:`%@`}),` para objetos, `,n.jsx(r.code,{children:`%C`}),` para unidades de
código UTF-16, `,n.jsx(r.code,{children:`%S`}),` para strings UTF-16, `,n.jsx(r.code,{children:`%s`}),` para strings de bytes e `,n.jsx(r.code,{children:`%D/%U/%O`}),` como
aliases de inteiros de 32 bits. Há suporte aos comprimentos `,n.jsx(r.code,{children:`hh h l ll q j z t`}),` para
inteiros e `,n.jsx(r.code,{children:`l L`}),` para ponto flutuante. Esses significados diferem dos da libc. Os
especificadores `,n.jsx(r.code,{children:`%lc/%ls`}),` não são mapeados para UTF-16.`]}),`
`,n.jsxs(r.p,{children:[`O parser implementa um subconjunto estrito e documentado. Rejeita `,n.jsx(r.code,{children:`%n`}),`, referências
nomeadas de `,n.jsx(r.code,{children:`.stringsdict`}),` (`,n.jsx(r.code,{children:`%#@name@`}),`), anotações de privacidade dos logs, agrupamento
com apóstrofo e comprimentos em conversões de objetos, ponteiros, strings e caracteres.
Não reproduz o comportamento do Foundation de recorrer ao texto literal em conversões
malformadas. Os valores em tempo de execução, as diferenças de ABI, a decodificação de
plists e a expansão de plurais continuam sob responsabilidade de quem faz a chamada.`]}),`
`,n.jsxs(r.h2,{id:`validação-de-catálogos-de-tradução`,children:[`Validação de catálogos de tradução`,n.jsx(r.a,{className:`header-link`,href:`#validação-de-catálogos-de-tradução`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`formatjs verify `,n.jsx(r.span,{className:`token string`,children:`"Resources/**/*.xcstrings"`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`  --message-syntax apple-printf --structural-equality
`})]})}),`
`,n.jsxs(r.p,{children:[`O modo Apple aceita catálogos `,n.jsx(r.code,{children:`.xcstrings`}),`, inclusive variantes aninhadas de
dispositivo e plural e substituições nomeadas. O idioma de origem vem de
`,n.jsx(r.code,{children:`sourceLanguage`}),`. Na ausência de localização de origem, os valores de origem recorrem às
chaves das strings. Os marcadores `,n.jsx(r.code,{children:`%#@name@`}),` e `,n.jsx(r.code,{children:`%arg`}),` são resolvidos pelos metadados
`,n.jsx(r.code,{children:`argNum`}),` e `,n.jsx(r.code,{children:`formatSpecifier`}),`. As categorias de plural podem variar por localidade. As
ramificações podem omitir o valor do próprio seletor. Cada ramificação preserva os
requisitos do caso correspondente da origem ou da alternativa `,n.jsx(r.code,{children:`other`}),` da origem. Os
tipos e comprimentos dos argumentos e as funções de largura e precisão dinâmicas
permanecem consistentes. Os catálogos de origem devem identificar os tipos de todas as
posições de argumentos.`]}),`
`,n.jsxs(r.p,{children:[`Os catálogos não têm uma flag explícita de formatação. A validação deduz quais mensagens
são formatadas a partir dos especificadores de argumentos da origem ou dos metadados de
substituição. Porcentagens simples permanecem literais. Um sinal de porcentagem seguido
de um espaço é ambíguo e não basta para marcar a origem como formatada. Nem sempre é
possível deduzir a intenção de formatar em tempo de execução. Plurais ambíguos na raiz
com vários argumentos numéricos e substituições nomeadas aninhadas geram falhas
explícitas. O modo Apple também aceita recursos nativos `,n.jsx(r.code,{children:`.strings`}),`/`,n.jsx(r.code,{children:`.stringsdict`}),`, mas não
catálogos JSON planos. Consulte a `,n.jsx(r.a,{href:`/docs/tooling/cli#--message-syntax-syntax`,children:`verificação da CLI`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Referências: `,n.jsx(r.a,{href:`https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/Strings/Articles/formatSpecifiers.html`,children:`especificadores de formato da Apple`}),`,
`,n.jsx(r.a,{href:`https://developer.apple.com/library/archive/documentation/System/Conceptual/ManPages_iPhoneOS/man3/printf.3.html`,children:`gramática de printf da Apple`}),`.
Os testes derivam dessas referências e do parser do CoreFoundation. Os testes no Linux
não garantem conformidade com o ambiente de execução do Darwin.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};