import{n as e,t}from"./index-BXiimBuq.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-intl-segmenter`,children:(0,n.jsx)(r.code,{children:`Intl.Segmenter`})}),`의 폴리필입니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-segmenter`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-segmenter.svg?style=flat-square`,alt:`npm 버전`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-segmenter`,alt:`번들 크기`})]}),`
`,(0,n.jsxs)(r.h2,{id:`ecma-402-사양-준수`,children:[`ECMA-402 사양 준수`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ecma-402-사양-준수`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`이 패키지는 `,(0,n.jsx)(r.code,{children:`Intl.Segmenter`}),`를 구현합니다. 테스트된 범위와 알려진 제한 사항은 `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`적합성 보고서`}),`를 참고하세요.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Rust 구현과 TypeScript 구현은 UTF-16 경계와 단어 분류에 대해 독립적인 ICU4C/ICU4J 테스트
매트릭스를 공유합니다. Hermes는 `,(0,n.jsx)(r.code,{children:`containing()`}),`과
레코드 속성 검사를 포함하여 두 구현을 소스 모드와 바이트코드 모드에서 모두 실행합니다. 사전 기반 분할 방식과 약어 뒤에서 문장이
나뉘지 않도록 처리하는 방식은 구현에 따라 다를 수 있습니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`사양-세부-정보`,children:[`사양 세부 정보`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사양-세부-정보`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`TC39 제안`}),`: `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-segmenter`,children:`Intl.Segmenter`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`단계`}),`: Stage 4(확정)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`사양`}),`: `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#segmenter-objects`,children:`ECMA-402 Intl.Segmenter`})]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`-구현된-기능`,children:[`✅ 구현된 기능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-구현된-기능`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`핵심-메서드`,children:[`핵심 메서드`,(0,n.jsx)(r.a,{className:`header-link`,href:`#핵심-메서드`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`segment(string)`})}),` - 문자열에 대한 반복 가능한 `,(0,n.jsx)(r.code,{children:`Segments`}),` 객체를 반환합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` - 확인된 옵션을 반환합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`supportedLocalesOf(locales)`})}),` - 지원되는 로케일을 반환합니다.`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`분할-단위-옵션`,children:[`분할 단위 옵션`,(0,n.jsx)(r.a,{className:`header-link`,href:`#분할-단위-옵션`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`3가지 분할 단위를 모두 지원합니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'grapheme'`})}),` - 자소 클러스터 경계(사용자가 인식하는 문자)`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`결합 문자, 이모지 등을 처리합니다.`}),`
`,(0,n.jsx)(r.li,{children:`예: "👨‍👩‍👧‍👦"는 하나의 자소입니다.`}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'word'`})}),` - 단어/문장 부호 분류를 포함한 단어 경계`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`단어, 공백, 문장 부호를 식별합니다.`}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`isWordLike`}),` 속성을 제공합니다.`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'sentence'`})}),` - 문장 경계`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`약어, 숫자, 따옴표를 처리합니다.`}),`
`,(0,n.jsx)(r.li,{children:`로케일을 고려한 문장 분리`}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`segments-객체`,children:[`Segments 객체`,(0,n.jsx)(r.a,{className:`header-link`,href:`#segments-객체`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`segment()`}),`가 반환하는 `,(0,n.jsx)(r.code,{children:`Segments`}),` 객체는 다음과 같습니다.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`반복 가능`}),` - `,(0,n.jsx)(r.code,{children:`for...of`}),` 루프에서 사용할 수 있습니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`containing(index)`})}),` - UTF-16 코드 유닛 인덱스를 포함하는 세그먼트를 찾습니다.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`세그먼트 레코드는 짝이 없는 서로게이트를 포함하여 원래 UTF-16 텍스트를 보존합니다.`}),`
`,(0,n.jsxs)(r.h4,{id:`세그먼트-객체-속성`,children:[`세그먼트 객체 속성`,(0,n.jsx)(r.a,{className:`header-link`,href:`#세그먼트-객체-속성`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`각 세그먼트에는 다음 속성이 있습니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`segment`})}),` - 세그먼트의 텍스트`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`index`})}),` - 원래 문자열에서의 시작 인덱스`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`input`})}),` - 원래 입력 문자열`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`isWordLike`})}),` - (word 단위 전용) 세그먼트가 단어인지 여부`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`사용-예`,children:[`사용 예`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용-예`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`전역-import`,children:[`전역 import`,(0,n.jsx)(r.a,{className:`header-link`,href:`#전역-import`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Grapheme segmentation (user-perceived characters)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` graphemeSegmenter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`granularity`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'grapheme'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` graphemes `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token spread operator`,children:`...`}),`graphemeSegmenter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`segment`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'Hello👋'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// [`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: 'H', index: 0, input: 'Hello👋'},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: 'e', index: 1, input: 'Hello👋'},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: 'l', index: 2, input: 'Hello👋'},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: 'l', index: 3, input: 'Hello👋'},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: 'o', index: 4, input: 'Hello👋'},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: '👋', index: 5, input: 'Hello👋'}  // Emoji as one grapheme`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// ]`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Word segmentation`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` wordSegmenter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`granularity`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'word'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` words `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token spread operator`,children:`...`}),`wordSegmenter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`segment`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'Hello, world!'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// [`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: 'Hello', index: 0, isWordLike: true},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: ',', index: 5, isWordLike: false},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: ' ', index: 6, isWordLike: false},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: 'world', index: 7, isWordLike: true},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: '!', index: 12, isWordLike: false}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// ]`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Filter to only word-like segments`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` onlyWords `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` words`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`filter`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token parameter`,children:`s`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` s`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`isWordLike`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// [{segment: 'Hello', ...}, {segment: 'world', ...}]`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Sentence segmentation`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` sentenceSegmenter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`granularity`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'sentence'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` sentences `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token spread operator`,children:`...`}),`sentenceSegmenter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`segment`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'Hello! How are you? I am fine.'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// [`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: 'Hello! ', index: 0, input: '...'},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: 'How are you? ', index: 7, input: '...'},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: 'I am fine.', index: 20, input: '...'}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// ]`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// containing() method - find segment at specific index`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` segments `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` wordSegmenter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`segment`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'Hello, world!'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`segments`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`containing`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`7`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// {segment: 'world', index: 7, isWordLike: true}`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Locale-aware segmentation`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` thaiSegmenter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'th'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`granularity`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'word'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` thaiWords `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token spread operator`,children:`...`}),`thaiSegmenter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`segment`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'สวัสดีครับ'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Correctly segments Thai text without spaces`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Complex emoji handling`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` emojiSegmenter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`granularity`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'grapheme'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` emojis `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token spread operator`,children:`...`}),`emojiSegmenter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`segment`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'👨‍👩‍👧‍👦🏴󠁧󠁢󠁳󠁣󠁴󠁿'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// [`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: '👨‍👩‍👧‍👦', index: 0},  // Family emoji (ZWJ sequence)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {segment: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', index: ...}   // Scotland flag`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// ]`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`전역 import에는 TypeScript 타입 선언이 포함되어 있지 않습니다.
TypeScript 프로젝트에서는 대신 ES 모듈 import를 사용하는 것을 권장합니다.`}),(0,n.jsx)(r.p,{children:`전역 import를 사용하기로 했다면, 타입 오류를 방지하기 위해 해당 타입 선언 파일(.d.ts)을 프로젝트에 직접 포함해야 합니다.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`es-모듈`,children:[`ES 모듈`,(0,n.jsx)(r.a,{className:`header-link`,href:`#es-모듈`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`Segmenter`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Grapheme segmentation (user-perceived characters)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` graphemeSegmenter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Segmenter`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`granularity`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'grapheme'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` graphemes `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token spread operator`,children:`...`}),`graphemeSegmenter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`segment`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'Hello👋'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`사용-사례`,children:[`사용 사례`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용-사례`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`문자 수 세기`}),`: 복잡한 이모지를 포함하여 정확한 문자 수를 구합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`단어 수 세기`}),`: 다양한 문자 체계와 언어에서 단어 수를 셉니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`텍스트 자르기`}),`: 자소 경계에서 안전하게 자릅니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`구문 강조`}),`: 코드를 단어 세그먼트로 나눕니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`검색 색인`}),`: 전문 검색을 위해 텍스트를 분할합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`텍스트 분석`}),`: 문장 구조를 분석합니다.`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`설치`,children:[`설치`,(0,n.jsx)(r.a,{className:`header-link`,href:`#설치`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-segmenter
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-segmenter
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-segmenter
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`기능`,children:[`기능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#기능`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-intl-segmenter`,children:`intl-segmenter 제안`}),`의 모든 기능`]}),`
`,(0,n.jsxs)(r.h2,{id:`사용법`,children:[`사용법`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용법`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`간단한-사용법`,children:[`간단한 사용법`,(0,n.jsx)(r.a,{className:`header-link`,href:`#간단한-사용법`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/polyfill.js'`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`동적-import--기능-감지`,children:[`동적 import + 기능 감지`,(0,n.jsx)(r.a,{className:`header-link`,href:`#동적-import--기능-감지`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/should-polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`반복과-기본-로케일`,children:[`반복과 기본 로케일`,(0,n.jsx)(r.a,{className:`header-link`,href:`#반복과-기본-로케일`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`segment()`}),`는 `,(0,n.jsx)(r.code,{children:`containing()`}),`을 지원하고 여러 번 순회할 수 있는 객체를 반환합니다. 이 객체의
`,(0,n.jsx)(r.code,{children:`Symbol.iterator`}),`를 호출할 때마다 독립적인 반복자가 생성됩니다. 반복자는
`,(0,n.jsx)(r.code,{children:`Symbol.iterator`}),`에서 자기 자신을 반환하며 현재 위치에서 이어서 진행합니다. `,(0,n.jsx)(r.code,{children:`next()`}),`는
`,(0,n.jsx)(r.code,{children:`segment()`}),`가 반환한 반복 가능 객체가 아니라 반복자에 속합니다.
폴백 로케일은 `,(0,n.jsx)(r.code,{children:`en`}),`이며, 루트 분할 규칙을 기반으로 합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`containing(index)`}),`는 인덱스를 숫자로 강제 변환하고 소수 부분을 버려 0에 가까운 쪽의 정수로 만듭니다.
BigInt 값은 래퍼 BigInt와 BigInt로 강제 변환되는 객체를 포함하여
`,(0,n.jsx)(r.code,{children:`TypeError`}),`를 발생시킵니다. 강제 변환 중에 발생한 오류는 그대로 전파됩니다.`]}),`
`,(0,n.jsx)(r.p,{children:`전용 CLDR 테일러링이 없는 로케일은 루트 Unicode 분할 규칙을 사용합니다.
지역 로케일은 문장 분리를 억제하는 규칙을 포함하여 해당 언어의 테일러링을 유지합니다.`}),`
`,(0,n.jsxs)(r.h2,{id:`rust-hermes-확장`,children:[`Rust Hermes 확장`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-hermes-확장`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`실험적인 Rust 포트는 ICU4X의 자소, 단어, 문장 모델을 사용합니다.
`,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`네이티브 SDK 가이드`}),`에 따라 정규화 이후에 SDK 타깃 `,(0,n.jsx)(r.code,{children:`:segmenter`}),`를
설치하세요. 사전 컴파일된 Hermes 확장 설정에는
`,(0,n.jsx)(r.code,{children:`js/36-IntlSegmenter.js`}),`를 등록하세요. SDK에는
공개 헤더, 어댑터 소스, 컴파일된 ICU 데이터, 타입이 지정된 클라이언트 예제가 포함되어 있습니다.
데스크톱 및 Android 아카이브는 `,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`SDK 가이드`}),`에서 다룹니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`ICU 사전/LSTM 모델은 복잡한 문자 체계의 단어를 인식합니다. 원래 UTF-16 입력과
인덱스는 정확하게 유지되며, 커서는 독립적으로 진행합니다. `,(0,n.jsx)(r.code,{children:`containing`}),`은 경계 검사 전에
버림을 수행하므로 `,(0,n.jsx)(r.code,{children:`-0.5`}),`는 인덱스 0을 선택하며, BigInt는 `,(0,n.jsx)(r.code,{children:`TypeError`}),`를 발생시킵니다.`]}),`
`,(0,n.jsx)(r.p,{children:`단어/문장 경계와 단어 여부 판단은 구현에 따라 다릅니다.
TS와 비교하면 ICU는 사전 단어를 묶고, 다른 약어
프로필을 적용하며, 고립된 결합 문자/이모지를 단어 세그먼트에서 제외합니다. 테스트에서는 ICU4C/J/X, 두 구현, 그리고 Unicode 17의 전체
자소, 단어, 문장 코퍼스를 교차 검증합니다.
Segmenter는 기존 패키지의 로딩 모델과 마찬가지로 정적 데이터를 유지합니다.`}),`
`,(0,n.jsxs)(r.h2,{id:`측정된-성능`,children:[`측정된 성능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#측정된-성능`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-및-네이티브-javascript`,children:[`TypeScript 및 네이티브 JavaScript`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-및-네이티브-javascript`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`2026-10-31에 Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2 환경에서 측정했으며, 소스는 `,(0,n.jsx)(r.code,{children:`56d15e997`}),`입니다. 워밍업한 7회 라운드의 중앙값입니다.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`작업`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS 전체 헬퍼 ops/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`네이티브 JS ops/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`자소 반복`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`124,953`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`125,293`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`408,686`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`자소 containing`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,249,213†`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,012,022†`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,690,622†`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`단어 반복`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`83,901`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`80,581`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`415,554†`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`단어 containing`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`462,305`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`451,576`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,123,222†`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`문장 반복`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`49,657`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`50,576`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,085,707†`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`문장 containing`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`99,709`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`100,245`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,950,412†`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`생성 + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`11,380`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`11,391`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`221,330`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`TS는 호스트 Intl 헬퍼를 사용하며, TS 전체 헬퍼는 모든 FormatJS Intl API를 설치합니다.
모듈 로딩과 데이터 등록은 제외됩니다. 생성 행에는
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`가 포함됩니다. 이 결과는 데스크톱 마이크로벤치마크이며, 네이티브 로케일 데이터는
다를 수 있습니다. †는 편차가 큰 행(라운드 최대/최소 > 1.5)을 표시합니다. `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`워크로드, 명령, 원시 결과`}),`를 참고하세요.`]}),`
`,(0,n.jsxs)(r.h3,{id:`rust-코어`,children:[`Rust 코어`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-코어`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Rust 코어 작업`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/호출`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Rust 코어 ops/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`자소 반복`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.603`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,659,686`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`자소 containing`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.547`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,828,818`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`단어 반복`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.669`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,493,850`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`단어 containing`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.643`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,556,216`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`문장 반복`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.222`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`4,503,509`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`문장 containing`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.216`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`4,622,556`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`생성 + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.749`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,335,186`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`동일한 머신과 소스 리비전, 최적화된 Rust 빌드, 워밍업한 7회 라운드입니다.
Rust 코어 측정 시간에는 Hermes/JSI 및 JS 경계 작업이 제외되며, 입력은 미리 준비된
Rust 문자열/UTF-16입니다. 데이터와 API 경계의 차이로 인해 TS/네이티브 JS와 직접 비교한
속도 향상 수치를 제시할 수는 없습니다. †는 라운드 최대/최소 > 1.5를 표시합니다.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`워크로드 세부 정보와 원시 결과`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};