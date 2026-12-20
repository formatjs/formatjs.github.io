import{n as e,t}from"./index-DwAXQXSD.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,IcuEditor:o}=r;return i||a(`Admonition`,!0),o||a(`IcuEditor`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`テキストを翻訳するには、各言語に固有の綴りや文法、活用の微妙な違いを翻訳者が表現できる仕組みが必要です。FormatJS では、Java や PHP でも使われている `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU Message 構文`}),`を採用しています。`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`/docs/intl-messageformat`,children:(0,n.jsx)(r.code,{children:`intl-messageformat`})}),` ライブラリは、メッセージと入力データを受け取り、適切にフォーマットされた文字列を生成します。この機能は、FormatJS が提供するすべての連携機能に含まれています。`]}),`
`,(0,n.jsx)(r.p,{children:`以下では ICU Message 構文を説明し、FormatJS ライブラリが提供する機能の使い方を紹介します。`}),`
`,(0,n.jsxs)(r.h2,{id:`基本原則`,children:[`基本原則`,(0,n.jsx)(r.a,{className:`header-link`,href:`#基本原則`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`メッセージの最も単純な変換は、文字列リテラルをそのまま使うことです。`}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsx)(r.code,{className:`language-html code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`Hello everyone
`})})}),`
`,(0,n.jsxs)(r.p,{children:[`それ以外の変換はすべて「引数」と呼ばれる置換要素を使って行います。引数は波括弧（`,(0,n.jsx)(r.code,{children:`{`}),` と `,(0,n.jsx)(r.code,{children:`}`}),`）で囲み、入力データ内の値を参照します。`]}),`
`,(0,n.jsxs)(r.h2,{id:`単純な引数`,children:[`単純な引数`,(0,n.jsx)(r.a,{className:`header-link`,href:`#単純な引数`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{key}`}),` という引数を使うと、メッセージに値を挿入できます。入力データからキーを検索し、対応する値を文字列に埋め込みます。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`Hello {who}`,defaultValues:`{"who": "Minh"}`}),`
`,(0,n.jsxs)(r.h2,{id:`フォーマット付きの引数`,children:[`フォーマット付きの引数`,(0,n.jsx)(r.a,{className:`header-link`,href:`#フォーマット付きの引数`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`値の型に応じてフォーマットすることもできます。その場合は `,(0,n.jsx)(r.code,{children:`{key, type, format}`}),` という引数を使います。`]}),`
`,(0,n.jsx)(r.p,{children:`引数は次の要素で構成されます。`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`key`}),` は入力データ内のどこからデータを取得するかを指定します。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`type`}),` は省略可能で、値の解釈方法を指定します（後述）。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`format`}),` は省略可能で、その型のデータの表示方法をさらに詳しく指定します。`]}),`
`]}),`
`,(0,n.jsx)(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,(0,n.jsxs)(r.h3,{id:`number-型`,children:[(0,n.jsx)(r.code,{children:`number`}),` 型`,(0,n.jsx)(r.a,{className:`header-link`,href:`#number-型`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ロケールに応じて数値をフォーマットする型です。引数の省略可能な `,(0,n.jsx)(r.code,{children:`format`}),` 要素には次の値を指定できます。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,(0,n.jsx)(o,{defaultMessage:`Almost {pctBlack, number, ::percent} of them are black.`,defaultValues:`{"pctBlack": 0.33}`}),`
`,(0,n.jsxs)(r.p,{children:[`内部では Intl.NumberFormat API を使います。`,(0,n.jsx)(r.code,{children:`format`}),` 要素にはカスタム値を定義でき、その値は Intl.NumberFormat コンストラクターに渡されます。`]}),`
`,(0,n.jsx)(r.p,{children:`数値のフォーマット方法をメッセージに埋め込むと、翻訳者が文脈をつかみやすくなることがあります。同じ構文で ICU 数値スケルトンも使えます。`}),`
`,(0,n.jsxs)(r.p,{children:[`単位の場合、`,(0,n.jsx)(r.code,{children:`unit/fluid-ounce`}),` と `,(0,n.jsx)(r.code,{children:`unit/kilometer-per-hour`}),` では単位識別子を省略せずに使います。一方、従来の `,(0,n.jsx)(r.code,{children:`measure-unit/volume-fluid-ounce`}),` という表記には種類を示す接頭辞が付きます。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`The price of this bagel is {num, number, ::sign-always compact-short currency/GBP}`,defaultValues:`{"num": 10}`}),`
`,(0,n.jsxs)(r.p,{children:[`詳しくは`,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`こちら`}),`をご覧ください。`]}),`
`,(0,n.jsxs)(r.p,{children:[`小数部の精度を細かく制御するには、表示する小数点以下の桁数を指定する記号 `,(0,n.jsx)(r.code,{children:`#`}),` と `,(0,n.jsx)(r.code,{children:`0`}),` を使います。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123.456789}`}),`
`,(0,n.jsxs)(r.p,{children:[`次の例のように、`,(0,n.jsx)(r.code,{children:`#`}),` 記号では小数部の末尾のゼロは表示されません。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123}`}),`
`,(0,n.jsxs)(r.p,{children:[`末尾のゼロを表示するには `,(0,n.jsx)(r.code,{children:`0`}),` 記号を使います。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`The very precise number is {num, number, ::.00}`,defaultValues:`{"num": 123.4}`}),`
`,(0,n.jsxs)(r.p,{children:[`詳しくは`,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html#fraction-precision`,children:`小数部の精度`}),`を参照してください。`]}),`
`,(0,n.jsxs)(r.h3,{id:`date-型`,children:[(0,n.jsx)(r.code,{children:`date`}),` 型`,(0,n.jsx)(r.a,{className:`header-link`,href:`#date-型`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`ロケールに応じて日付をフォーマットする型です。引数の省略可能なフォーマット要素には次の値を指定できます。`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`short`}),` は日付をできるだけ短く表示します。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`medium`}),` は月名を略称で表示します。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`long`}),` は月名を省略せずに表示します。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`full`}),` は日付を最も詳しく表示します。`]}),`
`]}),`
`,(0,n.jsx)(o,{defaultMessage:`Sale begins {start, date, medium}`,defaultValues:`{"start": 1705024329653}`}),`
`,(0,n.jsxs)(r.p,{children:[`内部では `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` API を使います。フォーマット要素にはカスタム値を定義でき、その値は `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` コンストラクターに渡されます。`]}),`
`,(0,n.jsxs)(r.h3,{id:`time-型`,children:[(0,n.jsx)(r.code,{children:`time`}),` 型`,(0,n.jsx)(r.a,{className:`header-link`,href:`#time-型`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`ロケールに応じて時刻をフォーマットする型です。引数の省略可能なフォーマット要素には次の値を指定できます。`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`short`}),` は時と分を表示します。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`medium`}),` は時、分、秒を表示します。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`long`}),` は時、分、秒、タイムゾーンを表示します。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`full`}),` は long と同じです。`]}),`
`]}),`
`,(0,n.jsx)(o,{defaultMessage:`Coupon expires at {expire, time, short}`,defaultValues:`{"expire": 1662684029921}`}),`
`,(0,n.jsxs)(r.p,{children:[`内部では `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` API を使います。フォーマット要素にはカスタム値を定義でき、その値は `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` コンストラクターに渡されます。`]}),`
`,(0,n.jsxs)(r.h3,{id:`対応する日時スケルトン`,children:[`対応する日時スケルトン`,(0,n.jsx)(r.a,{className:`header-link`,href:`#対応する日時スケルトン`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`number`}),` 型と同様に、ICU 日時スケルトンにも対応しています。ICU は日時のフォーマットをカスタマイズするための`,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/datetime/#date-field-symbol-table`,children:`多彩なパターン`}),`を提供しています。ただし、ECMA402 の Intl API ですべてのパターンが使えるわけではありません。そのため、対応しているのは次のパターンのみです。`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`記号`}),(0,n.jsx)(r.th,{children:`意味`}),(0,n.jsx)(r.th,{children:`注記`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`G`}),(0,n.jsx)(r.td,{children:`紀元の表記`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`y`}),(0,n.jsx)(r.td,{children:`年`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`M`}),(0,n.jsx)(r.td,{children:`月`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`L`}),(0,n.jsx)(r.td,{children:`月の単独形`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`d`}),(0,n.jsx)(r.td,{children:`日`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`E`}),(0,n.jsx)(r.td,{children:`曜日`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`e`}),(0,n.jsx)(r.td,{children:`ローカルの曜日`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`e..eee`}),` には未対応`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`c`}),(0,n.jsx)(r.td,{children:`ローカルの曜日の単独形`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`c..ccc`}),` には未対応`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`a`}),(0,n.jsx)(r.td,{children:`午前・午後の表記`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`h`}),(0,n.jsx)(r.td,{children:`時 [1-12]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`H`}),(0,n.jsx)(r.td,{children:`時 [0-23]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`K`}),(0,n.jsx)(r.td,{children:`時 [0-11]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`k`}),(0,n.jsx)(r.td,{children:`時 [1-24]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`m`}),(0,n.jsx)(r.td,{children:`分`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`s`}),(0,n.jsx)(r.td,{children:`秒`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`z`}),(0,n.jsx)(r.td,{children:`タイムゾーン`}),(0,n.jsx)(r.td,{})]})]})]}),`
`,(0,n.jsxs)(r.h3,{id:`select-形式`,children:[(0,n.jsx)(r.code,{children:`{select}`}),` 形式`,(0,n.jsx)(r.a,{className:`header-link`,href:`#select-形式`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{key, select, matches}`}),` は、値を複数の選択肢と照合して出力を選ぶために使います（一部のプログラミング言語の `,(0,n.jsx)(r.code,{children:`switch`}),` 文に似ています）。入力データから `,(0,n.jsx)(r.code,{children:`key`}),` を検索し、対応する値を `,(0,n.jsx)(r.code,{children:`matches`}),` の各選択肢と照合して、一致した選択肢の `,(0,n.jsx)(r.code,{children:`output`}),` を返します。引数 `,(0,n.jsx)(r.code,{children:`key`}),` は `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr31/#Pattern_Syntax`,children:`Unicode Pattern_Syntax`}),` に従う必要があります。`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`matches`}),` は、`,(0,n.jsx)(r.code,{children:`match {output}`}),` という形式のケースをスペースで区切って並べたリストです（各ケースは一部のプログラミング言語の switch 文にある `,(0,n.jsx)(r.code,{children:`case`}),` 文に似ています）。`,(0,n.jsx)(r.code,{children:`match`}),` はリテラル値です。`,(0,n.jsx)(r.code,{children:`key`}),` の値と一致すると、対応する `,(0,n.jsx)(r.code,{children:`output`}),` が使われます。`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`output`}),` 自体がメッセージなので、文字列リテラルにすることも、さらに引数をネストすることもできます。`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`other`}),` は他のどのケースにも一致しない場合に使う特別なケースです（一部のプログラミング言語の switch 文にある `,(0,n.jsx)(r.code,{children:`default`}),` ケースに似ています）。照合パターンでは `,(0,n.jsx)(r.code,{children:`other`}),` は変数参照ではなく予約語として扱われます。そのため、入力データに `,(0,n.jsx)(r.code,{children:`other`}),` というフィールドがあっても、常にフォールバックとして機能します。`]}),`
`,(0,n.jsx)(i,{type:`danger`,children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`other`}),` は `,(0,n.jsx)(r.code,{children:`icu4j`}),` の実装に合わせて必須としています。`,(0,n.jsx)(r.code,{children:`select`}),` を `,(0,n.jsx)(r.code,{children:`other`}),`
なしで使うとエラーが発生します。`]})}),`
`,(0,n.jsx)(o,{defaultMessage:`{gender, select,
  male {He will respond shortly.}
  female {She will respond shortly.}
  other {They will respond shortly.}
}`,defaultValues:`{"gender": "male"}`}),`
`,(0,n.jsx)(r.p,{children:`引数をネストした例を示します。`}),`
`,(0,n.jsx)(o,{defaultMessage:`{isTaxed, select,
  yes {An additional {tax, number, percent} tax will be collected.}
  other {No taxes apply.}
}`,defaultValues:`{"isTaxed": "yes", "tax": 0.4}`}),`
`,(0,n.jsxs)(r.h3,{id:`plural-形式`,children:[(0,n.jsx)(r.code,{children:`{plural}`}),` 形式`,(0,n.jsx)(r.a,{className:`header-link`,href:`#plural-形式`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{key, plural, matches}`}),` は、現在のロケールの複数形ルールに基づいて出力を選ぶために使います。値が数値であることを前提とし、その値を複数形カテゴリに対応付ける点を除けば、前述の `,(0,n.jsx)(r.code,{children:`{select}`}),` 形式とよく似ています。`]}),`
`,(0,n.jsx)(r.p,{children:`照合に使うのはリテラル値で、次の複数形カテゴリのいずれかと照合します。すべての言語がすべての複数形カテゴリを使うわけではありません。`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`zero`}),`: アラビア語やラトビア語など、個数がゼロの場合に専用の文法形式を持つ言語で使います。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`one`}),`: 個数が 1 つ（単数）の場合に専用の文法形式を持つ言語で使います。多くの言語で使われる複数形カテゴリですが、すべての言語で使われるわけではありません（中国語や日本語など、アジアで広く使われている言語の多くでは使いません）。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`two`}),`: アラビア語やウェールズ語など、個数が 2 つ（双数）の場合に専用の文法形式を持つ言語で使います。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`few`}),`: 個数が少ない場合（少数）に専用の文法形式を持つ言語で使います。2～4 個の場合に使う言語も、3～10 個の場合に使う言語もあれば、さらに複雑なルールを持つ言語もあります。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`many`}),`: アラビア語、ポーランド語、ロシア語など、個数が多い場合に専用の文法形式を持つ言語で使います。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`other`}),`: 値が他のどの複数形カテゴリにも一致しない場合に使います。英語のように「単数」と「複数」の 2 つだけを区別する言語では、これが「複数」に当たります。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`=value`}),`: 現在のロケールの複数形カテゴリにかかわらず、特定の値と照合するために使います。`]}),`
`]}),`
`,(0,n.jsx)(i,{type:`info`,children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`=1`}),` を `,(0,n.jsx)(r.code,{children:`one`}),` の代わりに使わないでください。`,(0,n.jsx)(r.code,{children:`one`}),` は必ずしも `,(0,n.jsx)(r.code,{children:`1`}),`
を意味するわけではなく、`,(0,n.jsx)(r.code,{children:`singular`}),` を表すため、ロケールによっては数値の `,(0,n.jsx)(r.code,{children:`1`}),`
以外にも一致します。末尾が `,(0,n.jsx)(r.code,{children:`1`}),` の数（1、11、111 など）をすべて `,(0,n.jsx)(r.code,{children:`singular`}),`
と見なすロケールもあります。`]})}),`
`,(0,n.jsx)(i,{type:`danger`,children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`other`}),` は `,(0,n.jsx)(r.code,{children:`icu4j`}),` の実装に合わせて必須としています。`,(0,n.jsx)(r.code,{children:`plural`}),` を `,(0,n.jsx)(r.code,{children:`other`}),`
なしで使うとエラーが発生します。`]})}),`
`,(0,n.jsx)(o,{defaultMessage:`{itemCount, plural,
  one {Cart: {itemCount, number} item}
  other {Cart: {itemCount, number} items}
}`,defaultValues:`{"itemCount": 123}`}),`
`,(0,n.jsx)(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have {itemCount, number} item.}
  other {You have {itemCount, number} items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,(0,n.jsxs)(r.p,{children:[`一致したケースの `,(0,n.jsx)(r.code,{children:`output`}),` では、特殊トークン `,(0,n.jsx)(r.code,{children:`#`}),` を数値のプレースホルダーとして使えます。数値は `,(0,n.jsx)(r.code,{children:`{key, number}`}),` と同じようにフォーマットされます。この書き方を推奨します。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have # item.}
  other {You have # items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,(0,n.jsxs)(r.h3,{id:`selectordinal-形式`,children:[(0,n.jsx)(r.code,{children:`{selectordinal}`}),` 形式`,(0,n.jsx)(r.a,{className:`header-link`,href:`#selectordinal-形式`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{key, selectordinal, matches}`}),` は、現在のロケールの序数の複数形ルール（1st、2nd、3rd など）に基づいて出力を選ぶために使います。値を序数の複数形カテゴリに対応付ける点を除けば、前述の {plural} 形式とよく似ています。`]}),`
`,(0,n.jsx)(r.p,{children:`照合に使うのはリテラル値で、次の複数形カテゴリのいずれかと照合します。すべての言語がすべての複数形カテゴリを使うわけではありません。`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`zero`}),`: アラビア語やラトビア語など、個数がゼロの場合に専用の文法形式を持つ言語で使います。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`one`}),`: 個数が 1 つの場合に専用の文法形式を持つ言語で使います。多くの言語で使われる複数形カテゴリですが、すべての言語で使われるわけではありません（中国語や日本語など、アジアで広く使われている言語の多くでは使いません）。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`two`}),`: アラビア語やウェールズ語など、個数が 2 つの場合に専用の文法形式を持つ言語で使います。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`few`}),`: 個数が少ない場合に専用の文法形式を持つ言語で使います。2～4 個の場合に使う言語も、3～10 個の場合に使う言語もあれば、さらに複雑なルールを持つ言語もあります。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`many`}),`: アラビア語、ポーランド語、ロシア語など、個数が多い場合に専用の文法形式を持つ言語で使います。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`other`}),`: 値が他のどの複数形カテゴリにも一致しない場合に使います。英語のように「単数」と「複数」の 2 つだけを区別する言語では、これが「複数」に当たります。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`=value`}),`: 現在のロケールの複数形カテゴリにかかわらず、特定の値と照合するために使います。`]}),`
`]}),`
`,(0,n.jsx)(i,{type:`danger`,children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`other`}),` は `,(0,n.jsx)(r.code,{children:`icu4j`}),` の実装に合わせて必須としています。`,(0,n.jsx)(r.code,{children:`selectordinal`}),` を
`,(0,n.jsx)(r.code,{children:`other`}),` なしで使うとエラーが発生します。`]})}),`
`,(0,n.jsxs)(r.p,{children:[`一致したケースの `,(0,n.jsx)(r.code,{children:`output`}),` では、特殊トークン `,(0,n.jsx)(r.code,{children:`#`}),` を数値のプレースホルダーとして使えます。数値は `,(0,n.jsx)(r.code,{children:`{key, number}`}),` と同じようにフォーマットされます。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`It's my cat's {year, selectordinal,
  one {#st}
  two {#nd}
  few {#rd}
  other {#th}
} birthday!`,defaultValues:`{"year": 2}`}),`
`,(0,n.jsxs)(r.h2,{id:`リッチテキストのフォーマット`,children:[`リッチテキストのフォーマット`,(0,n.jsx)(r.a,{className:`header-link`,href:`#リッチテキストのフォーマット`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`タグを使ってメッセージにリッチテキストの書式を埋め込むこともできます。開発者は文を細切れにせず、できるだけ多くのテキストをまとめて埋め込めます。`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`注意: これは XML/HTML タグではありません`})}),`
`,(0,n.jsxs)(r.h3,{id:`メッセージの形式`,children:[`メッセージの形式`,(0,n.jsx)(r.a,{className:`header-link`,href:`#メッセージの形式`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`with <link>{pct, number, ::percent} discount</link>
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`javascript-での使い方`,children:[`JavaScript での使い方`,(0,n.jsx)(r.a,{className:`header-link`,href:`#javascript-での使い方`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`各タグのレンダリング方法を指定するハンドラー関数を用意する必要があります。`}),`
`,(0,n.jsx)(r.pre,{className:`language-javascript`,children:(0,n.jsxs)(r.code,{className:`language-javascript code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis> with <link>{pct, number, ::percent} discount</link>`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` output `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`price`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`pct`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`0.2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Handler functions for rich text tags`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`boldThis`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token parameter`,children:`chunks`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`<b>`}),(0,n.jsxs)(r.span,{className:`token interpolation`,children:[(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`join`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`''`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token string`,children:`</b>`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`link`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token parameter`,children:`chunks`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`<a href="https://example.com">`}),(0,n.jsxs)(r.span,{className:`token interpolation`,children:[(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`join`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`''`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token string`,children:`</a>`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token console class-name`,children:`console`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`log`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`output`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "<b>$2</b> with <a href="https://example.com">20% discount</a>"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`react-の例`,children:[`React の例`,(0,n.jsx)(r.a,{className:`header-link`,href:`#react-の例`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`React アプリケーションでは、ハンドラー関数から React 要素を返せます。`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`FormattedMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`PriceDisplay`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),`
`]})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`id`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`price.message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`defaultMessage`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis> with <link>{pct, number, ::percent} discount</link>`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`values`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]})]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token tag`,children:(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[`        price`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token tag`,children:(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[`        pct`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`0.2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token tag`,children:(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[`        `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`boldThis`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`b`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`b`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token tag`,children:(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[`        `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`link`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`a`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`href`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://example.com`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`a`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[`      `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Renders: Our price is <b>$2</b> with <a href="https://example.com">20% discount</a>`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,title:`動作のカスタマイズ`,children:[(0,n.jsxs)(r.p,{children:[`リッチテキストのフォーマットには、タグを処理するハンドラー関数が必要です。タグ名（`,(0,n.jsx)(r.code,{children:`boldThis`}),` や `,(0,n.jsx)(r.code,{children:`link`}),` など）は自由に決められます。メッセージ内でタグを定義し、対応するハンドラー関数を `,(0,n.jsx)(r.code,{children:`values`}),` オブジェクトに指定します。`]}),(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`/docs/intl#defaultrichtextelements`,children:`defaultRichTextElements`}),` を `,(0,n.jsx)(r.code,{children:`IntlProvider`}),` で設定すると、デフォルトのハンドラーをグローバルに指定でき、メッセージごとに渡す必要がなくなります。`]})]}),`
`,(0,n.jsxs)(r.h2,{id:`引用とエスケープ`,children:[`引用とエスケープ`,(0,n.jsx)(r.a,{className:`header-link`,href:`#引用とエスケープ`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages/#quotingescaping`,children:`ICU の引用とエスケープの動作`}),`にならい、メッセージのテキスト部分で ASCII アポストロフィ `,(0,n.jsx)(r.code,{children:`'`}),`（U+0027）を使って構文上特別な意味を持つ文字をエスケープできます。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`This is not an interpolation: '{word}`}),`
`,(0,n.jsx)(o,{defaultMessage:`These are not interpolations: '{word1} {word2}'`}),`
`,(0,n.jsx)(o,{defaultMessage:`'<notATag>`}),`
`,(0,n.jsx)(o,{defaultMessage:`'<notATag>hello</notATag>'`}),`
`,(0,n.jsxs)(r.p,{children:[`ASCII アポストロフィを 2 つ続けると、ASCII アポストロフィ 1 つを表します。これは `,(0,n.jsx)(r.code,{children:`%%`}),` が `,(0,n.jsx)(r.code,{children:`printf`}),` で 1 つの `,(0,n.jsx)(r.code,{children:`%`}),` を表すのと同様です。ただし、人が読む文字列には曲線形のアポストロフィ `,(0,n.jsx)(r.code,{children:`’`}),`（U+2019）を使い、ASCII アポストロフィ `,(0,n.jsx)(r.code,{children:`'`}),`（U+0027）は ICU メッセージ構文でのみ使うことを推奨します。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`This '{isn''t}' obvious.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};