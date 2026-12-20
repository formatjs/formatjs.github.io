import{n as e,t}from"./index-awfBsjAX.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||a(`Admonition`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`Formata strings de mensagens ICU com marcadores de número, data, plural e seleção para criar mensagens localizadas.`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/intl-messageformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/intl-messageformat.svg?style=flat-square`,alt:`Versão no npm`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/intl-messageformat`,alt:`tamanho compactado de intl-messageformat`})]}),`
`,(0,n.jsxs)(r.h2,{id:`visão-geral`,children:[`Visão geral`,(0,n.jsx)(r.a,{className:`header-link`,href:`#visão-geral`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`objetivos`,children:[`Objetivos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#objetivos`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Este pacote permite gerenciar as mensagens de texto da sua aplicação JavaScript e formatá-las como strings localizadas para quem usa a aplicação. Você pode usá-lo tanto no navegador quanto no servidor com Node.js.`}),`
`,(0,n.jsxs)(r.p,{children:[`Esta implementação se baseia na `,(0,n.jsx)(r.a,{href:`https://web.archive.org/web/20170121112743/http://wiki.ecmascript.org/doku.php?id=globalization:messageformatting`,children:`proposta Strawman`}),`, mas diverge dela em alguns pontos.`]}),`
`,(0,n.jsx)(i,{type:`info`,title:`Mudanças futuras`,children:(0,n.jsxs)(r.p,{children:[`A API `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` pode mudar para acompanhar o ECMA-402, mas este
pacote seguirá o `,(0,n.jsx)(r.a,{href:`http://semver.org/`,children:`semver`}),`.`]})}),`
`,(0,n.jsxs)(r.h3,{id:`como-funciona`,children:[`Como funciona`,(0,n.jsx)(r.a,{className:`header-link`,href:`#como-funciona`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`As mensagens são passadas ao construtor como uma mensagem do tipo `,(0,n.jsx)(r.code,{children:`String`}),` ou como um objeto de `,(0,n.jsx)(r.a,{href:`/docs/icu-messageformat-parser`,children:`AST pré-analisada`}),`.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` msg `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` locales`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`formats`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`A string `,(0,n.jsx)(r.code,{children:`message`}),` é analisada e armazenada internamente em uma forma compilada e otimizada para que o método `,(0,n.jsx)(r.code,{children:`format()`}),` produza a string formatada a ser exibida ao usuário.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` output `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` msg`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`values`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`exemplo-de-uso-comum`,children:[`Exemplo de uso comum`,(0,n.jsx)(r.a,{className:`header-link`,href:`#exemplo-de-uso-comum`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Um exemplo muito comum é a formatação de mensagens que contêm números acompanhados de rótulos que variam conforme o plural. Com este pacote, você garante que a string seja formatada corretamente para a localidade da pessoa, por exemplo:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {You have no photos.}
      =1 {You have one photo.}
      other {You have # photos.}
    }\`,
  'en-US'
).format({numPhotos: 1000})
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {Usted no tiene fotos.}
      =1 {Usted tiene una foto.}
      other {Usted tiene # fotos.}
    }\`,
  'es-ES'
).format({numPhotos: 1000})
`})}),`
`,(0,n.jsxs)(r.h3,{id:`sintaxe-de-mensagens`,children:[`Sintaxe de mensagens`,(0,n.jsx)(r.a,{className:`header-link`,href:`#sintaxe-de-mensagens`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`A sintaxe de mensagens deste pacote não é proprietária. Trata-se de um padrão comum a várias linguagens de programação e familiar aos profissionais de tradução. Este pacote usa a `,(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`sintaxe de mensagens ICU`})}),` e funciona com todos os `,(0,n.jsx)(r.a,{href:`http://cldr.unicode.org/`,children:`idiomas do CLDR`}),` que têm regras de plural definidas.`]}),`
`,(0,n.jsxs)(r.h3,{id:`recursos`,children:[`Recursos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#recursos`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Usa padrões do setor: `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`sintaxe de mensagens ICU`}),` e `,(0,n.jsx)(r.a,{href:`http://cldr.unicode.org/`,children:`dados de localidade do CLDR`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Aceita argumentos de mensagem `,(0,n.jsx)(r.strong,{children:`plural`}),`, `,(0,n.jsx)(r.strong,{children:`select`}),` e `,(0,n.jsx)(r.strong,{children:`selectordinal`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Formata números e datas/horas nas mensagens usando `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` e `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),`, respectivamente.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Em uma instância de `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),`, otimiza chamadas repetidas ao método `,(0,n.jsx)(r.code,{children:`format()`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:`Permite definir estilos e opções de formato personalizados.`}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Aceita sequências de escape para os caracteres da sintaxe das mensagens. Por exemplo, `,(0,n.jsx)(r.code,{children:`"'{foo}'"`}),` produz `,(0,n.jsx)(r.code,{children:`"{foo}"`}),` na saída formatada em vez de ser interpretado como um argumento `,(0,n.jsx)(r.code,{children:`foo`}),`.`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`uso`,children:[`Uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`dependência-de-versões-modernas-de-intl`,children:[`Dependência de versões modernas de `,(0,n.jsx)(r.code,{children:`Intl`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#dependência-de-versões-modernas-de-intl`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Este pacote pressupõe que o objeto global `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl`,children:(0,n.jsx)(r.code,{children:`Intl`})}),` exista no ambiente de execução. `,(0,n.jsx)(r.code,{children:`Intl`}),` está presente em todos os navegadores modernos e no Node (com ICU completo). Usamos os seguintes métodos de `,(0,n.jsx)(r.code,{children:`Intl`}),`:`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),` para formatar números (polyfill disponível em `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`@formatjs/intl-numberformat`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` para formatar datas e horas (polyfill disponível em `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`@formatjs/intl-datetimeformat`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.PluralRules`}),` para formatar plurais e ordinais (polyfill disponível em `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`@formatjs/intl-pluralrules`}),`)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`carregamento-do-intl-messageformat-no-navegador`,children:[`Carregamento do Intl MessageFormat no navegador`,(0,n.jsx)(r.a,{className:`header-link`,href:`#carregamento-do-intl-messageformat-no-navegador`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsx)(r.code,{className:`language-html code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`intl-messageformat/intl-messageformat.iife.js`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`O script define o objeto global `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),`, que contém as exportações do pacote, por isso o construtor é `,(0,n.jsx)(r.code,{children:`IntlMessageFormat.IntlMessageFormat`}),`:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsx)(r.span,{className:`token language-javascript`,children:`
`})})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`IntlMessageFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`    `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`    `,(0,n.jsx)(r.span,{className:`token string`,children:`'en-US'`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token console class-name`,children:`console`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`log`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`name`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Ada'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsx)(r.span,{className:`token language-javascript`})}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`carregamento-do-intl-messageformat-no-nodejs`,children:[`Carregamento do Intl MessageFormat no Node.js`,(0,n.jsx)(r.a,{className:`header-link`,href:`#carregamento-do-intl-messageformat-no-nodejs`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]})})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsxs)(r.strong,{children:[`OBSERVAÇÃO: seu Node precisa incluir o `,(0,n.jsx)(r.a,{href:`https://nodejs.org/api/intl.html`,children:`ICU completo`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`api-pública`,children:[`API pública`,(0,n.jsx)(r.a,{className:`header-link`,href:`#api-pública`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`construtor-intlmessageformat`,children:[`Construtor `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#construtor-intlmessageformat`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Para criar uma mensagem a ser formatada, use o construtor `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),`. O construtor recebe quatro parâmetros:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`message: string | AST`})}),` - Mensagem em forma de string (ou AST pré-analisada) que funciona como padrão de formatação.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`locales: string | string[]`})}),` - Uma string com uma tag de idioma BCP 47 ou um array dessas strings. Se você não informar uma localidade, será usada a localidade padrão. Quando você fornece um array de localidades, cada item e suas localidades ancestrais são verificados e retorna-se a primeira localidade com dados registrados. `,(0,n.jsxs)(r.strong,{children:[`Consulte `,(0,n.jsx)(r.a,{href:`#resolu%C3%A7%C3%A3o-de-localidade`,children:`Resolução de localidade`}),` para saber mais.`]})]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formats?: object`})}),` - Objeto opcional com opções de estilo de formatação definidas pelo usuário.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`opts?: { formatters?: Formatters, ignoreTag?: boolean }`})}),` - Configurações opcionais.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`formatters`}),`: mapa com formatadores armazenados em cache para melhorar o desempenho.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ignoreTag`}),`: indica se as tags HTML/XML devem ser tratadas como strings literais em vez de serem analisadas como tokens de tag. Quando o valor é `,(0,n.jsx)(r.code,{children:`false`}),`, só permitimos tags simples, sem atributos.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` msg `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'My name is {name}.'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en-US'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`resolução-de-localidade`,children:[`Resolução de localidade`,(0,n.jsx)(r.a,{className:`header-link`,href:`#resolução-de-localidade`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` usa `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.supportedLocalesOf()`}),` para determinar quais dados de localidade usar com base no valor de `,(0,n.jsx)(r.code,{children:`locales`}),` passado ao construtor. Para consultar o resultado dessa resolução, chame o método `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` do protótipo.`]}),`
`,(0,n.jsxs)(r.h3,{id:`método-resolvedoptions`,children:[`Método `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#método-resolvedoptions`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Este método retorna um objeto com os valores das opções resolvidas durante a criação da instância. Por enquanto, ele contém apenas a propriedade `,(0,n.jsx)(r.code,{children:`locale`}),`. Veja um exemplo:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('', 'en-us').resolvedOptions().locale
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Observe que a localidade foi informada inteiramente em minúsculas, `,(0,n.jsx)(r.code,{children:`"en-us"`}),`, mas foi resolvida e normalizada para `,(0,n.jsx)(r.code,{children:`"en-US"`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`método-formatvalues`,children:[`Método `,(0,n.jsx)(r.code,{children:`format(values)`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#método-formatvalues`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Depois de criar a mensagem, formate-a chamando o método `,(0,n.jsx)(r.code,{children:`format()`}),` da instância e passando uma coleção de `,(0,n.jsx)(r.code,{children:`values`}),`:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('My name is {name}.', 'en-US').format({name: 'Eric'})
`})}),`
`,(0,n.jsx)(i,{type:`danger`,title:`Marcadores`,children:(0,n.jsxs)(r.p,{children:[`É `,(0,n.jsx)(r.strong,{children:`obrigatório`}),` informar um valor para cada argumento do padrão de mensagem
usado para construir a instância.`]})}),`
`,(0,n.jsxs)(r.h4,{id:`suporte-a-texto-rico`,children:[`Suporte a texto rico`,(0,n.jsx)(r.a,{className:`header-link`,href:`#suporte-a-texto-rico`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('hello <b>world</b>', 'en').format({
  b: chunks => <strong>{chunks}</strong>,
})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Aceitamos tags XML incorporadas à mensagem, por exemplo, `,(0,n.jsx)(r.code,{children:`this is a <b>strong</b> tag`}),`. O objetivo não é oferecer um mecanismo completo para incorporar HTML, mas marcar trechos específicos do texto para dar mais contexto à tradução. Portanto, aplicam-se as seguintes restrições:`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Todos os atributos da tag HTML também são ignorados.`}),`
`,(0,n.jsxs)(r.li,{children:[`Não há suporte a tags de fechamento automático, que são tratadas como strings literais. Use um marcador ICU comum, como `,(0,n.jsx)(r.code,{children:`{placeholder}`}),`.`]}),`
`,(0,n.jsx)(r.li,{children:`Todas as tags especificadas precisam ter valores correspondentes. A ausência de um valor gera um erro, por exemplo:`}),`
`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`function () {
  try {
    return new IntlMessageFormat('a <foo>strong</foo>').format()
  } catch (e) {
    return String(e)
  }
}
`})}),`
`,(0,n.jsxs)(r.ol,{start:`4`,children:[`
`,(0,n.jsx)(r.li,{children:`Assim como em outras construções do ICU, use o apóstrofo para aplicar escape às tags XML/HTML. Veja como:`}),`
`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("I '<'3 cats").format()
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>'").format()
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>' with '<a>'{placeholder}'</a>'").format(
  {placeholder: 'some word'}
)
`})}),`
`,(0,n.jsxs)(r.ol,{start:`5`,children:[`
`,(0,n.jsx)(r.li,{children:`A incorporação de tags HTML válidas ainda é uma questão em aberto, já que não implementamos toda a especificação de HTML/XHTML/XML.`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`método-getast`,children:[`Método `,(0,n.jsx)(r.code,{children:`getAst`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#método-getast`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Retorna a AST subjacente à mensagem compilada.`}),`
`,(0,n.jsxs)(r.h3,{id:`esqueletos-de-data-hora-e-número`,children:[`Esqueletos de data, hora e número`,(0,n.jsx)(r.a,{className:`header-link`,href:`#esqueletos-de-data-hora-e-número`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Para personalizar ainda mais os formatos, aceitamos o esqueleto de números do ICU e um subconjunto do esqueleto de data e hora.`}),`
`,(0,n.jsxs)(r.h4,{id:`esqueleto-de-números`,children:[`Esqueleto de números`,(0,n.jsx)(r.a,{className:`header-link`,href:`#esqueleto-de-números`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Exemplo:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  'The price is: {price, number, ::currency/EUR}',
  'en-GB'
).format({price: 100})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Consulte `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`a lista completa de opções e a sintaxe`})]}),`
`,(0,n.jsxs)(r.h4,{id:`esqueleto-de-data-e-hora`,children:[`Esqueleto de data e hora`,(0,n.jsx)(r.a,{className:`header-link`,href:`#esqueleto-de-data-e-hora`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`O ICU oferece uma `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`grande variedade de padrões`}),` para personalizar o formato de data e hora. No entanto, nem todos estão disponíveis pela API Intl do ECMA402. Por isso, nosso parser aceita apenas os seguintes padrões:`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Símbolo`}),(0,n.jsx)(r.th,{children:`Significado`}),(0,n.jsx)(r.th,{children:`Observações`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`G`}),(0,n.jsx)(r.td,{children:`Indicador de era`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`y`}),(0,n.jsx)(r.td,{children:`Ano`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`M`}),(0,n.jsx)(r.td,{children:`Mês do ano`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`L`}),(0,n.jsx)(r.td,{children:`Mês do ano isolado`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`d`}),(0,n.jsx)(r.td,{children:`Dia do mês`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`E`}),(0,n.jsx)(r.td,{children:`Dia da semana`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`e`}),(0,n.jsx)(r.td,{children:`Dia da semana local`}),(0,n.jsxs)(r.td,{children:[`Sem suporte a `,(0,n.jsx)(r.code,{children:`e..eee`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`c`}),(0,n.jsx)(r.td,{children:`Dia da semana local isolado`}),(0,n.jsxs)(r.td,{children:[`Sem suporte a `,(0,n.jsx)(r.code,{children:`c..ccc`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`a`}),(0,n.jsx)(r.td,{children:`Marcador de AM/PM`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`h`}),(0,n.jsx)(r.td,{children:`Hora [1-12]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`H`}),(0,n.jsx)(r.td,{children:`Hora [0-23]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`K`}),(0,n.jsx)(r.td,{children:`Hora [0-11]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`k`}),(0,n.jsx)(r.td,{children:`Hora [1-24]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`m`}),(0,n.jsx)(r.td,{children:`Minuto`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`s`}),(0,n.jsx)(r.td,{children:`Segundo`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`z`}),(0,n.jsx)(r.td,{children:`Fuso horário`}),(0,n.jsx)(r.td,{})]})]})]}),`
`,(0,n.jsx)(r.p,{children:`Exemplo:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('Today is: {now, date, ::yyyyMMdd}', 'en-GB').format({
  now: new Date(),
})
`})}),`
`,(0,n.jsxs)(r.h2,{id:`uso-avançado`,children:[`Uso avançado`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso-avançado`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`como-passar-uma-ast`,children:[`Como passar uma AST`,(0,n.jsx)(r.a,{className:`header-link`,href:`#como-passar-uma-ast`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Você pode passar uma AST pré-analisada ao IntlMessageFormat desta forma:`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// is equivalent to`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Isso melhora o desempenho em casos como SSR ou plataformas com suporte a pré-carregamento ou pré-compilação, pois é possível armazenar a `,(0,n.jsx)(r.code,{children:`AST`}),` em cache.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Se todas as mensagens forem ASTs, crie um alias de `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser`}),` que aponte para `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),` para excluir o parser. Consulte a `,(0,n.jsx)(r.a,{href:`/docs/guides/advanced-usage#react-intl-sem-parser`,children:`configuração do bundler`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`formatadores`,children:[`Formatadores`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatadores`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Em mensagens complexas, inicializar os construtores de `,(0,n.jsx)(r.code,{children:`Intl.*`}),` pode ter um custo alto. Por isso, permitimos que você passe `,(0,n.jsx)(r.code,{children:`formatters`}),` para fornecer instâncias desses objetos `,(0,n.jsx)(r.code,{children:`Intl`}),` armazenadas em cache. Combinar essa opção com o `,(0,n.jsx)(r.a,{href:`#como-passar-uma-ast`,children:`uso de uma AST`}),` e `,(0,n.jsx)(r.code,{children:`fast-memoize`}),` pode tornar a execução 30 vezes mais rápida, segundo o benchmark a seguir.`]}),`
`,(0,n.jsx)(r.p,{children:`Por exemplo:`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatters `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getNumberFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getDateTimeFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getPluralRules`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`PluralRules`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello {number, number}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`undefined`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  formatters`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:"// prints out `hello, 3`"}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`benchmark`,children:[`Benchmark`,(0,n.jsx)(r.a,{className:`header-link`,href:`#benchmark`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`format_cached_complex_msg x 153,868 ops/sec ±1.13% (85 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`format_cached_string_msg x 21,661,621 ops/sec ±4.06% (84 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_complex_msg_preparsed x 719,056 ops/sec ±2.83% (78 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_complex_msg x 12,844 ops/sec ±1.97% (85 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_string_msg x 409,770 ops/sec ±2.57% (79 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex msg format x 12,065 ops/sec ±1.66% (81 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex msg w/ formatters format x 11,649 ops/sec ±2.05% (78 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex preparsed msg w/ formatters format x 597,153 ops/sec ±1.46% (90 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex preparsed msg w/ new formatters format x 684,263 ops/sec ±1.37% (89 runs sampled)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`contratos-de-argumentos-tipados`,children:[`Contratos de argumentos tipados`,(0,n.jsx)(r.a,{className:`header-link`,href:`#contratos-de-argumentos-tipados`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`As APIs tipadas exigem TypeScript 5.4 ou posterior.`}),`
`,(0,n.jsxs)(r.p,{children:[`Passe um contrato de argumentos como parâmetro de tipo genérico da classe para verificar
`,(0,n.jsx)(r.code,{children:`format`}),` e `,(0,n.jsx)(r.code,{children:`formatToParts`}),`. Se você omitir esse parâmetro, a API manterá o comportamento
permissivo atual: o TypeScript não deduz os argumentos obrigatórios nem seus tipos a
partir do literal da mensagem. Valores ausentes ainda podem causar erros de formatação
em tempo de execução.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` bigint`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, plural, one {# item} other {# items}}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// OK`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'two'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// TypeScript error`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`formatToParts`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// TypeScript error: missing count`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`O contrato funciona tanto com strings de mensagens quanto com ASTs já analisadas. A
regra opcional `,(0,n.jsx)(r.a,{href:`/docs/tooling/linter#enforce-message-types`,children:(0,n.jsx)(r.code,{children:`formatjs/enforce-message-types`})}),`
usa o parser ICU para gerar e atualizar o parâmetro de tipo genérico das strings
estáticas. O próprio TypeScript não verifica se um contrato escrito à mão corresponde à
mensagem.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`MessageValue`}),` descreve um argumento sem formatação. `,(0,n.jsx)(r.code,{children:`MessageTag`}),` descreve um callback
de texto rico. Para objetos ricos, informe o tipo de saída a `,(0,n.jsx)(r.code,{children:`format<T>`}),` ou
`,(0,n.jsx)(r.code,{children:`formatToParts<T>`}),`:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageTag`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` rich `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`b`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` MessageTag`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'<b>Hello</b>'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` result `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` rich`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`unknown`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`b`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Esses contratos também servem de base para os descritores tipados de `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` e
do React Intl. As integrações com frameworks fornecem seus próprios tipos de valores
ricos. O contrato compartilhado não depende do React nem de descritores de mensagem.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Ao contrário dos métodos dos frameworks, esta classe recebe `,(0,n.jsx)(r.code,{children:`Values`}),` em
`,(0,n.jsx)(r.code,{children:`IntlMessageFormat<Values>`}),` e o tipo de saída rica em `,(0,n.jsx)(r.code,{children:`format<RichOutput>`}),` ou
`,(0,n.jsx)(r.code,{children:`formatToParts<RichOutput>`}),`. Consulte os guias do
`,(0,n.jsx)(r.a,{href:`/docs/intl#argumentos-de-mensagem-tipados`,children:`núcleo Intl`}),` e do
`,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#argumentos-de-mensagem-tipados`,children:`React Intl`}),` para saber mais sobre
`,(0,n.jsx)(r.code,{children:`formatMessage<Values, RichOutput>`}),` e `,(0,n.jsx)(r.code,{children:`$t<Values, RichOutput>`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`As propriedades do contrato podem ser opcionais, por exemplo, `,(0,n.jsx)(r.code,{children:`{count?: number}`}),` ou
`,(0,n.jsx)(r.code,{children:`{b?: MessageTag}`}),`. Os tipos são verificados quando as propriedades são fornecidas. Se
todas forem opcionais, você pode omitir o argumento de valores. Os requisitos do ICU em
tempo de execução continuam valendo.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};