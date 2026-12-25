import{n as e,t}from"./index-VwdlCgs2.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`Formata strings de mensagens ICU com marcadores de número, data, plural e seleção para criar mensagens localizadas.`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/intl-messageformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/intl-messageformat.svg?style=flat-square`,alt:`Versão no npm`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/intl-messageformat`,alt:`tamanho compactado de intl-messageformat`})]}),`
`,n.jsxs(r.h2,{id:`visão-geral`,children:[`Visão geral`,n.jsx(r.a,{className:`header-link`,href:`#visão-geral`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`objetivos`,children:[`Objetivos`,n.jsx(r.a,{className:`header-link`,href:`#objetivos`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Este pacote permite gerenciar as mensagens de texto da sua aplicação JavaScript e formatá-las como strings localizadas para quem usa a aplicação. Você pode usá-lo tanto no navegador quanto no servidor com Node.js.`}),`
`,n.jsxs(r.p,{children:[`Esta implementação se baseia na `,n.jsx(r.a,{href:`https://web.archive.org/web/20170121112743/http://wiki.ecmascript.org/doku.php?id=globalization:messageformatting`,children:`proposta Strawman`}),`, mas diverge dela em alguns pontos.`]}),`
`,n.jsx(i,{type:`info`,title:`Mudanças futuras`,children:n.jsxs(r.p,{children:[`A API `,n.jsx(r.code,{children:`IntlMessageFormat`}),` pode mudar para acompanhar o ECMA-402, mas este
pacote seguirá o `,n.jsx(r.a,{href:`http://semver.org/`,children:`semver`}),`.`]})}),`
`,n.jsxs(r.h3,{id:`como-funciona`,children:[`Como funciona`,n.jsx(r.a,{className:`header-link`,href:`#como-funciona`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`As mensagens são passadas ao construtor como uma mensagem do tipo `,n.jsx(r.code,{children:`String`}),` ou como um objeto de `,n.jsx(r.a,{href:`/docs/icu-messageformat-parser`,children:`AST pré-analisada`}),`.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` msg `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` locales`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`formats`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`opts`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`A string `,n.jsx(r.code,{children:`message`}),` é analisada e armazenada internamente em uma forma compilada e otimizada para que o método `,n.jsx(r.code,{children:`format()`}),` produza a string formatada a ser exibida ao usuário.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` output `,n.jsx(r.span,{className:`token operator`,children:`=`}),` msg`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`values`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`exemplo-de-uso-comum`,children:[`Exemplo de uso comum`,n.jsx(r.a,{className:`header-link`,href:`#exemplo-de-uso-comum`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Um exemplo muito comum é a formatação de mensagens que contêm números acompanhados de rótulos que variam conforme o plural. Com este pacote, você garante que a string seja formatada corretamente para a localidade da pessoa, por exemplo:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {You have no photos.}
      =1 {You have one photo.}
      other {You have # photos.}
    }\`,
  'en-US'
).format({numPhotos: 1000})
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {Usted no tiene fotos.}
      =1 {Usted tiene una foto.}
      other {Usted tiene # fotos.}
    }\`,
  'es-ES'
).format({numPhotos: 1000})
`})}),`
`,n.jsxs(r.h3,{id:`sintaxe-de-mensagens`,children:[`Sintaxe de mensagens`,n.jsx(r.a,{className:`header-link`,href:`#sintaxe-de-mensagens`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`A sintaxe de mensagens deste pacote não é proprietária. Trata-se de um padrão comum a várias linguagens de programação e familiar aos profissionais de tradução. Este pacote usa a `,n.jsx(r.strong,{children:n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`sintaxe de mensagens ICU`})}),` e funciona com todos os `,n.jsx(r.a,{href:`http://cldr.unicode.org/`,children:`idiomas do CLDR`}),` que têm regras de plural definidas.`]}),`
`,n.jsxs(r.h3,{id:`recursos`,children:[`Recursos`,n.jsx(r.a,{className:`header-link`,href:`#recursos`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Usa padrões do setor: `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`sintaxe de mensagens ICU`}),` e `,n.jsx(r.a,{href:`http://cldr.unicode.org/`,children:`dados de localidade do CLDR`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Aceita argumentos de mensagem `,n.jsx(r.strong,{children:`plural`}),`, `,n.jsx(r.strong,{children:`select`}),` e `,n.jsx(r.strong,{children:`selectordinal`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Formata números e datas/horas nas mensagens usando `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` e `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),`, respectivamente.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Em uma instância de `,n.jsx(r.code,{children:`IntlMessageFormat`}),`, otimiza chamadas repetidas ao método `,n.jsx(r.code,{children:`format()`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:`Permite definir estilos e opções de formato personalizados.`}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Aceita sequências de escape para os caracteres da sintaxe das mensagens. Por exemplo, `,n.jsx(r.code,{children:`"'{foo}'"`}),` produz `,n.jsx(r.code,{children:`"{foo}"`}),` na saída formatada em vez de ser interpretado como um argumento `,n.jsx(r.code,{children:`foo`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`dependência-de-versões-modernas-de-intl`,children:[`Dependência de versões modernas de `,n.jsx(r.code,{children:`Intl`}),n.jsx(r.a,{className:`header-link`,href:`#dependência-de-versões-modernas-de-intl`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este pacote pressupõe que o objeto global `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl`,children:n.jsx(r.code,{children:`Intl`})}),` exista no ambiente de execução. `,n.jsx(r.code,{children:`Intl`}),` está presente em todos os navegadores modernos e no Node (com ICU completo). Usamos os seguintes métodos de `,n.jsx(r.code,{children:`Intl`}),`:`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`Intl.NumberFormat`}),` para formatar números (polyfill disponível em `,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`@formatjs/intl-numberformat`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` para formatar datas e horas (polyfill disponível em `,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`@formatjs/intl-datetimeformat`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`Intl.PluralRules`}),` para formatar plurais e ordinais (polyfill disponível em `,n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`@formatjs/intl-pluralrules`}),`)`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`carregamento-do-intl-messageformat-no-navegador`,children:[`Carregamento do Intl MessageFormat no navegador`,n.jsx(r.a,{className:`header-link`,href:`#carregamento-do-intl-messageformat-no-navegador`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`intl-messageformat/intl-messageformat.iife.js`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`O script define o objeto global `,n.jsx(r.code,{children:`IntlMessageFormat`}),`, que contém as exportações do pacote, por isso o construtor é `,n.jsx(r.code,{children:`IntlMessageFormat.IntlMessageFormat`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`,children:n.jsx(r.span,{className:`token language-javascript`,children:`
`})})]}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`IntlMessageFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`    `,n.jsx(r.span,{className:`token string`,children:`'Hello {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`    `,n.jsx(r.span,{className:`token string`,children:`'en-US'`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token console class-name`,children:`console`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`log`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`name`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Ada'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token script`,children:n.jsx(r.span,{className:`token language-javascript`})}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`carregamento-do-intl-messageformat-no-nodejs`,children:[`Carregamento do Intl MessageFormat no Node.js`,n.jsx(r.a,{className:`header-link`,href:`#carregamento-do-intl-messageformat-no-nodejs`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]})})}),`
`,n.jsx(r.p,{children:n.jsxs(r.strong,{children:[`OBSERVAÇÃO: seu Node precisa incluir o `,n.jsx(r.a,{href:`https://nodejs.org/api/intl.html`,children:`ICU completo`})]})}),`
`,n.jsxs(r.h2,{id:`api-pública`,children:[`API pública`,n.jsx(r.a,{className:`header-link`,href:`#api-pública`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`construtor-intlmessageformat`,children:[`Construtor `,n.jsx(r.code,{children:`IntlMessageFormat`}),n.jsx(r.a,{className:`header-link`,href:`#construtor-intlmessageformat`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Para criar uma mensagem a ser formatada, use o construtor `,n.jsx(r.code,{children:`IntlMessageFormat`}),`. O construtor recebe quatro parâmetros:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`message: string | AST`})}),` - Mensagem em forma de string (ou AST pré-analisada) que funciona como padrão de formatação.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`locales: string | string[]`})}),` - Uma string com uma tag de idioma BCP 47 ou um array dessas strings. Se você não informar uma localidade, será usada a localidade padrão. Quando você fornece um array de localidades, cada item e suas localidades ancestrais são verificados e retorna-se a primeira localidade com dados registrados. `,n.jsxs(r.strong,{children:[`Consulte `,n.jsx(r.a,{href:`#resolu%C3%A7%C3%A3o-de-localidade`,children:`Resolução de localidade`}),` para saber mais.`]})]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formats?: object`})}),` - Objeto opcional com opções de estilo de formatação definidas pelo usuário.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`opts?: { formatters?: Formatters, ignoreTag?: boolean }`})}),` - Configurações opcionais.`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`formatters`}),`: mapa com formatadores armazenados em cache para melhorar o desempenho.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ignoreTag`}),`: indica se as tags HTML/XML devem ser tratadas como strings literais em vez de serem analisadas como tokens de tag. Quando o valor é `,n.jsx(r.code,{children:`false`}),`, só permitimos tags simples, sem atributos.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` msg `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'My name is {name}.'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`resolução-de-localidade`,children:[`Resolução de localidade`,n.jsx(r.a,{className:`header-link`,href:`#resolução-de-localidade`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`IntlMessageFormat`}),` usa `,n.jsx(r.code,{children:`Intl.NumberFormat.supportedLocalesOf()`}),` para determinar quais dados de localidade usar com base no valor de `,n.jsx(r.code,{children:`locales`}),` passado ao construtor. Para consultar o resultado dessa resolução, chame o método `,n.jsx(r.code,{children:`resolvedOptions()`}),` do protótipo.`]}),`
`,n.jsxs(r.h3,{id:`método-resolvedoptions`,children:[`Método `,n.jsx(r.code,{children:`resolvedOptions()`}),n.jsx(r.a,{className:`header-link`,href:`#método-resolvedoptions`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este método retorna um objeto com os valores das opções resolvidas durante a criação da instância. Por enquanto, ele contém apenas a propriedade `,n.jsx(r.code,{children:`locale`}),`. Veja um exemplo:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('', 'en-us').resolvedOptions().locale
`})}),`
`,n.jsxs(r.p,{children:[`Observe que a localidade foi informada inteiramente em minúsculas, `,n.jsx(r.code,{children:`"en-us"`}),`, mas foi resolvida e normalizada para `,n.jsx(r.code,{children:`"en-US"`}),`.`]}),`
`,n.jsxs(r.h3,{id:`método-formatvalues`,children:[`Método `,n.jsx(r.code,{children:`format(values)`}),n.jsx(r.a,{className:`header-link`,href:`#método-formatvalues`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Depois de criar a mensagem, formate-a chamando o método `,n.jsx(r.code,{children:`format()`}),` da instância e passando uma coleção de `,n.jsx(r.code,{children:`values`}),`:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('My name is {name}.', 'en-US').format({name: 'Eric'})
`})}),`
`,n.jsx(i,{type:`danger`,title:`Marcadores`,children:n.jsxs(r.p,{children:[`É `,n.jsx(r.strong,{children:`obrigatório`}),` informar um valor para cada argumento do padrão de mensagem
usado para construir a instância.`]})}),`
`,n.jsxs(r.h4,{id:`suporte-a-texto-rico`,children:[`Suporte a texto rico`,n.jsx(r.a,{className:`header-link`,href:`#suporte-a-texto-rico`,children:`#`})]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('hello <b>world</b>', 'en').format({
  b: chunks => <strong>{chunks}</strong>,
})
`})}),`
`,n.jsxs(r.p,{children:[`Aceitamos tags XML incorporadas à mensagem, por exemplo, `,n.jsx(r.code,{children:`this is a <b>strong</b> tag`}),`. O objetivo não é oferecer um mecanismo completo para incorporar HTML, mas marcar trechos específicos do texto para dar mais contexto à tradução. Portanto, aplicam-se as seguintes restrições:`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Todos os atributos da tag HTML também são ignorados.`}),`
`,n.jsxs(r.li,{children:[`Não há suporte a tags de fechamento automático, que são tratadas como strings literais. Use um marcador ICU comum, como `,n.jsx(r.code,{children:`{placeholder}`}),`.`]}),`
`,n.jsx(r.li,{children:`Todas as tags especificadas precisam ter valores correspondentes. A ausência de um valor gera um erro, por exemplo:`}),`
`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`function () {
  try {
    return new IntlMessageFormat('a <foo>strong</foo>').format()
  } catch (e) {
    return String(e)
  }
}
`})}),`
`,n.jsxs(r.ol,{start:`4`,children:[`
`,n.jsx(r.li,{children:`Assim como em outras construções do ICU, use o apóstrofo para aplicar escape às tags XML/HTML. Veja como:`}),`
`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("I '<'3 cats").format()
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>'").format()
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>' with '<a>'{placeholder}'</a>'").format(
  {placeholder: 'some word'}
)
`})}),`
`,n.jsxs(r.ol,{start:`5`,children:[`
`,n.jsx(r.li,{children:`A incorporação de tags HTML válidas ainda é uma questão em aberto, já que não implementamos toda a especificação de HTML/XHTML/XML.`}),`
`]}),`
`,n.jsxs(r.h3,{id:`método-getast`,children:[`Método `,n.jsx(r.code,{children:`getAst`}),n.jsx(r.a,{className:`header-link`,href:`#método-getast`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Retorna a AST subjacente à mensagem compilada.`}),`
`,n.jsxs(r.h3,{id:`esqueletos-de-data-hora-e-número`,children:[`Esqueletos de data, hora e número`,n.jsx(r.a,{className:`header-link`,href:`#esqueletos-de-data-hora-e-número`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Para personalizar ainda mais os formatos, aceitamos o esqueleto de números do ICU e um subconjunto do esqueleto de data e hora.`}),`
`,n.jsxs(r.h4,{id:`esqueleto-de-números`,children:[`Esqueleto de números`,n.jsx(r.a,{className:`header-link`,href:`#esqueleto-de-números`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Exemplo:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  'The price is: {price, number, ::currency/EUR}',
  'en-GB'
).format({price: 100})
`})}),`
`,n.jsxs(r.p,{children:[`Consulte `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`a lista completa de opções e a sintaxe`})]}),`
`,n.jsxs(r.h4,{id:`esqueleto-de-data-e-hora`,children:[`Esqueleto de data e hora`,n.jsx(r.a,{className:`header-link`,href:`#esqueleto-de-data-e-hora`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O ICU oferece uma `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`grande variedade de padrões`}),` para personalizar o formato de data e hora. No entanto, nem todos estão disponíveis pela API Intl do ECMA402. Por isso, nosso parser aceita apenas os seguintes padrões:`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Símbolo`}),n.jsx(r.th,{children:`Significado`}),n.jsx(r.th,{children:`Observações`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`Indicador de era`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`Ano`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`Mês do ano`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`Mês do ano isolado`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`Dia do mês`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`Dia da semana`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`Dia da semana local`}),n.jsxs(r.td,{children:[`Sem suporte a `,n.jsx(r.code,{children:`e..eee`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`Dia da semana local isolado`}),n.jsxs(r.td,{children:[`Sem suporte a `,n.jsx(r.code,{children:`c..ccc`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`Marcador de AM/PM`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`Hora [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`Hora [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`Hora [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`Hora [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`Minuto`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`Segundo`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`Fuso horário`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsx(r.p,{children:`Exemplo:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('Today is: {now, date, ::yyyyMMdd}', 'en-GB').format({
  now: new Date(),
})
`})}),`
`,n.jsxs(r.h2,{id:`uso-avançado`,children:[`Uso avançado`,n.jsx(r.a,{className:`header-link`,href:`#uso-avançado`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`como-passar-uma-ast`,children:[`Como passar uma AST`,n.jsx(r.a,{className:`header-link`,href:`#como-passar-uma-ast`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Você pode passar uma AST pré-analisada ao IntlMessageFormat desta forma:`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// is equivalent to`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Isso melhora o desempenho em casos como SSR ou plataformas com suporte a pré-carregamento ou pré-compilação, pois é possível armazenar a `,n.jsx(r.code,{children:`AST`}),` em cache.`]}),`
`,n.jsxs(r.p,{children:[`Se todas as mensagens forem ASTs, crie um alias de `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser`}),` que aponte para `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),` para excluir o parser. Consulte a `,n.jsx(r.a,{href:`/docs/guides/advanced-usage#react-intl-sem-parser`,children:`configuração do bundler`}),`.`]}),`
`,n.jsxs(r.h3,{id:`formatadores`,children:[`Formatadores`,n.jsx(r.a,{className:`header-link`,href:`#formatadores`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Em mensagens complexas, inicializar os construtores de `,n.jsx(r.code,{children:`Intl.*`}),` pode ter um custo alto. Por isso, permitimos que você passe `,n.jsx(r.code,{children:`formatters`}),` para fornecer instâncias desses objetos `,n.jsx(r.code,{children:`Intl`}),` armazenadas em cache. Combinar essa opção com o `,n.jsx(r.a,{href:`#como-passar-uma-ast`,children:`uso de uma AST`}),` e `,n.jsx(r.code,{children:`fast-memoize`}),` pode tornar a execução 30 vezes mais rápida, segundo o benchmark a seguir.`]}),`
`,n.jsx(r.p,{children:`Por exemplo:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatters `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getNumberFormat`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`NumberFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getDateTimeFormat`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getPluralRules`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`PluralRules`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello {number, number}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token keyword`,children:`undefined`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  formatters`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:"// prints out `hello, 3`"}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`benchmark`,children:[`Benchmark`,n.jsx(r.a,{className:`header-link`,href:`#benchmark`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`format_cached_complex_msg x 153,868 ops/sec ±1.13% (85 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`format_cached_string_msg x 21,661,621 ops/sec ±4.06% (84 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_complex_msg_preparsed x 719,056 ops/sec ±2.83% (78 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_complex_msg x 12,844 ops/sec ±1.97% (85 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_string_msg x 409,770 ops/sec ±2.57% (79 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex msg format x 12,065 ops/sec ±1.66% (81 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex msg w/ formatters format x 11,649 ops/sec ±2.05% (78 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex preparsed msg w/ formatters format x 597,153 ops/sec ±1.46% (90 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex preparsed msg w/ new formatters format x 684,263 ops/sec ±1.37% (89 runs sampled)
`})]})}),`
`,n.jsxs(r.h2,{id:`contratos-de-argumentos-tipados`,children:[`Contratos de argumentos tipados`,n.jsx(r.a,{className:`header-link`,href:`#contratos-de-argumentos-tipados`,children:`#`})]}),`
`,n.jsx(r.p,{children:`As APIs tipadas exigem TypeScript 5.4 ou posterior.`}),`
`,n.jsxs(r.p,{children:[`Passe um contrato de argumentos como parâmetro de tipo genérico da classe para verificar
`,n.jsx(r.code,{children:`format`}),` e `,n.jsx(r.code,{children:`formatToParts`}),`. Se você omitir esse parâmetro, a API manterá o comportamento
permissivo atual: o TypeScript não deduz os argumentos obrigatórios nem seus tipos a
partir do literal da mensagem. Valores ausentes ainda podem causar erros de formatação
em tempo de execução.`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` bigint`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} other {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'en'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// OK`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'two'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// TypeScript error`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`formatToParts`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// TypeScript error: missing count`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`O contrato funciona tanto com strings de mensagens quanto com ASTs já analisadas. A
regra opcional `,n.jsx(r.a,{href:`/docs/tooling/linter#enforce-message-types`,children:n.jsx(r.code,{children:`formatjs/enforce-message-types`})}),`
usa o parser ICU para gerar e atualizar o parâmetro de tipo genérico das strings
estáticas. O próprio TypeScript não verifica se um contrato escrito à mão corresponde à
mensagem.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`MessageValue`}),` descreve um argumento sem formatação. `,n.jsx(r.code,{children:`MessageTag`}),` descreve um callback
de texto rico. Para objetos ricos, informe o tipo de saída a `,n.jsx(r.code,{children:`format<T>`}),` ou
`,n.jsx(r.code,{children:`formatToParts<T>`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageTag`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` rich `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`b`,n.jsx(r.span,{className:`token operator`,children:`:`}),` MessageTag`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'<b>Hello</b>'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` result `,n.jsx(r.span,{className:`token operator`,children:`=`}),` rich`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`format`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`unknown`}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function-variable function`,children:`b`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Esses contratos também servem de base para os descritores tipados de `,n.jsx(r.code,{children:`@formatjs/intl`}),` e
do React Intl. As integrações com frameworks fornecem seus próprios tipos de valores
ricos. O contrato compartilhado não depende do React nem de descritores de mensagem.`]}),`
`,n.jsxs(r.p,{children:[`Ao contrário dos métodos dos frameworks, esta classe recebe `,n.jsx(r.code,{children:`Values`}),` em
`,n.jsx(r.code,{children:`IntlMessageFormat<Values>`}),` e o tipo de saída rica em `,n.jsx(r.code,{children:`format<RichOutput>`}),` ou
`,n.jsx(r.code,{children:`formatToParts<RichOutput>`}),`. Consulte os guias do
`,n.jsx(r.a,{href:`/docs/intl#argumentos-de-mensagem-tipados`,children:`núcleo Intl`}),` e do
`,n.jsx(r.a,{href:`/docs/react-intl/api#argumentos-de-mensagem-tipados`,children:`React Intl`}),` para saber mais sobre
`,n.jsx(r.code,{children:`formatMessage<Values, RichOutput>`}),` e `,n.jsx(r.code,{children:`$t<Values, RichOutput>`}),`.`]}),`
`,n.jsxs(r.p,{children:[`As propriedades do contrato podem ser opcionais, por exemplo, `,n.jsx(r.code,{children:`{count?: number}`}),` ou
`,n.jsx(r.code,{children:`{b?: MessageTag}`}),`. Os tipos são verificados quando as propriedades são fornecidas. Se
todas forem opcionais, você pode omitir o argumento de valores. Os requisitos do ICU em
tempo de execução continuam valendo.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};