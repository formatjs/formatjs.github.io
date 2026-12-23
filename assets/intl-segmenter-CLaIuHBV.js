import{n as e,t}from"./index-DVDqETjG.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Um polyfill para `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-segmenter`,children:n.jsx(r.code,{children:`Intl.Segmenter`})}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-segmenter`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-segmenter.svg?style=flat-square`,alt:`Versão no npm`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-segmenter`,alt:`tamanho`})]}),`
`,n.jsxs(r.h2,{id:`conformidade-com-a-especificação-ecma-402`,children:[`Conformidade com a especificação ECMA-402`,n.jsx(r.a,{className:`header-link`,href:`#conformidade-com-a-especificação-ecma-402`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este pacote implementa `,n.jsx(r.code,{children:`Intl.Segmenter`}),`. Consulte o `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`relatório de conformidade`}),` para conhecer a cobertura dos testes e as limitações conhecidas.`]}),`
`,n.jsxs(r.p,{children:[`As implementações em Rust e TypeScript compartilham uma matriz independente de testes
com ICU4C/ICU4J para limites em UTF-16 e classificação de palavras. O Hermes executa
ambas nos modos de código-fonte e bytecode, inclusive as verificações de `,n.jsx(r.code,{children:`containing()`}),`
e das propriedades dos registros. A segmentação por dicionário e a supressão de quebras
de frase em abreviaturas podem diferir entre as implementações.`]}),`
`,n.jsxs(r.h3,{id:`detalhes-da-especificação`,children:[`Detalhes da especificação`,n.jsx(r.a,{className:`header-link`,href:`#detalhes-da-especificação`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Proposta do TC39`}),`: `,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-segmenter`,children:`Intl.Segmenter`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Estágio`}),`: estágio 4 (finalizado)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Especificação`}),`: `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#segmenter-objects`,children:`ECMA-402 Intl.Segmenter`})]}),`
`]}),`
`,n.jsxs(r.h3,{id:`-recursos-implementados`,children:[`✅ Recursos implementados`,n.jsx(r.a,{className:`header-link`,href:`#-recursos-implementados`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`métodos-principais`,children:[`Métodos principais`,n.jsx(r.a,{className:`header-link`,href:`#métodos-principais`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`segment(string)`})}),` - Retorna um objeto iterável `,n.jsx(r.code,{children:`Segments`}),` para a string`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` - Retorna as opções resolvidas`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`supportedLocalesOf(locales)`})}),` - Retorna as localidades com suporte`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`opções-de-granularidade`,children:[`Opções de granularidade`,n.jsx(r.a,{className:`header-link`,href:`#opções-de-granularidade`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Há suporte para as 3 granularidades de segmentação:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'grapheme'`})}),` - Limites de agrupamentos de grafemas (caracteres percebidos pelo usuário)`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Trata marcas combinantes, emojis etc.`}),`
`,n.jsx(r.li,{children:`Exemplo: "👨‍👩‍👧‍👦" é um único grafema`}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'word'`})}),` - Limites de palavras com classificação em palavras ou pontuação`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Identifica palavras, espaços e pontuação`}),`
`,n.jsxs(r.li,{children:[`Fornece a propriedade `,n.jsx(r.code,{children:`isWordLike`})]}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'sentence'`})}),` - Limites de frases`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Trata abreviaturas, números e aspas`}),`
`,n.jsx(r.li,{children:`Separa frases de acordo com a localidade`}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`objeto-segments`,children:[`Objeto Segments`,n.jsx(r.a,{className:`header-link`,href:`#objeto-segments`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O objeto `,n.jsx(r.code,{children:`Segments`}),` retornado por `,n.jsx(r.code,{children:`segment()`}),` tem as seguintes características:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Iterável`}),` - Pode ser usado em laços `,n.jsx(r.code,{children:`for...of`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`containing(index)`})}),` - Encontra o segmento que contém um índice de unidade de código UTF-16`]}),`
`]}),`
`,n.jsx(r.p,{children:`Os registros de segmento preservam o texto UTF-16 original, inclusive substitutos isolados.`}),`
`,n.jsxs(r.h4,{id:`propriedades-do-objeto-de-segmento`,children:[`Propriedades do objeto de segmento`,n.jsx(r.a,{className:`header-link`,href:`#propriedades-do-objeto-de-segmento`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Cada segmento tem:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`segment`})}),` - O texto do segmento`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`index`})}),` - Índice inicial na string original`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`input`})}),` - A string de entrada original`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`isWordLike`})}),` - Indica se o segmento é uma palavra (apenas na granularidade de palavra)`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`exemplo-de-uso`,children:[`Exemplo de uso`,n.jsx(r.a,{className:`header-link`,href:`#exemplo-de-uso`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`importação-global`,children:[`Importação global`,n.jsx(r.a,{className:`header-link`,href:`#importação-global`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Grapheme segmentation (user-perceived characters)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` graphemeSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'grapheme'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` graphemes `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`graphemeSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello👋'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'H', index: 0, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'e', index: 1, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'l', index: 2, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'l', index: 3, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'o', index: 4, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: '👋', index: 5, input: 'Hello👋'}  // Emoji as one grapheme`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Word segmentation`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` wordSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'word'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` words `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`wordSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello, world!'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'Hello', index: 0, isWordLike: true},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: ',', index: 5, isWordLike: false},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: ' ', index: 6, isWordLike: false},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'world', index: 7, isWordLike: true},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: '!', index: 12, isWordLike: false}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Filter to only word-like segments`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` onlyWords `,n.jsx(r.span,{className:`token operator`,children:`=`}),` words`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`filter`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token parameter`,children:`s`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` s`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`isWordLike`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [{segment: 'Hello', ...}, {segment: 'world', ...}]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Sentence segmentation`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` sentenceSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'sentence'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` sentences `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token spread operator`,children:`...`}),`sentenceSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello! How are you? I am fine.'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'Hello! ', index: 0, input: '...'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'How are you? ', index: 7, input: '...'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'I am fine.', index: 20, input: '...'}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// containing() method - find segment at specific index`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` segments `,n.jsx(r.span,{className:`token operator`,children:`=`}),` wordSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello, world!'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`segments`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`containing`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`7`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// {segment: 'world', index: 7, isWordLike: true}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Locale-aware segmentation`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` thaiSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'th'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'word'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` thaiWords `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`thaiSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'สวัสดีครับ'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Correctly segments Thai text without spaces`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Complex emoji handling`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` emojiSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'grapheme'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` emojis `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`emojiSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'👨‍👩‍👧‍👦🏴󠁧󠁢󠁳󠁣󠁴󠁿'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: '👨‍👩‍👧‍👦', index: 0},  // Family emoji (ZWJ sequence)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', index: ...}   // Scotland flag`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`A importação global não inclui declarações de tipos do TypeScript. Para projetos TypeScript, recomendamos importar módulos ES.`}),n.jsx(r.p,{children:`Se optar pela importação global, inclua manualmente no projeto os arquivos de declaração de tipos correspondentes (.d.ts) para evitar erros de tipo.`})]}),`
`,n.jsxs(r.h4,{id:`módulos-es`,children:[`Módulos ES`,n.jsx(r.a,{className:`header-link`,href:`#módulos-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Segmenter`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Grapheme segmentation (user-perceived characters)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` graphemeSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Segmenter`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'grapheme'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` graphemes `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`graphemeSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello👋'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`casos-de-uso`,children:[`Casos de uso`,n.jsx(r.a,{className:`header-link`,href:`#casos-de-uso`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Contagem de caracteres`}),`: obter a contagem exata de caracteres, inclusive emojis complexos`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Contagem de palavras`}),`: contar palavras em diferentes sistemas de escrita e idiomas`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Truncamento de texto`}),`: truncar com segurança nos limites dos grafemas`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Realce de sintaxe`}),`: dividir o código em segmentos de palavras`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Indexação para pesquisa`}),`: segmentar o texto para pesquisa de texto completo`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Análise de texto`}),`: analisar a estrutura das frases`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`instalação`,children:[`Instalação`,n.jsx(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-segmenter
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-segmenter
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-segmenter
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`recursos`,children:[`Recursos`,n.jsx(r.a,{className:`header-link`,href:`#recursos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Tudo o que consta na `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-segmenter`,children:`proposta intl-segmenter`})]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`simples`,children:[`Simples`,n.jsx(r.a,{className:`header-link`,href:`#simples`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`importação-dinâmica--detecção-de-recursos`,children:[`Importação dinâmica + detecção de recursos`,n.jsx(r.a,{className:`header-link`,href:`#importação-dinâmica--detecção-de-recursos`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`iteração-e-localidade-padrão`,children:[`Iteração e localidade padrão`,n.jsx(r.a,{className:`header-link`,href:`#iteração-e-localidade-padrão`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`segment()`}),` retorna um iterável reutilizável com `,n.jsx(r.code,{children:`containing()`}),`. Cada chamada a seu
método `,n.jsx(r.code,{children:`Symbol.iterator`}),` cria um iterador independente. Um iterador retorna a si mesmo
em `,n.jsx(r.code,{children:`Symbol.iterator`}),` e retoma a iteração da posição atual. O método `,n.jsx(r.code,{children:`next()`}),` pertence ao
iterador, não ao iterável retornado por `,n.jsx(r.code,{children:`segment()`}),`. A localidade alternativa é `,n.jsx(r.code,{children:`en`}),`,
que usa as regras de segmentação da raiz.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`containing(index)`}),` converte o índice em número e o trunca em direção a zero. Valores
BigInt geram `,n.jsx(r.code,{children:`TypeError`}),`, inclusive BigInts encapsulados e objetos que se convertem em
BigInt. Os erros gerados durante a coerção se propagam sem alterações.`]}),`
`,n.jsx(r.p,{children:`Localidades sem adaptação específica no CLDR usam as regras de segmentação da raiz do
Unicode. Localidades regionais mantêm as adaptações do idioma, inclusive as supressões
de quebras de frase.`}),`
`,n.jsxs(r.h2,{id:`extensão-do-hermes-em-rust`,children:[`Extensão do Hermes em Rust`,n.jsx(r.a,{className:`header-link`,href:`#extensão-do-hermes-em-rust`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`A versão experimental em Rust usa os modelos de grafemas, palavras e frases do ICU4X.
Instale o alvo `,n.jsx(r.code,{children:`:segmenter`}),` do SDK após a canonização, conforme o
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`guia do SDK nativo`}),`. Registre `,n.jsx(r.code,{children:`js/36-IntlSegmenter.js`}),` para
configurar a extensão pré-compilada do Hermes. O SDK inclui cabeçalhos públicos, o
código-fonte do adaptador, dados compilados do ICU e um exemplo de consumidor tipado. O
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`guia do SDK`}),` aborda as bibliotecas para desktop e Android.`]}),`
`,n.jsxs(r.p,{children:[`Modelos de dicionário/LSTM do ICU reconhecem palavras em sistemas de escrita complexos.
A entrada UTF-16 original e os índices permanecem exatos. Os cursores avançam de forma
independente. O método `,n.jsx(r.code,{children:`containing`}),` trunca antes de verificar os limites, portanto
`,n.jsx(r.code,{children:`-0.5`}),` seleciona o índice zero. BigInt gera `,n.jsx(r.code,{children:`TypeError`}),`.`]}),`
`,n.jsx(r.p,{children:`Os limites de palavras e frases e a classificação como palavra dependem da
implementação. Em comparação com TS, o ICU agrupa palavras do dicionário, aplica perfis
de abreviação diferentes e exclui marcas isoladas e emojis dos segmentos classificados
como palavras. Os testes comparam entre si ICU4C/J/X, as duas implementações e os
corpora completos de grafemas, palavras e frases do Unicode 17. Segmenter mantém os
dados estáticos, seguindo o modelo de carregamento do pacote existente.`}),`
`,n.jsxs(r.h2,{id:`desempenho-medido`,children:[`Desempenho medido`,n.jsx(r.a,{className:`header-link`,href:`#desempenho-medido`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-e-javascript-nativo`,children:[`TypeScript e JavaScript nativo`,n.jsx(r.a,{className:`header-link`,href:`#typescript-e-javascript-nativo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Medições de 2026-10-31 em Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2, revisão `,n.jsx(r.code,{children:`56d15e997`}),`. Mediana de sete rodadas após aquecimento.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS com todos os auxiliares (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS nativo (ops/s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Iteração por grafema`}),n.jsx(r.td,{style:{textAlign:`right`},children:`124,953`}),n.jsx(r.td,{style:{textAlign:`right`},children:`125,293`}),n.jsx(r.td,{style:{textAlign:`right`},children:`408,686`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`containing por grafema`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,249,213†`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,012,022†`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,690,622†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Iteração por palavra`}),n.jsx(r.td,{style:{textAlign:`right`},children:`83,901`}),n.jsx(r.td,{style:{textAlign:`right`},children:`80,581`}),n.jsx(r.td,{style:{textAlign:`right`},children:`415,554†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`containing por palavra`}),n.jsx(r.td,{style:{textAlign:`right`},children:`462,305`}),n.jsx(r.td,{style:{textAlign:`right`},children:`451,576`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,123,222†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Iteração por frase`}),n.jsx(r.td,{style:{textAlign:`right`},children:`49,657`}),n.jsx(r.td,{style:{textAlign:`right`},children:`50,576`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,085,707†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`containing por frase`}),n.jsx(r.td,{style:{textAlign:`right`},children:`99,709`}),n.jsx(r.td,{style:{textAlign:`right`},children:`100,245`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,950,412†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Construção + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`11,380`}),n.jsx(r.td,{style:{textAlign:`right`},children:`11,391`}),n.jsx(r.td,{style:{textAlign:`right`},children:`221,330`})]})]})]}),`
`,n.jsxs(r.p,{children:[`A coluna TS usa os auxiliares Intl do ambiente. Na coluna TS com todos os auxiliares,
todas as APIs Intl do FormatJS estão instaladas. As medições excluem o carregamento de
módulos e o registro de dados. As linhas de construção incluem `,n.jsx(r.code,{children:`resolvedOptions()`}),`. São
microbenchmarks de desktop. Os dados de localidade nativos podem variar. O símbolo †
indica linhas com alta variação (máximo/mínimo das rodadas > 1,5). Veja as
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabalho, os comandos e os resultados brutos`}),`.`]}),`
`,n.jsxs(r.h3,{id:`núcleo-rust`,children:[`Núcleo Rust`,n.jsx(r.a,{className:`header-link`,href:`#núcleo-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação do núcleo Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/chamada`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Núcleo Rust (ops/s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Iteração por grafema`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.603`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,659,686`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`containing por grafema`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.547`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,828,818`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Iteração por palavra`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.669`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,493,850`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`containing por palavra`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.643`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,556,216`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Iteração por frase`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.222`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4,503,509`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`containing por frase`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.216`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4,622,556`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Construção + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.749`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,335,186`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Mesma máquina e revisão do código, build otimizado de Rust e sete rodadas após
aquecimento. Os tempos do núcleo Rust excluem Hermes/JSI e o trabalho na interface com
JS. As entradas são strings Rust ou sequências UTF-16 preparadas previamente. Diferenças
nos dados e nas interfaces das APIs impedem afirmar ganhos de velocidade por comparação
direta com TS/JS nativo. O símbolo † indica máximo/mínimo das rodadas > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalhes das cargas de trabalho e resultados brutos`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};