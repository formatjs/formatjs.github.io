import{n as e,t}from"./index-CWQP8DLn.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`数値、日付、複数形、select のプレースホルダーを含む ICU メッセージ文字列をフォーマットし、ローカライズされたメッセージを作成します。`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/intl-messageformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/intl-messageformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/intl-messageformat`,alt:`intl-messageformat の minzip 後のサイズ`})]}),`
`,n.jsxs(r.h2,{id:`概要`,children:[`概要`,n.jsx(r.a,{className:`header-link`,href:`#概要`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`目標`,children:[`目標`,n.jsx(r.a,{className:`header-link`,href:`#目標`,children:`#`})]}),`
`,n.jsx(r.p,{children:`このパッケージは、JavaScript アプリの文字列メッセージを管理し、アプリを使う人々のためにローカライズされた文字列へフォーマットする手段を提供することを目指しています。このパッケージは、ブラウザーでも、Node.js を介したサーバー上でも使用できます。`}),`
`,n.jsxs(r.p,{children:[`この実装は `,n.jsx(r.a,{href:`https://web.archive.org/web/20170121112743/http://wiki.ecmascript.org/doku.php?id=globalization:messageformatting`,children:`Strawman 提案`}),`に基づいていますが、いくつかの点で異なります。`]}),`
`,n.jsx(i,{type:`info`,title:`今後の変更`,children:n.jsxs(r.p,{children:[`この `,n.jsx(r.code,{children:`IntlMessageFormat`}),` API は ECMA-402
との整合性を保つために変更される可能性がありますが、 このパッケージは
`,n.jsx(r.a,{href:`http://semver.org/`,children:`semver`}),` に従います。`]})}),`
`,n.jsxs(r.h3,{id:`仕組み`,children:[`仕組み`,n.jsx(r.a,{className:`header-link`,href:`#仕組み`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`メッセージは、`,n.jsx(r.code,{children:`String`}),` のメッセージ、または`,n.jsx(r.a,{href:`/docs/icu-messageformat-parser`,children:`事前にパースされた AST`}),` オブジェクトとしてコンストラクターに渡します。`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` msg `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` locales`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`formats`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`opts`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`文字列の `,n.jsx(r.code,{children:`message`}),` はパースされたあと、`,n.jsx(r.code,{children:`format()`}),` メソッドがユーザーに表示するフォーマット済み文字列を生成するのに最適化された、コンパイル済みの形式で内部に保存されます。`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` output `,n.jsx(r.span,{className:`token operator`,children:`=`}),` msg`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`values`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`一般的な使用例`,children:[`一般的な使用例`,n.jsx(r.a,{className:`header-link`,href:`#一般的な使用例`,children:`#`})]}),`
`,n.jsx(r.p,{children:`よくある例として、複数形のラベルを伴う数値を含むメッセージのフォーマットがあります。このパッケージを使うと、文字列がその人のロケールに合わせて正しくフォーマットされるようにできます。例を示します。`}),`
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
`,n.jsxs(r.h3,{id:`メッセージ構文`,children:[`メッセージ構文`,n.jsx(r.a,{className:`header-link`,href:`#メッセージ構文`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`このパッケージが使用するメッセージ構文は独自仕様ではなく、プログラミング言語をまたいで機能し、プロの翻訳者にもなじみのある一般的な標準メッセージ構文です。このパッケージは `,n.jsx(r.strong,{children:n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU メッセージ構文`})}),` を使用しており、複数形ルールが定義されているすべての `,n.jsx(r.a,{href:`http://cldr.unicode.org/`,children:`CLDR 言語`}),`で機能します。`]}),`
`,n.jsxs(r.h3,{id:`機能`,children:[`機能`,n.jsx(r.a,{className:`header-link`,href:`#機能`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`業界標準を使用: `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU メッセージ構文`}),`と `,n.jsx(r.a,{href:`http://cldr.unicode.org/`,children:`CLDR ロケールデータ`}),`。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`plural`}),`、`,n.jsx(r.strong,{children:`select`}),`、`,n.jsx(r.strong,{children:`selectordinal`}),` のメッセージ引数をサポート。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`メッセージ内の数値と日付/時刻を、それぞれ `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` と `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` を使ってフォーマット。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`IntlMessageFormat`}),` インスタンスの `,n.jsx(r.code,{children:`format()`}),` メソッドを繰り返し呼び出す場合に最適化。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:`カスタムのフォーマットスタイルやオプションの定義をサポート。`}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`メッセージ構文の文字に対するエスケープシーケンスをサポート。たとえば `,n.jsx(r.code,{children:`"'{foo}'"`}),` は、`,n.jsx(r.code,{children:`foo`}),` 引数として解釈されるのではなく、フォーマット後の出力で `,n.jsx(r.code,{children:`"{foo}"`}),` と出力されます。`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`使い方`,children:[`使い方`,n.jsx(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`モダンな-intl-への依存`,children:[`モダンな `,n.jsx(r.code,{children:`Intl`}),` への依存`,n.jsx(r.a,{className:`header-link`,href:`#モダンな-intl-への依存`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`このパッケージは、ランタイムに `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl`,children:n.jsx(r.code,{children:`Intl`})}),` グローバルオブジェクトが存在することを前提としています。`,n.jsx(r.code,{children:`Intl`}),` はすべてのモダンブラウザーと Node（full ICU 付き）に存在します。依存している `,n.jsx(r.code,{children:`Intl`}),` のメソッドは次のとおりです。`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`数値のフォーマット用の `,n.jsx(r.code,{children:`Intl.NumberFormat`}),`（`,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`@formatjs/intl-numberformat`}),` でポリフィル可能）`]}),`
`,n.jsxs(r.li,{children:[`日時のフォーマット用の `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`（`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`@formatjs/intl-datetimeformat`}),` でポリフィル可能）`]}),`
`,n.jsxs(r.li,{children:[`複数形/序数のフォーマット用の `,n.jsx(r.code,{children:`Intl.PluralRules`}),`（`,n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`@formatjs/intl-pluralrules`}),` でポリフィル可能）`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`ブラウザーで-intl-messageformat-を読み込む`,children:[`ブラウザーで Intl MessageFormat を読み込む`,n.jsx(r.a,{className:`header-link`,href:`#ブラウザーで-intl-messageformat-を読み込む`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`intl-messageformat/intl-messageformat.iife.js`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`このスクリプトは、パッケージのエクスポートを保持するグローバル変数 `,n.jsx(r.code,{children:`IntlMessageFormat`}),` を定義します。そのため、コンストラクターは `,n.jsx(r.code,{children:`IntlMessageFormat.IntlMessageFormat`}),` です。`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`,children:n.jsx(r.span,{className:`token language-javascript`,children:`
`})})]}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`IntlMessageFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`    `,n.jsx(r.span,{className:`token string`,children:`'Hello {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`    `,n.jsx(r.span,{className:`token string`,children:`'en-US'`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token console class-name`,children:`console`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`log`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`name`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Ada'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token script`,children:n.jsx(r.span,{className:`token language-javascript`})}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`nodejs-で-intl-messageformat-を読み込む`,children:[`Node.js で Intl MessageFormat を読み込む`,n.jsx(r.a,{className:`header-link`,href:`#nodejs-で-intl-messageformat-を読み込む`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]})})}),`
`,n.jsx(r.p,{children:n.jsxs(r.strong,{children:[`注: Node には `,n.jsx(r.a,{href:`https://nodejs.org/api/intl.html`,children:`full ICU`}),` が含まれている必要があります`]})}),`
`,n.jsxs(r.h2,{id:`公開-api`,children:[`公開 API`,n.jsx(r.a,{className:`header-link`,href:`#公開-api`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`intlmessageformat-コンストラクター`,children:[n.jsx(r.code,{children:`IntlMessageFormat`}),` コンストラクター`,n.jsx(r.a,{className:`header-link`,href:`#intlmessageformat-コンストラクター`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`フォーマットするメッセージを作成するには、`,n.jsx(r.code,{children:`IntlMessageFormat`}),` コンストラクターを使用します。コンストラクターは 4 つのパラメーターを受け取ります。`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`message: string | AST`})}),` - フォーマットのパターンとなる文字列メッセージ（または事前にパースされた AST）。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`locales: string | string[]`})}),` - BCP 47 言語タグを表す文字列、またはそのような文字列の配列。ロケールを指定しない場合は、デフォルトのロケールが使用されます。ロケールの配列を指定した場合は、各要素とその祖先のロケールが順にチェックされ、ロケールデータが登録されている最初のロケールが返されます。`,n.jsxs(r.strong,{children:[`詳しくは `,n.jsx(r.a,{href:`#%E3%83%AD%E3%82%B1%E3%83%BC%E3%83%AB%E3%81%AE%E8%A7%A3%E6%B1%BA`,children:`ロケールの解決`}),` を参照してください。`]})]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formats?: object`})}),` - フォーマットスタイル用のユーザー定義オプションを含むオブジェクト（省略可能）。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`opts?: { formatters?: Formatters, ignoreTag?: boolean }`})}),` - オプション（省略可能）。`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`formatters`}),`: パフォーマンス向上のためにメモ化されたフォーマッターを格納するマップ。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ignoreTag`}),`: HTML/XML タグをタグトークンとしてパースせず、文字列リテラルとして扱うかどうか。これが `,n.jsx(r.code,{children:`false`}),` の場合は、属性を持たないシンプルなタグのみが許可されます`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` msg `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'My name is {name}.'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`ロケールの解決`,children:[`ロケールの解決`,n.jsx(r.a,{className:`header-link`,href:`#ロケールの解決`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`IntlMessageFormat`}),` は `,n.jsx(r.code,{children:`Intl.NumberFormat.supportedLocalesOf()`}),` を使用し、コンストラクターに渡された `,n.jsx(r.code,{children:`locales`}),` の値に基づいて使用するロケールデータを決定します。この解決処理の結果は、`,n.jsx(r.code,{children:`resolvedOptions()`}),` プロトタイプメソッドを呼び出して確認できます。`]}),`
`,n.jsxs(r.h3,{id:`resolvedoptions-メソッド`,children:[n.jsx(r.code,{children:`resolvedOptions()`}),` メソッド`,n.jsx(r.a,{className:`header-link`,href:`#resolvedoptions-メソッド`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`このメソッドは、インスタンスの作成時に解決されたオプションの値を含むオブジェクトを返します。現在は `,n.jsx(r.code,{children:`locale`}),` プロパティのみが含まれます。例を示します。`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('', 'en-us').resolvedOptions().locale
`})}),`
`,n.jsxs(r.p,{children:[`指定したロケールはすべて小文字の `,n.jsx(r.code,{children:`"en-us"`}),` でしたが、解決されて `,n.jsx(r.code,{children:`"en-US"`}),` に正規化されていることがわかります。`]}),`
`,n.jsxs(r.h3,{id:`formatvalues-メソッド`,children:[n.jsx(r.code,{children:`format(values)`}),` メソッド`,n.jsx(r.a,{className:`header-link`,href:`#formatvalues-メソッド`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`メッセージを作成したら、インスタンスの `,n.jsx(r.code,{children:`format()`}),` メソッドを呼び出し、`,n.jsx(r.code,{children:`values`}),` のコレクションを渡してメッセージをフォーマットします。`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('My name is {name}.', 'en-US').format({name: 'Eric'})
`})}),`
`,n.jsx(i,{type:`danger`,title:`プレースホルダー`,children:n.jsxs(r.p,{children:[`インスタンスの作成時に指定したメッセージパターン内のすべての引数に対して、
値を指定する`,n.jsx(r.strong,{children:`必要があります`}),`。`]})}),`
`,n.jsxs(r.h4,{id:`リッチテキストのサポート`,children:[`リッチテキストのサポート`,n.jsx(r.a,{className:`header-link`,href:`#リッチテキストのサポート`,children:`#`})]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('hello <b>world</b>', 'en').format({
  b: chunks => <strong>{chunks}</strong>,
})
`})}),`
`,n.jsxs(r.p,{children:[`メッセージ内には、`,n.jsx(r.code,{children:`this is a <b>strong</b> tag`}),` のように XML タグを埋め込むことができます。これは HTML を埋め込むための本格的な手段ではなく、翻訳がより文脈に沿ったものになるように特定のテキストの断片にタグを付けるためのものです。そのため、次の制限があります。`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`HTML タグの属性はすべて無視されます。`}),`
`,n.jsxs(r.li,{children:[`自己終了タグは文字列リテラルとして扱われ、サポートされません。`,n.jsx(r.code,{children:`{placeholder}`}),` のような通常の ICU プレースホルダーを使用してください。`]}),`
`,n.jsx(r.li,{children:`指定したすべてのタグには対応する値が必要で、値がない場合は
エラーがスローされます。例を示します。`}),`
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
`,n.jsx(r.li,{children:`XML/HTML タグは、他の ICU の構文と同様にアポストロフィを使ってエスケープします。エスケープするには、次のようにします。`}),`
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
`,n.jsx(r.li,{children:`HTML/XHTML/XML の仕様を完全にはサポートしていないため、有効な HTML タグの埋め込みについては現時点ではややグレーゾーンです。`}),`
`]}),`
`,n.jsxs(r.h3,{id:`getast-メソッド`,children:[n.jsx(r.code,{children:`getAst`}),` メソッド`,n.jsx(r.a,{className:`header-link`,href:`#getast-メソッド`,children:`#`})]}),`
`,n.jsx(r.p,{children:`コンパイル済みメッセージの基になる AST を返します。`}),`
`,n.jsxs(r.h3,{id:`日付時刻数値のスケルトン`,children:[`日付/時刻/数値のスケルトン`,n.jsx(r.a,{className:`header-link`,href:`#日付時刻数値のスケルトン`,children:`#`})]}),`
`,n.jsx(r.p,{children:`フォーマットをさらにカスタマイズするために、ICU の数値スケルトンと、日付/時刻スケルトンの一部をサポートしています。`}),`
`,n.jsxs(r.h4,{id:`数値スケルトン`,children:[`数値スケルトン`,n.jsx(r.a,{className:`header-link`,href:`#数値スケルトン`,children:`#`})]}),`
`,n.jsx(r.p,{children:`例:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  'The price is: {price, number, ::currency/EUR}',
  'en-GB'
).format({price: 100})
`})}),`
`,n.jsxs(r.p,{children:[`オプションと構文の一覧は`,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`こちら`}),`にあります。`]}),`
`,n.jsxs(r.h4,{id:`日付時刻スケルトン`,children:[`日付/時刻スケルトン`,n.jsx(r.a,{className:`header-link`,href:`#日付時刻スケルトン`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ICU では、日時のフォーマットをカスタマイズするための`,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`幅広いパターン`}),`が提供されています。しかし、そのすべてが ECMA402 の Intl API で利用できるわけではありません。そのため、このパーサーは次のパターンのみをサポートしています。`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`記号`}),n.jsx(r.th,{children:`意味`}),n.jsx(r.th,{children:`備考`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`紀元`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`年`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`月`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`単独形の月`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`日`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`曜日`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`ローカルの曜日`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`e..eee`}),` はサポートされていません`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`単独形のローカルの曜日`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`c..ccc`}),` はサポートされていません`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`午前/午後の表示`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`時 [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`時 [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`時 [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`時 [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`分`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`秒`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`タイムゾーン`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsx(r.p,{children:`例:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('Today is: {now, date, ::yyyyMMdd}', 'en-GB').format({
  now: new Date(),
})
`})}),`
`,n.jsxs(r.h2,{id:`高度な使い方`,children:[`高度な使い方`,n.jsx(r.a,{className:`header-link`,href:`#高度な使い方`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`ast-を渡す`,children:[`AST を渡す`,n.jsx(r.a,{className:`header-link`,href:`#ast-を渡す`,children:`#`})]}),`
`,n.jsx(r.p,{children:`次のように、事前にパースされた AST を IntlMessageFormat に渡すことができます。`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// is equivalent to`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`AST`}),` はキャッシュできるため、SSR や、事前読み込み/事前コンパイルに対応したプラットフォームなどのケースでパフォーマンスが向上します。`]}),`
`,n.jsxs(r.p,{children:[`すべてのメッセージが AST の場合は、`,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser`}),` を `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),` にエイリアスしてパーサーを除外できます。`,n.jsx(r.a,{href:`/docs/guides/advanced-usage#%E3%83%91%E3%83%BC%E3%82%B5%E3%83%BC%E3%81%AA%E3%81%97%E3%81%AE-react-intl`,children:`バンドラーの設定`}),`をご覧ください。`]}),`
`,n.jsxs(r.h3,{id:`フォーマッター`,children:[`フォーマッター`,n.jsx(r.a,{className:`header-link`,href:`#フォーマッター`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`複雑なメッセージでは、`,n.jsx(r.code,{children:`Intl.*`}),` コンストラクターの初期化にコストがかかる場合があります。そのため、`,n.jsx(r.code,{children:`formatters`}),` を渡して、これらの `,n.jsx(r.code,{children:`Intl`}),` オブジェクトのメモ化されたインスタンスを提供できるようにしています。このオプションを `,n.jsx(r.a,{href:`#ast-%E3%82%92%E6%B8%A1%E3%81%99`,children:`AST を渡す`}),`方法や `,n.jsx(r.code,{children:`fast-memoize`}),` と組み合わせると、以下のベンチマークのとおり処理を 30 倍高速化できます。`]}),`
`,n.jsx(r.p,{children:`例:`}),`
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
`,n.jsxs(r.h2,{id:`ベンチマーク`,children:[`ベンチマーク`,n.jsx(r.a,{className:`header-link`,href:`#ベンチマーク`,children:`#`})]}),`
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
`,n.jsxs(r.h2,{id:`型付き引数コントラクト`,children:[`型付き引数コントラクト`,n.jsx(r.a,{className:`header-link`,href:`#型付き引数コントラクト`,children:`#`})]}),`
`,n.jsx(r.p,{children:`型付き API には TypeScript 5.4 以降が必要です。`}),`
`,n.jsxs(r.p,{children:[`クラスのジェネリクスに引数コントラクトを渡すと、`,n.jsx(r.code,{children:`format`}),` と
`,n.jsx(r.code,{children:`formatToParts`}),` がチェックされます。ジェネリクスを省略した場合は、従来どおりの緩い API のままです。TypeScript はメッセージリテラルから必須の引数やその型を推論しません。値が不足している場合は、引き続きランタイムでフォーマットエラーが発生する可能性があります。`]}),`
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
`,n.jsxs(r.p,{children:[`このコントラクトは、メッセージ文字列とパース済みの AST のどちらでも機能します。オプトインの
`,n.jsx(r.a,{href:`/docs/tooling/linter#enforce-message-types`,children:n.jsx(r.code,{children:`formatjs/enforce-message-types`})}),`
ルールは、ICU パーサーを使用して静的な文字列に対するジェネリクスを生成・更新します。手書きのコントラクトがメッセージと一致しているかどうかを、TypeScript 自体は検証しません。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`MessageValue`}),` はフォーマット前の引数を表します。`,n.jsx(r.code,{children:`MessageTag`}),` はリッチテキストのコールバックを表します。リッチなオブジェクトの場合は、`,n.jsx(r.code,{children:`format<T>`}),` または
`,n.jsx(r.code,{children:`formatToParts<T>`}),` に出力の型を指定します。`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageTag`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` rich `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`b`,n.jsx(r.span,{className:`token operator`,children:`:`}),` MessageTag`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'<b>Hello</b>'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` result `,n.jsx(r.span,{className:`token operator`,children:`=`}),` rich`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`format`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`unknown`}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function-variable function`,children:`b`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`これらのコントラクトは、`,n.jsx(r.code,{children:`@formatjs/intl`}),` と React Intl の型付きディスクリプターの基盤にもなっています。フレームワークとの統合では、それぞれ独自のリッチな値の型を提供します。共有のコントラクトは
React やメッセージディスクリプターに依存していません。`]}),`
`,n.jsxs(r.p,{children:[`フレームワークのメソッドとは異なり、このクラスでは `,n.jsx(r.code,{children:`Values`}),` を
`,n.jsx(r.code,{children:`IntlMessageFormat<Values>`}),` で、リッチな出力を `,n.jsx(r.code,{children:`format<RichOutput>`}),` または
`,n.jsx(r.code,{children:`formatToParts<RichOutput>`}),` で受け取ります。`,n.jsx(r.code,{children:`formatMessage<Values, RichOutput>`}),` と `,n.jsx(r.code,{children:`$t<Values, RichOutput>`}),` については、
`,n.jsx(r.a,{href:`/docs/intl#%E5%9E%8B%E4%BB%98%E3%81%8D%E3%83%A1%E3%83%83%E3%82%BB%E3%83%BC%E3%82%B8%E5%BC%95%E6%95%B0`,children:`コア Intl`}),` ガイドと
`,n.jsx(r.a,{href:`/docs/react-intl/api#%E5%9E%8B%E4%BB%98%E3%81%8D%E3%83%A1%E3%83%83%E3%82%BB%E3%83%BC%E3%82%B8%E5%BC%95%E6%95%B0`,children:`React Intl`}),` ガイドをご覧ください。`]}),`
`,n.jsxs(r.p,{children:[`コントラクトのプロパティは、`,n.jsx(r.code,{children:`{count?: number}`}),` や `,n.jsx(r.code,{children:`{b?: MessageTag}`}),` のように省略可能にできます。その型は値が指定された場合にチェックされます。すべてのプロパティが省略可能な場合は values 引数を省略できますが、ランタイムでの ICU の要件は引き続き適用されます。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};