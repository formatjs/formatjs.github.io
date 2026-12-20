import{n as e,t}from"./index-BHo0W3qe.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||a(`Admonition`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`数値、日付、複数形、select のプレースホルダーを含む ICU メッセージ文字列をフォーマットし、ローカライズされたメッセージを作成します。`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/intl-messageformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/intl-messageformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/intl-messageformat`,alt:`intl-messageformat の minzip 後のサイズ`})]}),`
`,(0,n.jsxs)(r.h2,{id:`概要`,children:[`概要`,(0,n.jsx)(r.a,{className:`header-link`,href:`#概要`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`目標`,children:[`目標`,(0,n.jsx)(r.a,{className:`header-link`,href:`#目標`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`このパッケージは、JavaScript アプリの文字列メッセージを管理し、アプリを使う人々のためにローカライズされた文字列へフォーマットする手段を提供することを目指しています。このパッケージは、ブラウザーでも、Node.js を介したサーバー上でも使用できます。`}),`
`,(0,n.jsxs)(r.p,{children:[`この実装は `,(0,n.jsx)(r.a,{href:`https://web.archive.org/web/20170121112743/http://wiki.ecmascript.org/doku.php?id=globalization:messageformatting`,children:`Strawman 提案`}),`に基づいていますが、いくつかの点で異なります。`]}),`
`,(0,n.jsx)(i,{type:`info`,title:`今後の変更`,children:(0,n.jsxs)(r.p,{children:[`この `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` API は ECMA-402
との整合性を保つために変更される可能性がありますが、 このパッケージは
`,(0,n.jsx)(r.a,{href:`http://semver.org/`,children:`semver`}),` に従います。`]})}),`
`,(0,n.jsxs)(r.h3,{id:`仕組み`,children:[`仕組み`,(0,n.jsx)(r.a,{className:`header-link`,href:`#仕組み`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`メッセージは、`,(0,n.jsx)(r.code,{children:`String`}),` のメッセージ、または`,(0,n.jsx)(r.a,{href:`/docs/icu-messageformat-parser`,children:`事前にパースされた AST`}),` オブジェクトとしてコンストラクターに渡します。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` msg `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` locales`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`formats`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`文字列の `,(0,n.jsx)(r.code,{children:`message`}),` はパースされたあと、`,(0,n.jsx)(r.code,{children:`format()`}),` メソッドがユーザーに表示するフォーマット済み文字列を生成するのに最適化された、コンパイル済みの形式で内部に保存されます。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` output `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` msg`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`values`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`一般的な使用例`,children:[`一般的な使用例`,(0,n.jsx)(r.a,{className:`header-link`,href:`#一般的な使用例`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`よくある例として、複数形のラベルを伴う数値を含むメッセージのフォーマットがあります。このパッケージを使うと、文字列がその人のロケールに合わせて正しくフォーマットされるようにできます。例を示します。`}),`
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
`,(0,n.jsxs)(r.h3,{id:`メッセージ構文`,children:[`メッセージ構文`,(0,n.jsx)(r.a,{className:`header-link`,href:`#メッセージ構文`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`このパッケージが使用するメッセージ構文は独自仕様ではなく、プログラミング言語をまたいで機能し、プロの翻訳者にもなじみのある一般的な標準メッセージ構文です。このパッケージは `,(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU メッセージ構文`})}),` を使用しており、複数形ルールが定義されているすべての `,(0,n.jsx)(r.a,{href:`http://cldr.unicode.org/`,children:`CLDR 言語`}),`で機能します。`]}),`
`,(0,n.jsxs)(r.h3,{id:`機能`,children:[`機能`,(0,n.jsx)(r.a,{className:`header-link`,href:`#機能`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`業界標準を使用: `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU メッセージ構文`}),`と `,(0,n.jsx)(r.a,{href:`http://cldr.unicode.org/`,children:`CLDR ロケールデータ`}),`。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`plural`}),`、`,(0,n.jsx)(r.strong,{children:`select`}),`、`,(0,n.jsx)(r.strong,{children:`selectordinal`}),` のメッセージ引数をサポート。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`メッセージ内の数値と日付/時刻を、それぞれ `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` と `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),` を使ってフォーマット。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` インスタンスの `,(0,n.jsx)(r.code,{children:`format()`}),` メソッドを繰り返し呼び出す場合に最適化。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:`カスタムのフォーマットスタイルやオプションの定義をサポート。`}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`メッセージ構文の文字に対するエスケープシーケンスをサポート。たとえば `,(0,n.jsx)(r.code,{children:`"'{foo}'"`}),` は、`,(0,n.jsx)(r.code,{children:`foo`}),` 引数として解釈されるのではなく、フォーマット後の出力で `,(0,n.jsx)(r.code,{children:`"{foo}"`}),` と出力されます。`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`使い方`,children:[`使い方`,(0,n.jsx)(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`モダンな-intl-への依存`,children:[`モダンな `,(0,n.jsx)(r.code,{children:`Intl`}),` への依存`,(0,n.jsx)(r.a,{className:`header-link`,href:`#モダンな-intl-への依存`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`このパッケージは、ランタイムに `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl`,children:(0,n.jsx)(r.code,{children:`Intl`})}),` グローバルオブジェクトが存在することを前提としています。`,(0,n.jsx)(r.code,{children:`Intl`}),` はすべてのモダンブラウザーと Node（full ICU 付き）に存在します。依存している `,(0,n.jsx)(r.code,{children:`Intl`}),` のメソッドは次のとおりです。`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`数値のフォーマット用の `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),`（`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`@formatjs/intl-numberformat`}),` でポリフィル可能）`]}),`
`,(0,n.jsxs)(r.li,{children:[`日時のフォーマット用の `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),`（`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`@formatjs/intl-datetimeformat`}),` でポリフィル可能）`]}),`
`,(0,n.jsxs)(r.li,{children:[`複数形/序数のフォーマット用の `,(0,n.jsx)(r.code,{children:`Intl.PluralRules`}),`（`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`@formatjs/intl-pluralrules`}),` でポリフィル可能）`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`ブラウザーで-intl-messageformat-を読み込む`,children:[`ブラウザーで Intl MessageFormat を読み込む`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ブラウザーで-intl-messageformat-を読み込む`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsx)(r.code,{className:`language-html code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`intl-messageformat/intl-messageformat.iife.js`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`このスクリプトは、パッケージのエクスポートを保持するグローバル変数 `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` を定義します。そのため、コンストラクターは `,(0,n.jsx)(r.code,{children:`IntlMessageFormat.IntlMessageFormat`}),` です。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsx)(r.span,{className:`token language-javascript`,children:`
`})})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`IntlMessageFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`    `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`    `,(0,n.jsx)(r.span,{className:`token string`,children:`'en-US'`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token console class-name`,children:`console`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`log`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`name`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Ada'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsx)(r.span,{className:`token language-javascript`})}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`nodejs-で-intl-messageformat-を読み込む`,children:[`Node.js で Intl MessageFormat を読み込む`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nodejs-で-intl-messageformat-を読み込む`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]})})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsxs)(r.strong,{children:[`注: Node には `,(0,n.jsx)(r.a,{href:`https://nodejs.org/api/intl.html`,children:`full ICU`}),` が含まれている必要があります`]})}),`
`,(0,n.jsxs)(r.h2,{id:`公開-api`,children:[`公開 API`,(0,n.jsx)(r.a,{className:`header-link`,href:`#公開-api`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`intlmessageformat-コンストラクター`,children:[(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` コンストラクター`,(0,n.jsx)(r.a,{className:`header-link`,href:`#intlmessageformat-コンストラクター`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`フォーマットするメッセージを作成するには、`,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` コンストラクターを使用します。コンストラクターは 4 つのパラメーターを受け取ります。`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`message: string | AST`})}),` - フォーマットのパターンとなる文字列メッセージ（または事前にパースされた AST）。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`locales: string | string[]`})}),` - BCP 47 言語タグを表す文字列、またはそのような文字列の配列。ロケールを指定しない場合は、デフォルトのロケールが使用されます。ロケールの配列を指定した場合は、各要素とその祖先のロケールが順にチェックされ、ロケールデータが登録されている最初のロケールが返されます。`,(0,n.jsxs)(r.strong,{children:[`詳しくは `,(0,n.jsx)(r.a,{href:`#%E3%83%AD%E3%82%B1%E3%83%BC%E3%83%AB%E3%81%AE%E8%A7%A3%E6%B1%BA`,children:`ロケールの解決`}),` を参照してください。`]})]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formats?: object`})}),` - フォーマットスタイル用のユーザー定義オプションを含むオブジェクト（省略可能）。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`opts?: { formatters?: Formatters, ignoreTag?: boolean }`})}),` - オプション（省略可能）。`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`formatters`}),`: パフォーマンス向上のためにメモ化されたフォーマッターを格納するマップ。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ignoreTag`}),`: HTML/XML タグをタグトークンとしてパースせず、文字列リテラルとして扱うかどうか。これが `,(0,n.jsx)(r.code,{children:`false`}),` の場合は、属性を持たないシンプルなタグのみが許可されます`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` msg `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'My name is {name}.'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en-US'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`ロケールの解決`,children:[`ロケールの解決`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ロケールの解決`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` は `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.supportedLocalesOf()`}),` を使用し、コンストラクターに渡された `,(0,n.jsx)(r.code,{children:`locales`}),` の値に基づいて使用するロケールデータを決定します。この解決処理の結果は、`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` プロトタイプメソッドを呼び出して確認できます。`]}),`
`,(0,n.jsxs)(r.h3,{id:`resolvedoptions-メソッド`,children:[(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` メソッド`,(0,n.jsx)(r.a,{className:`header-link`,href:`#resolvedoptions-メソッド`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`このメソッドは、インスタンスの作成時に解決されたオプションの値を含むオブジェクトを返します。現在は `,(0,n.jsx)(r.code,{children:`locale`}),` プロパティのみが含まれます。例を示します。`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('', 'en-us').resolvedOptions().locale
`})}),`
`,(0,n.jsxs)(r.p,{children:[`指定したロケールはすべて小文字の `,(0,n.jsx)(r.code,{children:`"en-us"`}),` でしたが、解決されて `,(0,n.jsx)(r.code,{children:`"en-US"`}),` に正規化されていることがわかります。`]}),`
`,(0,n.jsxs)(r.h3,{id:`formatvalues-メソッド`,children:[(0,n.jsx)(r.code,{children:`format(values)`}),` メソッド`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatvalues-メソッド`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`メッセージを作成したら、インスタンスの `,(0,n.jsx)(r.code,{children:`format()`}),` メソッドを呼び出し、`,(0,n.jsx)(r.code,{children:`values`}),` のコレクションを渡してメッセージをフォーマットします。`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('My name is {name}.', 'en-US').format({name: 'Eric'})
`})}),`
`,(0,n.jsx)(i,{type:`danger`,title:`プレースホルダー`,children:(0,n.jsxs)(r.p,{children:[`インスタンスの作成時に指定したメッセージパターン内のすべての引数に対して、
値を指定する`,(0,n.jsx)(r.strong,{children:`必要があります`}),`。`]})}),`
`,(0,n.jsxs)(r.h4,{id:`リッチテキストのサポート`,children:[`リッチテキストのサポート`,(0,n.jsx)(r.a,{className:`header-link`,href:`#リッチテキストのサポート`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('hello <b>world</b>', 'en').format({
  b: chunks => <strong>{chunks}</strong>,
})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`メッセージ内には、`,(0,n.jsx)(r.code,{children:`this is a <b>strong</b> tag`}),` のように XML タグを埋め込むことができます。これは HTML を埋め込むための本格的な手段ではなく、翻訳がより文脈に沿ったものになるように特定のテキストの断片にタグを付けるためのものです。そのため、次の制限があります。`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`HTML タグの属性はすべて無視されます。`}),`
`,(0,n.jsxs)(r.li,{children:[`自己終了タグは文字列リテラルとして扱われ、サポートされません。`,(0,n.jsx)(r.code,{children:`{placeholder}`}),` のような通常の ICU プレースホルダーを使用してください。`]}),`
`,(0,n.jsx)(r.li,{children:`指定したすべてのタグには対応する値が必要で、値がない場合は
エラーがスローされます。例を示します。`}),`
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
`,(0,n.jsx)(r.li,{children:`XML/HTML タグは、他の ICU の構文と同様にアポストロフィを使ってエスケープします。エスケープするには、次のようにします。`}),`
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
`,(0,n.jsx)(r.li,{children:`HTML/XHTML/XML の仕様を完全にはサポートしていないため、有効な HTML タグの埋め込みについては現時点ではややグレーゾーンです。`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`getast-メソッド`,children:[(0,n.jsx)(r.code,{children:`getAst`}),` メソッド`,(0,n.jsx)(r.a,{className:`header-link`,href:`#getast-メソッド`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`コンパイル済みメッセージの基になる AST を返します。`}),`
`,(0,n.jsxs)(r.h3,{id:`日付時刻数値のスケルトン`,children:[`日付/時刻/数値のスケルトン`,(0,n.jsx)(r.a,{className:`header-link`,href:`#日付時刻数値のスケルトン`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`フォーマットをさらにカスタマイズするために、ICU の数値スケルトンと、日付/時刻スケルトンの一部をサポートしています。`}),`
`,(0,n.jsxs)(r.h4,{id:`数値スケルトン`,children:[`数値スケルトン`,(0,n.jsx)(r.a,{className:`header-link`,href:`#数値スケルトン`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`例:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  'The price is: {price, number, ::currency/EUR}',
  'en-GB'
).format({price: 100})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`オプションと構文の一覧は`,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`こちら`}),`にあります。`]}),`
`,(0,n.jsxs)(r.h4,{id:`日付時刻スケルトン`,children:[`日付/時刻スケルトン`,(0,n.jsx)(r.a,{className:`header-link`,href:`#日付時刻スケルトン`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ICU では、日時のフォーマットをカスタマイズするための`,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`幅広いパターン`}),`が提供されています。しかし、そのすべてが ECMA402 の Intl API で利用できるわけではありません。そのため、このパーサーは次のパターンのみをサポートしています。`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`記号`}),(0,n.jsx)(r.th,{children:`意味`}),(0,n.jsx)(r.th,{children:`備考`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`G`}),(0,n.jsx)(r.td,{children:`紀元`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`y`}),(0,n.jsx)(r.td,{children:`年`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`M`}),(0,n.jsx)(r.td,{children:`月`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`L`}),(0,n.jsx)(r.td,{children:`単独形の月`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`d`}),(0,n.jsx)(r.td,{children:`日`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`E`}),(0,n.jsx)(r.td,{children:`曜日`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`e`}),(0,n.jsx)(r.td,{children:`ローカルの曜日`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`e..eee`}),` はサポートされていません`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`c`}),(0,n.jsx)(r.td,{children:`単独形のローカルの曜日`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`c..ccc`}),` はサポートされていません`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`a`}),(0,n.jsx)(r.td,{children:`午前/午後の表示`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`h`}),(0,n.jsx)(r.td,{children:`時 [1-12]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`H`}),(0,n.jsx)(r.td,{children:`時 [0-23]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`K`}),(0,n.jsx)(r.td,{children:`時 [0-11]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`k`}),(0,n.jsx)(r.td,{children:`時 [1-24]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`m`}),(0,n.jsx)(r.td,{children:`分`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`s`}),(0,n.jsx)(r.td,{children:`秒`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`z`}),(0,n.jsx)(r.td,{children:`タイムゾーン`}),(0,n.jsx)(r.td,{})]})]})]}),`
`,(0,n.jsx)(r.p,{children:`例:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('Today is: {now, date, ::yyyyMMdd}', 'en-GB').format({
  now: new Date(),
})
`})}),`
`,(0,n.jsxs)(r.h2,{id:`高度な使い方`,children:[`高度な使い方`,(0,n.jsx)(r.a,{className:`header-link`,href:`#高度な使い方`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`ast-を渡す`,children:[`AST を渡す`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ast-を渡す`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`次のように、事前にパースされた AST を IntlMessageFormat に渡すことができます。`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// is equivalent to`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`AST`}),` はキャッシュできるため、SSR や、事前読み込み/事前コンパイルに対応したプラットフォームなどのケースでパフォーマンスが向上します。`]}),`
`,(0,n.jsxs)(r.p,{children:[`すべてのメッセージが AST の場合は、`,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser`}),` を `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),` にエイリアスしてパーサーを除外できます。`,(0,n.jsx)(r.a,{href:`/docs/guides/advanced-usage#%E3%83%91%E3%83%BC%E3%82%B5%E3%83%BC%E3%81%AA%E3%81%97%E3%81%AE-react-intl`,children:`バンドラーの設定`}),`をご覧ください。`]}),`
`,(0,n.jsxs)(r.h3,{id:`フォーマッター`,children:[`フォーマッター`,(0,n.jsx)(r.a,{className:`header-link`,href:`#フォーマッター`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`複雑なメッセージでは、`,(0,n.jsx)(r.code,{children:`Intl.*`}),` コンストラクターの初期化にコストがかかる場合があります。そのため、`,(0,n.jsx)(r.code,{children:`formatters`}),` を渡して、これらの `,(0,n.jsx)(r.code,{children:`Intl`}),` オブジェクトのメモ化されたインスタンスを提供できるようにしています。このオプションを `,(0,n.jsx)(r.a,{href:`#ast-%E3%82%92%E6%B8%A1%E3%81%99`,children:`AST を渡す`}),`方法や `,(0,n.jsx)(r.code,{children:`fast-memoize`}),` と組み合わせると、以下のベンチマークのとおり処理を 30 倍高速化できます。`]}),`
`,(0,n.jsx)(r.p,{children:`例:`}),`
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
`,(0,n.jsxs)(r.h2,{id:`ベンチマーク`,children:[`ベンチマーク`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ベンチマーク`,children:`#`})]}),`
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
`,(0,n.jsxs)(r.h2,{id:`型付き引数コントラクト`,children:[`型付き引数コントラクト`,(0,n.jsx)(r.a,{className:`header-link`,href:`#型付き引数コントラクト`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`型付き API には TypeScript 5.4 以降が必要です。`}),`
`,(0,n.jsxs)(r.p,{children:[`クラスのジェネリクスに引数コントラクトを渡すと、`,(0,n.jsx)(r.code,{children:`format`}),` と
`,(0,n.jsx)(r.code,{children:`formatToParts`}),` がチェックされます。ジェネリクスを省略した場合は、従来どおりの緩い API のままです。TypeScript はメッセージリテラルから必須の引数やその型を推論しません。値が不足している場合は、引き続きランタイムでフォーマットエラーが発生する可能性があります。`]}),`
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
`,(0,n.jsxs)(r.p,{children:[`このコントラクトは、メッセージ文字列とパース済みの AST のどちらでも機能します。オプトインの
`,(0,n.jsx)(r.a,{href:`/docs/tooling/linter#enforce-message-types`,children:(0,n.jsx)(r.code,{children:`formatjs/enforce-message-types`})}),`
ルールは、ICU パーサーを使用して静的な文字列に対するジェネリクスを生成・更新します。手書きのコントラクトがメッセージと一致しているかどうかを、TypeScript 自体は検証しません。`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`MessageValue`}),` はフォーマット前の引数を表します。`,(0,n.jsx)(r.code,{children:`MessageTag`}),` はリッチテキストのコールバックを表します。リッチなオブジェクトの場合は、`,(0,n.jsx)(r.code,{children:`format<T>`}),` または
`,(0,n.jsx)(r.code,{children:`formatToParts<T>`}),` に出力の型を指定します。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageTag`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` rich `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`b`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` MessageTag`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'<b>Hello</b>'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` result `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` rich`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`unknown`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`b`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`これらのコントラクトは、`,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` と React Intl の型付きディスクリプターの基盤にもなっています。フレームワークとの統合では、それぞれ独自のリッチな値の型を提供します。共有のコントラクトは
React やメッセージディスクリプターに依存していません。`]}),`
`,(0,n.jsxs)(r.p,{children:[`フレームワークのメソッドとは異なり、このクラスでは `,(0,n.jsx)(r.code,{children:`Values`}),` を
`,(0,n.jsx)(r.code,{children:`IntlMessageFormat<Values>`}),` で、リッチな出力を `,(0,n.jsx)(r.code,{children:`format<RichOutput>`}),` または
`,(0,n.jsx)(r.code,{children:`formatToParts<RichOutput>`}),` で受け取ります。`,(0,n.jsx)(r.code,{children:`formatMessage<Values, RichOutput>`}),` と `,(0,n.jsx)(r.code,{children:`$t<Values, RichOutput>`}),` については、
`,(0,n.jsx)(r.a,{href:`/docs/intl#%E5%9E%8B%E4%BB%98%E3%81%8D%E3%83%A1%E3%83%83%E3%82%BB%E3%83%BC%E3%82%B8%E5%BC%95%E6%95%B0`,children:`コア Intl`}),` ガイドと
`,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#%E5%9E%8B%E4%BB%98%E3%81%8D%E3%83%A1%E3%83%83%E3%82%BB%E3%83%BC%E3%82%B8%E5%BC%95%E6%95%B0`,children:`React Intl`}),` ガイドをご覧ください。`]}),`
`,(0,n.jsxs)(r.p,{children:[`コントラクトのプロパティは、`,(0,n.jsx)(r.code,{children:`{count?: number}`}),` や `,(0,n.jsx)(r.code,{children:`{b?: MessageTag}`}),` のように省略可能にできます。その型は値が指定された場合にチェックされます。すべてのプロパティが省略可能な場合は values 引数を省略できますが、ランタイムでの ICU の要件は引き続き適用されます。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};